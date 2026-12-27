// Free matching in the browser: weighted whole-phrase hits on each quest's authored fit fields, rarer terms
// counting more, then the chips, the level mix and the diversity rule (E8-E15).
// shortcut: lexical recall; switch to in-browser embeddings if eval recall@40 < 0.9
import type { Quest } from './quest.ts'

export type Chips = { level?: 1 | 2 | 3; region?: 'IN' | 'global'; hours?: number; budget_usd?: number; keep_job?: boolean }
export type Match = { quest: Quest; score: number; matched: string[]; stretch: boolean }

const WEIGHT = { industries: 3, roles: 2, skills: 1, synonyms: 1 } as const
// Acronyms that are also ordinary words ("it", "pm", "hr") count only when written in capitals (E8).
const ACRONYMS = new Set(['ai', 'ca', 'hr', 'it', 'pm', 'qa', 'tm', 'ui', 'ux'])

function pattern(term: string): { source: string; caps: boolean } {
  const t = term.trim()
  const caps = ACRONYMS.has(t.toLowerCase())
  const needle = (caps ? t.toUpperCase() : t.toLowerCase()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return { source: `(?<![\\w+#])${needle}(?![\\w+#])`, caps }
}

// Ported from the job scorer's has(): a whole-word match that keeps c++, c# and node.js intact.
export function has(text: string, term: string, lower = text.toLowerCase()): boolean {
  const p = pattern(term)
  return new RegExp(p.source).test(p.caps ? text : lower)
}

function fitTerms(q: Quest): Map<string, number> {
  const terms = new Map<string, number>()
  for (const field of ['industries', 'roles', 'skills', 'synonyms'] as const)
    for (const t of q.fit[field] ?? []) {
      const k = t.trim().toLowerCase()
      terms.set(k, Math.max(terms.get(k) ?? 0, WEIGHT[field]))
    }
  return terms
}

// Section headings ("Experience", "Education:") are in every profile, so they never count as terms (E10).
const HEADINGS = /^[ \t]*(summary|about|experience|education|top skills|skills|certifications|languages|honors-awards|publications|projects|contact)\b:?/gim

// Every quest, best first: field weight × idf for each fit term found, damped for long term lists; ties by id (E11).
export function rank(profile: string, quests: Quest[]): Match[] {
  const text = profile.replace(HEADINGS, '')
  const lower = text.toLowerCase()
  const terms = quests.map(fitTerms)
  const df = new Map<string, number>()
  for (const m of terms) for (const t of m.keys()) df.set(t, (df.get(t) ?? 0) + 1)
  const avg = terms.reduce((s, m) => s + m.size, 0) / Math.max(1, terms.length)
  return quests
    .map((quest, i) => {
      const found = [...terms[i]].filter(([t]) => has(text, t, lower))
      const raw = found.reduce((s, [t, w]) => s + w * Math.log(1 + quests.length / df.get(t)!), 0)
      return { quest, score: raw / (0.5 + 0.5 * terms[i].size / avg), matched: found.map(([t]) => t), stretch: false }
    })
    .sort(byScore)
}

// The text split into plain and matched runs for the highlighter, with the same rules as has(); headings never count.
export function marks(text: string, terms: string[]): { text: string; hit: boolean }[] {
  const heads = [...text.matchAll(HEADINGS)].map(m => [m.index, m.index + m[0].length])
  const hits = terms
    .flatMap(t => {
      const p = pattern(t)
      return [...text.matchAll(new RegExp(p.source, p.caps ? 'g' : 'gi'))].map(m => [m.index, m.index + m[0].length])
    })
    .filter(([s, e]) => !heads.some(([hs, he]) => s < he && e > hs))
    .sort((a, b) => a[0] - b[0] || b[1] - a[1])
  const out: { text: string; hit: boolean }[] = []
  let at = 0
  for (const [s, e] of hits) {
    if (s < at) continue
    if (s > at) out.push({ text: text.slice(at, s), hit: false })
    out.push({ text: text.slice(s, e), hit: true })
    at = e
  }
  if (at < text.length) out.push({ text: text.slice(at), hit: false })
  return out
}

const byScore = (a: Match, b: Match) => b.score - a.score || a.quest.id.localeCompare(b.quest.id)

// At most 2 per field, unless the best alternative scores under 85% of the quest it would replace (E12).
function diverse(pool: Match[], n: number): Match[] {
  const out: Match[] = []
  const rest = [...pool]
  const count = (field: string) => out.filter(m => m.quest.field === field).length
  while (out.length < n && rest.length) {
    let i = 0
    if (count(rest[0].quest.field) >= 2) {
      const alt = rest.findIndex(m => count(m.quest.field) < 2)
      if (alt > 0 && rest[alt].score >= 0.85 * rest[0].score) i = alt
    }
    out.push(rest.splice(i, 1)[0])
  }
  return out
}

const RELAX = ['hours', 'budget', 'region', 'keep_job'] as const

// Ten picks: up to 3 stretch quests above the member's level and the rest at or below it (E14). A stretch is one level
// up, or two when the profile matches it: a medical scribe should see the AI-scribe app even before learning to code.
// Chips that leave fewer than ten are relaxed in order, and the caller says which (E15).
// `pool` is every quest that passed the chips, best first: the AI shortlist is drawn from it.
export function pick(ranked: Match[], chips: Chips = {}, n = 10): { picks: Match[]; relaxed: string[]; pool: Match[] } {
  const relaxed: string[] = []
  const fits = ({ quest: q }: Match) =>
    (relaxed.includes('hours') || chips.hours == null || q.hours_min <= chips.hours) &&
    (relaxed.includes('budget') || chips.budget_usd == null || q.start_cost_usd <= chips.budget_usd) &&
    // Global quests can be run remotely from India, so only members outside India lose India-only quests.
    (relaxed.includes('region') || chips.region !== 'global' || q.regions.includes('global')) &&
    (relaxed.includes('keep_job') || !chips.keep_job || q.start_while_employed)
  const set = { hours: chips.hours != null, budget: chips.budget_usd != null, region: !!chips.region, keep_job: !!chips.keep_job }
  for (const rule of RELAX) if (set[rule] && ranked.filter(fits).length < n) relaxed.push(rule)

  // When India-only quests are let back in for a member abroad, they rank below the ones that serve them.
  const away = (m: Match) => relaxed.includes('region') && !m.quest.regions.includes('global')
  const pool = ranked.filter(fits).map(m => (away(m) ? { ...m, score: m.score / 2 } : m)).sort(byScore)
  const level = chips.level ?? 2
  const stretch = level < 3 ? diverse(pool.filter(m => m.quest.level === level + 1 || (m.quest.level > level && m.score > 0)), 3) : []
  const picks = [...diverse(pool.filter(m => m.quest.level <= level), n - stretch.length), ...stretch]
  for (const m of pool) if (picks.length < n && !picks.includes(m)) picks.push(m)
  return { picks: picks.map(m => ({ ...m, stretch: m.quest.level > level })).sort(byScore), relaxed, pool }
}

const CODE = /\b(python|javascript|typescript|java|react|angular|node\.js|fastapi|django|langchain|software (developer|engineer)|full[- ]stack|machine learning)\b/i
const BUILD = /\b(zapier|make\.com|n8n|power automate|sql|excel|tally|power bi|automation|crm|analytics)\b/i
// The level chip's starting value; the member can change it.
export const guessLevel = (text: string): 1 | 2 | 3 => (CODE.test(text) ? 3 : BUILD.test(text) ? 2 : 1)

const INDIA = /\b(india|hyderabad|bengaluru|bangalore|mumbai|delhi|pune|chennai|kolkata|ahmedabad|jaipur|kochi|noida|gurugram|gurgaon|lucknow|indore|visakhapatnam|vijayawada|coimbatore|telangana|karnataka|maharashtra|tamil nadu|kerala|andhra pradesh|gujarat)\b|₹/i
// The market chip's starting value: show Indian prices first when the profile says India (E47).
export const guessRegion = (text: string): 'IN' | 'global' => (INDIA.test(text) ? 'IN' : 'global')
