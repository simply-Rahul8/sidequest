// One check for every AI answer, whatever produced it (free pool, own key, a pasted reply): picks only from the shortlist,
// reasons only with quotes the profile really contains, no numbers the profile doesn't have, links removed (E20, E38, E39).
export type Reason = { point: string; quote: string }
export type AiPick = { id: string; fit: 'strong' | 'good' | 'stretch'; why: Reason[] }
export type Checked = { who: string; picks: AiPick[]; dropped: number }

const FITS = ['strong', 'good', 'stretch']
// Lowercased with whitespace and quote marks removed, so a quote survives line breaks the PDF glued or split (E60).
const squash = (s: string) => s.toLowerCase().replace(/[\s"“”'‘’]/g, '')
const LINKS = /\bhttps?:\/\/\S+|\bwww\.\S+/gi

export function check(raw: unknown, candidates: string[], profile: string): Checked | null {
  const data = (typeof raw === 'string' ? outer(raw) : raw) as { who?: unknown; picks?: unknown } | null
  if (!data || !Array.isArray(data.picks)) return null
  const body = squash(profile)
  const clean = (s: unknown, max: number) => (typeof s === 'string' ? s.replace(LINKS, '').replace(/\s+/g, ' ').trim().slice(0, max) : '')
  // A number the profile doesn't contain ("10 years" for a 6-year career) was invented.
  const honest = (s: string) => (s.match(/\d[\d,.]*/g) ?? []).every(n => profile.includes(n.replace(/[.,]+$/, '')))
  let dropped = 0
  const picks: AiPick[] = []
  for (const p of data.picks as { n?: unknown; fit?: unknown; why?: unknown }[]) {
    const n = Number(p?.n)
    const id = Number.isInteger(n) ? candidates[n - 1] : undefined
    if (!id || picks.some(x => x.id === id)) { dropped++; continue }
    const why: Reason[] = []
    for (const r of Array.isArray(p.why) ? (p.why as { point?: unknown; quote?: unknown }[]) : []) {
      const point = clean(r?.point, 200)
      const quote = clean(r?.quote, 200)
      if (point && squash(quote).length >= 4 && body.includes(squash(quote)) && honest(point)) why.push({ point, quote })
      else dropped++
    }
    picks.push({ id, fit: FITS.includes(p.fit as string) ? (p.fit as AiPick['fit']) : 'good', why: why.slice(0, 2) })
  }
  const who = clean(data.who, 240)
  return { who: honest(who) ? who : '', picks: picks.slice(0, 10), dropped }
}

// A pasted reply can wrap the JSON in prose or code fences: take the outermost braces (E39).
function outer(s: string): unknown {
  const a = s.indexOf('{')
  const b = s.lastIndexOf('}')
  try {
    return a >= 0 && b > a ? JSON.parse(s.slice(a, b + 1)) : null
  } catch {
    return null
  }
}
