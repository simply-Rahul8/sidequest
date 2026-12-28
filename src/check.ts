// One check for every AI answer, whatever produced it (free pool, own key, a pasted reply): picks only from the shortlist,
// reasons only with quotes the profile really contains, no numbers the profile doesn't have, links removed (E20, E38, E39).
import { tagOf } from './prompt.ts'

export type Reason = { point: string; quote: string }
export type AiPick = { id: string; fit: 'strong' | 'good' | 'stretch'; why: Reason[] }
export type Checked = { who: string; picks: AiPick[]; dropped: number }

const FITS = ['strong', 'good', 'stretch']
// Lowercased with whitespace and quote marks removed, so a quote survives line breaks the PDF glued or split (E60).
const squash = (s: string) => s.toLowerCase().replace(/[\s"“”'‘’]/g, '')
export const LINKS = /\bhttps?:\/\/\S+|\bwww\.\S+/gi

export const parse = (raw: unknown) => (typeof raw === 'string' ? outer(raw) : raw) as { tag?: unknown; who?: unknown; picks?: unknown } | null

// A pasted reply (copy-prompt, or the Claude Code skill). Its tag names the shortlist the prompt was numbered from, and
// a different one means the numbers now point at other quests (E84).
export function readReply(reply: string, ids: string[], profile: string): Checked | 'stale' | null {
  const data = parse(reply)
  if (data?.tag && String(data.tag).replace(/\W/g, '').toUpperCase() !== tagOf(ids)) return 'stale'
  const c = check(data, ids, profile)
  return c?.picks.length ? c : null
}

export function check(raw: unknown, candidates: string[], profile: string): Checked | null {
  const data = parse(raw)
  if (!data || !Array.isArray(data.picks)) return null
  const body = squash(profile)
  const clean = (s: unknown, max: number) => (typeof s === 'string' ? s.replace(LINKS, '').replace(/\s+/g, ' ').trim().slice(0, max) : '')
  // A number the profile doesn't contain ("10 years" for a 6-year career) was invented.
  const honest = (s: string) => (s.match(/\d[\d,.]*/g) ?? []).every(n => profile.includes(n.replace(/[.,]+$/, '')))
  let dropped = 0
  const picks: AiPick[] = []
  for (const p of data.picks as { n?: unknown; fit?: unknown; why?: unknown }[]) {
    const n = Number(String(p?.n ?? '').replace(/[^\d]/g, '')) // a chatbot may write "#3" or "3"
    const id = Number.isInteger(n) ? candidates[n - 1] : undefined
    if (!id || picks.some(x => x.id === id)) { dropped++; continue }
    const why: Reason[] = []
    for (const r of Array.isArray(p.why) ? (p.why as { point?: unknown; quote?: unknown }[]) : []) {
      const point = clean(r?.point, 200)
      const quote = clean(r?.quote, 200)
      if (point && squash(quote).length >= 4 && body.includes(squash(quote)) && honest(point)) why.push({ point, quote })
      else dropped++
    }
    const fit = String(p.fit ?? '').toLowerCase()
    picks.push({ id, fit: FITS.includes(fit) ? (fit as AiPick['fit']) : 'good', why: why.slice(0, 2) })
  }
  const who = clean(data.who, 240)
  return { who: honest(who) ? who : '', picks: picks.slice(0, 10), dropped }
}

// A pasted reply can wrap the JSON in prose or code fences, use typographic quotes or trailing commas, or stop
// mid-answer: take the outermost braces, tidy them only if they don't parse, and keep the picks that are complete (E39).
// `ok` says what a usable answer looks like (the launch kit has its own shape).
export function outer(s: string, ok: (j: any) => boolean = j => Array.isArray(j?.picks)): unknown {
  const a = s.indexOf('{')
  if (a < 0) return null
  const tidy = s.slice(a).replace(/[“”]/g, '"').replace(/,(\s*[}\]])/g, '$1')
  const read = (text: string) => {
    try {
      const j = JSON.parse(text)
      return ok(j) ? j : null
    } catch {
      return null
    }
  }
  let found = read(s.slice(a, s.lastIndexOf('}') + 1)) ?? read(tidy.slice(0, tidy.lastIndexOf('}') + 1))
  // Cut off: close the JSON after each earlier "}", as the end of a pick (]}) or of a reason (]}]}), until it parses.
  for (let b = tidy.lastIndexOf('}'); !found && b > 0; b = tidy.lastIndexOf('}', b - 1)) {
    found = read(`${tidy.slice(0, b + 1)}]}`) ?? read(`${tidy.slice(0, b + 1)}]}]}`)
  }
  return found
}
