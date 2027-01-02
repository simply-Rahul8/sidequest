// Free matching in the browser: weighted whole-phrase hits on each quest's authored fit fields and their synonyms, rarer
// terms counting more, the buyers a member can reach, then the chips, the level mix and the diversity rule (E8-E15).
// Profile similarity from src/embed.ts breaks ties and, fused with the keyword rank, orders the AI's shortlist.
import type { Quest } from './quest.ts'
import { BUYER_WORDS, SYNONYMS } from './synonyms.ts'

export type Chips = {
  level?: 1 | 2 | 3; region?: 'IN' | 'global'; hours?: number; budget_usd?: number; keep_job?: boolean
  sell_to?: 'business' | 'people'; offer?: 'service' | 'product'
}
export type Buyer = Quest['buyer_tags'][number]
// `matched` holds fit terms by their synonym group's first phrase; `reach` the quest's buyers the member said they know.
// `sim` is the profile's embedding similarity to the quest, when the model has loaded.
export type Match = { quest: Quest; score: number; matched: string[]; reach?: Buyer[]; stretch: boolean; sim?: number }

const WEIGHT = { industries: 3, roles: 2, skills: 1, synonyms: 1 } as const
// Acronyms that are also ordinary words ("it", "pm", "hr") count only when written in capitals (E8).
const ACRONYMS = new Set(['ai', 'ca', 'hr', 'it', 'pm', 'qa', 'tm', 'ui', 'ux'])

function pattern(term: string, plural = true): { source: string; caps: boolean } {
  const t = term.trim()
  const caps = ACRONYMS.has(t.toLowerCase())
  // A space or hyphen in a term matches either or neither: "front-end" finds "frontend" and "front end".
  const needle = (caps ? t.toUpperCase() : t.toLowerCase()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]?')
  // A plural "s" or "es" matches too: profiles write "clinics", "NGOs" and "modular kitchens" where quests list the singular.
  return { source: `(?<![\\w+#])${needle}${plural ? '(?:e?s)?' : ''}(?![\\w+#])`, caps }
}

const COMPILED = new Map<string, { rx: RegExp; caps: boolean }>()
// Ported from the job scorer's has(): a whole-word match that keeps c++, c# and node.js intact.
export function has(text: string, term: string, lower = text.toLowerCase(), plural = true): boolean {
  const key = plural ? term : `=${term}`
  let p = COMPILED.get(key)
  if (!p) {
    const { source, caps } = pattern(term, plural)
    COMPILED.set(key, (p = { rx: new RegExp(source), caps }))
  }
  return p.rx.test(p.caps ? text : lower)
}

const GROUPS = new Map<string, string[][]>()
for (const g of SYNONYMS) for (const t of g) GROUPS.set(t, [...(GROUPS.get(t) ?? []), g])
// A term stands for its synonym group (E9): the group's first phrase names it, and any of its phrases finds it.
export const head = (term: string) => GROUPS.get(term)?.[0][0] ?? term
export const variants = (term: string) => [...new Set(GROUPS.get(term)?.flat() ?? [term])]

// Each meaning once per quest, at its heaviest field, so a quest listing "cod" and "cash on delivery" counts one hit.
function fitTerms(q: Quest): Map<string, number> {
  const terms = new Map<string, number>()
  for (const field of ['industries', 'roles', 'skills', 'synonyms'] as const)
    for (const t of q.fit[field] ?? []) {
      const k = head(t.trim().toLowerCase())
      terms.set(k, Math.max(terms.get(k) ?? 0, WEIGHT[field]))
    }
  return terms
}

export type Kind = 'industries' | 'roles' | 'skills'
// Every fit term in the catalog under its heaviest field, for the review chips (U9).
export function kinds(quests: Quest[]): Map<string, Kind> {
  const out = new Map<string, Kind>()
  for (const q of quests) for (const [t, w] of fitTerms(q)) {
    const k: Kind = w === WEIGHT.industries ? 'industries' : w === WEIGHT.roles ? 'roles' : 'skills'
    const was = out.get(t)
    if (!was || WEIGHT[k] > WEIGHT[was]) out.set(t, k)
  }
  return out
}

