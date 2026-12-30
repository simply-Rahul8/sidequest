// One check for every AI answer, whatever produced it (free pool, own key, a pasted reply): picks only from the shortlist,
// reasons only with quotes the profile really contains, no numbers the profile doesn't have, links removed (E20, E38, E39).
import { tagOf } from './prompt.ts'

export type Reason = { point: string; quote: string }
// `tradeoff` (U10) is optional: rankings saved before it existed, and answers that leave it out, still count.
export type AiPick = { id: string; fit: 'strong' | 'good' | 'stretch'; why: Reason[]; tradeoff?: string }
export type Checked = { who: string; picks: AiPick[]; dropped: number }

const FITS = ['strong', 'good', 'stretch']
// Lowercased with whitespace and quote marks removed, so a quote survives line breaks the PDF glued or split (E60).
const squash = (s: string) => s.toLowerCase().replace(/[\s"“”'‘’]/g, '')
export const LINKS = /\bhttps?:\/\/\S+|\bwww\.\S+/gi

// The figures a buyer would read as a promise or a credential: amounts, percentages, multiples and years. A written answer
// (launch kit, first message) may use only those its prompt contains; the rest are listed for the member to check.
const FIGURES = /(?:[₹$]|\b(?:rs\.?|inr|usd) ?)\d[\d,.]*(?: ?(?:k|lakhs?|crores?|cr|million|mn)\b)?|\b\d[\d,.]*(?: ?(?:%|percent\b|x\b|times\b|lakhs?\b|crores?\b|years?\b))/gi
const SCALE: Record<string, number> = { k: 1e3, lakh: 1e5, lakhs: 1e5, crore: 1e7, crores: 1e7, cr: 1e7, million: 1e6, mn: 1e6 }
const plain = (n: string) => Number(n.replace(/,/g, '').replace(/\.$/, ''))
// An amount is known when its value is anywhere in the prompt (₹15k is ₹15,000, the top of "₹15,000–40,000" has no ₹);
// a percentage, multiple or number of years only when the prompt states it with the same unit.
const figureKey = (f: string) => {
  const n = plain(/\d[\d,.]*/.exec(f)![0])
  const unit = /%|percent/i.test(f) ? '%' : /\d ?(x|times)\b/i.test(f) ? 'x' : /years?\b/i.test(f) ? 'y' : ''
  return `${unit}${unit ? n : n * (SCALE[/(k|lakhs?|crores?|cr|million|mn)\b/i.exec(f.replace(/^\D+/, ''))?.[1].toLowerCase() ?? ''] ?? 1)}`
}
export function unknownFigures(inputs: string): (text: string) => string[] {
  const known = new Set([...(inputs.match(FIGURES) ?? []).map(figureKey), ...(inputs.match(/\d[\d,.]*/g) ?? []).map(n => `${plain(n)}`)])
  return text => (text.match(FIGURES) ?? []).filter(f => !known.has(figureKey(f))).map(f => f.trim())
}

// Number words are numbers too ("a decade of HR work" on a five-year career). "One" is left out: it's rarely a count.
const NUMBER_WORDS = new Map(Object.entries({
  two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15,
  twenty: 20, dozen: 12, dozens: 12, decade: 10, decades: 10, hundred: 100, hundreds: 100, thousand: 1000, thousands: 1000,
}))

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
  // A number the profile doesn't contain ("10 years" or "a decade" for a 6-year career) was invented. A number word passes
  // when the profile has the word or its digits.
  const digits = new Set(profile.match(/\d+/g))
  const words = new Set(profile.toLowerCase().match(/[a-z]+/g))
  const honest = (s: string) =>
    (s.match(/\d[\d,.]*/g) ?? []).every(n => profile.includes(n.replace(/[.,]+$/, ''))) &&
    (s.toLowerCase().match(/[a-z]+/g) ?? []).every(w => !NUMBER_WORDS.has(w) || words.has(w) || digits.has(String(NUMBER_WORDS.get(w))))
  let dropped = 0
  const picks: AiPick[] = []
  for (const p of data.picks as { n?: unknown; fit?: unknown; why?: unknown; tradeoff?: unknown }[]) {
    const n = Number(String(p?.n ?? '').replace(/[^\d]/g, '')) // a chatbot may write "#3" or "3"
    const id = Number.isInteger(n) ? candidates[n - 1] : undefined
    if (!id || picks.some(x => x.id === id)) { dropped++; continue }
    const why: Reason[] = []
    for (const r of Array.isArray(p.why) ? (p.why as { point?: unknown; quote?: unknown }[]) : []) {
      const point = clean(r?.point, 200).replace(/\.+$/, '') // cards add ": " and the quote, so no full stop of its own
      const quote = clean(r?.quote, 200)
      if (point && squash(quote).length >= 4 && body.includes(squash(quote)) && honest(point)) why.push({ point, quote })
      else dropped++
    }
    const fit = String(p.fit ?? '').toLowerCase()
    // Advice, so there's no quote to verify; one with a number the profile lacks is left out like an invented reason.
    const tradeoff = clean(p.tradeoff, 160)
    picks.push({ id, fit: FITS.includes(fit) ? (fit as AiPick['fit']) : 'good', why: why.slice(0, 2), ...(tradeoff && honest(tradeoff) && { tradeoff }) })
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