// The buyers a member says they know ("clinics, CA firms and local shops"), as quest buyer tags (U8).
export const reach = (text: string): Buyer[] =>
  (Object.keys(BUYER_WORDS) as Buyer[]).filter(t => BUYER_WORDS[t].some(w => has(text, w)))
// A buyer the member knows counts like a role, so it lifts a quest without outweighing their background.
const BUYER_WEIGHT = 2

// Section headings ("Experience", "Education:") are in every profile, so they never count as terms (E10).
const HEADINGS = /^[ \t]*(summary|about|experience|education|top skills|skills|certifications|languages|honors-awards|publications|projects|contact)\b:?/gim

// Every quest, best first: field weight × idf for each fit term found, damped for long term lists, plus the best buyer
// the member knows; ties by similarity, then id (E11). `drop` holds terms the member turned off in review (U9).
export function rank(profile: string, quests: Quest[], { drop = [], buyers = [], sims }: { drop?: string[]; buyers?: Buyer[]; sims?: Map<string, number> } = {}): Match[] {
  const text = profile.replace(HEADINGS, '')
  const lower = text.toLowerCase()
  const terms = quests.map(fitTerms)
  const df = new Map<string, number>()
  for (const m of terms) for (const t of m.keys()) df.set(t, (df.get(t) ?? 0) + 1)
  const tagDf = new Map<Buyer, number>()
  for (const q of quests) for (const t of q.buyer_tags) tagDf.set(t, (tagDf.get(t) ?? 0) + 1)
  const avg = terms.reduce((s, m) => s + m.size, 0) / Math.max(1, terms.length) || 1
  const idf = (n: number) => Math.log(1 + quests.length / n)
  const seen = new Map<string, boolean>()
  // A role counts only in the singular: "teachers" in a profile is usually the people it served, not the person.
  const said = (t: string, plural: boolean) => {
    const key = plural ? t : `=${t}`
    if (!seen.has(key)) seen.set(key, !drop.includes(t) && variants(t).some(v => has(text, v, lower, plural)))
    return seen.get(key)!
  }
  return quests
    .map((quest, i) => {
      const found = [...terms[i]].filter(([t, w]) => said(t, w !== WEIGHT.roles))
      const raw = found.reduce((s, [t, w]) => s + w * idf(df.get(t)!), 0)
      const known = quest.buyer_tags.filter(t => buyers.includes(t))
      const boost = Math.max(0, ...known.map(t => BUYER_WEIGHT * idf(tagDf.get(t)!)))
      return { quest, score: raw / (0.5 + 0.5 * terms[i].size / avg) + boost, matched: found.map(([t]) => t), reach: known, stretch: false, sim: sims?.get(quest.id) }
    })
    .sort(byScore)
}

// The text split into plain and matched runs for the highlighter, with the same rules as has(); headings never count.
export function marks(text: string, terms: string[]): { text: string; hit: boolean }[] {
  const heads = [...text.matchAll(HEADINGS)].map(m => [m.index, m.index + m[0].length])
  const hits = terms
    .flatMap(variants)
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

const byScore = (a: Match, b: Match) => b.score - a.score || (b.sim ?? 0) - (a.sim ?? 0) || a.quest.id.localeCompare(b.quest.id)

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

const RELAX = ['hours', 'budget', 'region', 'keep_job', 'sell_to', 'offer'] as const
// Buyers who pay as people rather than as businesses, and offers that are products rather than services (E13).
const PEOPLE = new Set<Buyer>(['consumers', 'students', 'parents', 'job-seekers'])
const PRODUCTS = new Set<Quest['offer_type']>(['app-saas', 'info-community'])

// Ten picks: up to 3 stretch quests above the member's level and the rest at or below it (E14). A stretch is one level
// up, or two when the profile matches it: a medical scribe should see the AI-scribe app even before learning to code.
// Chips that leave fewer than ten are relaxed in order, and the caller says which (E15).
// `pool` is every quest that passed the chips, best first: the AI shortlist is drawn from it.
export function pick(ranked: Match[], chips: Chips = {}, n = 10): { picks: Match[]; relaxed: string[]; pool: Match[] } {
  const { hours, budget_usd: budget, sell_to, offer } = chips
  const rules: Record<typeof RELAX[number], ((q: Quest) => boolean) | null> = {
    hours: hours == null ? null : q => q.hours_min <= hours,
    budget: budget == null ? null : q => q.start_cost_usd <= budget,
    // Global quests can be run remotely from India, so only members outside India lose India-only quests.
    region: chips.region !== 'global' ? null : q => q.regions.includes('global'),
    keep_job: !chips.keep_job ? null : q => q.start_while_employed,
    sell_to: !sell_to ? null : q => q.buyer_tags.some(t => PEOPLE.has(t) === (sell_to === 'people')),
    offer: !offer ? null : q => PRODUCTS.has(q.offer_type) === (offer === 'product'),
  }
  const relaxed: string[] = []
  const fits = ({ quest }: Match) => RELAX.every(r => relaxed.includes(r) || !rules[r] || rules[r](quest))
  // Relax only settings that bring quests back, so the note never blames one that filtered nothing.
  for (const r of RELAX) {
    const before = ranked.filter(fits).length
    if (before >= n) break
    if (!rules[r]) continue
    relaxed.push(r)
    if (ranked.filter(fits).length === before) relaxed.pop()
  }

  // Quests a relaxed setting lets back in rank below the ones that meet it, e.g. India-only quests for a member abroad.
  const away = ({ quest }: Match) => RELAX.some(r => relaxed.includes(r) && !rules[r]!(quest))
  const pool = ranked.filter(fits).map(m => (away(m) ? { ...m, score: m.score / 2 } : m)).sort(byScore)
  const level = chips.level ?? 2
  const stretch = level < 3 ? diverse(pool.filter(m => m.quest.level === level + 1 || (m.quest.level > level && m.score > 0)), 3) : []
  const picks = [...diverse(pool.filter(m => m.quest.level <= level), n - stretch.length), ...stretch]
  for (const m of pool) if (picks.length < n && !picks.includes(m)) picks.push(m)
  return { picks: picks.map(m => ({ ...m, stretch: m.quest.level > level })).sort(byScore), relaxed, pool }
}

// The AI's candidates: the picks shown, then the rest of the pool by reciprocal rank fusion (k = 60) of the keyword rank
// and the similarity rank, so a quest whose fit terms miss the profile's wording can still reach the shortlist. Quests
// with no keyword match share one keyword rank. Without similarities this is the pool's own order.
export function shortlist(picks: Match[], pool: Match[]): Quest[] {
  const kw = new Map(pool.map((m, i) => [m.quest.id, m.score > 0 ? i : pool.length]))
  const sim = new Map([...pool].sort((a, b) => (b.sim ?? 0) - (a.sim ?? 0)).map((m, i) => [m.quest.id, i]))
  const fused = (m: Match) => 1 / (60 + kw.get(m.quest.id)!) + (m.sim == null ? 0 : 1 / (60 + sim.get(m.quest.id)!))
  const shown = new Set(picks.map(m => m.quest.id))
  const rest = pool.filter(m => !shown.has(m.quest.id)).sort((a, b) => fused(b) - fused(a) || byScore(a, b))
  return [...picks, ...rest].map(m => m.quest)
}

const CODE = /\b(python|javascript|typescript|java|react|angular|node\.js|fastapi|django|langchain|software (developer|engineer)|full[- ]stack|machine learning)\b/i
const BUILD = /\b(zapier|make\.com|n8n|power automate|sql|excel|tally|power bi|automation|crm|analytics)\b/i
// The level chip's starting value; the member can change it.
export const guessLevel = (text: string): 1 | 2 | 3 => (CODE.test(text) ? 3 : BUILD.test(text) ? 2 : 1)

const INDIA = /\b(india|hyderabad|bengaluru|bangalore|mumbai|delhi|pune|chennai|kolkata|ahmedabad|jaipur|kochi|noida|gurugram|gurgaon|lucknow|indore|visakhapatnam|vijayawada|coimbatore|telangana|karnataka|maharashtra|tamil nadu|kerala|andhra pradesh|gujarat)\b|₹/i
// The market chip's starting value: show Indian prices first when the profile says India (E47).
export const guessRegion = (text: string): 'IN' | 'global' => (INDIA.test(text) ? 'IN' : 'global')
