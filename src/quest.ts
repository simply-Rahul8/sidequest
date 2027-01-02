// The quest schema, its lint rules and the computed math. Shared by scripts/build-catalog.ts, the app and the tests.
import { parse } from 'yaml'

export const FIELDS = ['healthcare', 'finance', 'legal', 'real-estate', 'education', 'hr', 'marketing', 'sales',
  'ecommerce', 'manufacturing', 'hospitality', 'software', 'agri-msme', 'any'] as const
export const OFFER_TYPES = ['setup-consulting', 'automation', 'content-creative', 'agent-service', 'app-saas', 'info-community'] as const
export const EVIDENCE_KINDS = ['ads', 'price', 'search', 'jobs', 'reviews', 'community', 'news'] as const
export const UNITS = ['month', 'project', 'year', 'one-time'] as const
// "Buyers you can reach": the questionnaire path and the buyer-access part of ranking use these tags.
export const BUYER_TAGS = ['ca-firms', 'law-firms', 'clinics', 'hospitals', 'schools', 'coaching-centres', 'd2c-brands', 'retail-shops',
  'restaurants', 'hotels', 'real-estate', 'construction', 'manufacturers', 'logistics', 'smbs', 'startups', 'enterprises', 'agencies',
  'freelancers', 'creators', 'hr-teams', 'sales-teams', 'ngos', 'government', 'farmers', 'consumers', 'students', 'parents', 'job-seekers'] as const

export type Price = { amount: number | [number, number]; unit: typeof UNITS[number]; source: string }
export type Evidence = { kind: typeof EVIDENCE_KINDS[number]; claim: string; url: string; checked: string }
export type Workflow = { input: string; action: string; human_review: string; prompt: string }
export type Quest = {
  id: string; title: string; one_liner: string; field: typeof FIELDS[number]; offer_type: typeof OFFER_TYPES[number]
  buyer: string; buyer_tags: (typeof BUYER_TAGS[number])[]; problem: string
  price: { in?: Price; global?: Price } // required for each market listed in regions
  unit_cost: { in?: number; global?: number; covers: string } // variable cost per paid unit, same unit and currency as the price
  market: { population: number; unit: string; region: 'IN' | 'global'; source: string; eligible_pct: number; how_to_test: string }
  start_cost_usd: number; budget: { item: string; usd: number }[]
  evidence: Evidence[]
  validate: string[]; proceed_if: string; opening_line: string
  build_stack: string[]; build_steps: string[]; launch_channels: string[]; growth_angles: string[]
  ad_test?: { channel: string; audience: string; daily_usd: number; days: number; decide: string }
  ai_workflows: { product: Workflow; growth: Workflow; support: Workflow }
  level: 1 | 2 | 3; learn_first: string; hours_min: number; start_while_employed: boolean
  fit: { roles: string[]; industries: string[]; skills: string[]; synonyms?: string[]; strong_if: string[] }
  first_customers: string; week_one: string[]; scale: { first_10: string; at_target: string }
  risks: string[]; kill_criteria: string
  regions: ('IN' | 'global')[]
  body: string
  math?: Partial<Record<'in' | 'global', MarketMath>> // added by scripts/build-catalog.ts, never authored
}
export type MarketMath = { target: string; customers: number; unit: string; margin_per_unit: number; margin_pct: number; reachable?: number; share_pct?: number }

const MARKETS = [['in', 'IN'], ['global', 'global']] as const
// E36: no evidence from paid course or playbook sites; E31: no tracking or affiliate links; E45: no raw HTML from contributors.
const BLOCKED_HOSTS = /(^|\.)(outskill\.com|growthschool\.io|chatgpt\.site)$/i
const TRACKING = /[?&](utm_[a-z]+|ref|aff|affiliate|fbclid|gclid)=/i
const HTML = /<\/?[a-z][^>]*>/i
const FILLER = /\b(leverage[sd]?|leveraging|synergy|revolutioni[sz]e|game[- ]changer|seamless(ly)?|cutting[- ]edge|unlock your)\b/i
// E10: bare words like these match ordinary prose ("industrial training") and drown the real signals
const GENERIC = /^(technology|media|training|business|services|management|operations|engineering|education|retail)$/i
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
const STALE_DAYS = 180

export function parseQuestFile(text: string): { data: unknown; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text)
  if (!m) throw new Error('missing --- frontmatter --- block')
  return { data: parse(m[1]), body: m[2].trim() } // yaml v2 = YAML 1.2, so `no`/`yes` stay strings (E44)
}

const mid = (p: Price) => Array.isArray(p.amount) ? (p.amount[0] + p.amount[1]) / 2 : p.amount
const low = (p: any): number | undefined => Array.isArray(p?.amount) ? p.amount[0] : p?.amount

export function lintQuest(q: any, stem: string, today = new Date()): { errors: string[]; warnings: string[] } {
  const errors: string[] = [], warnings: string[] = []
  const err = (path: string, msg: string) => errors.push(`${path}: ${msg}`)
  const str = (path: string, v: unknown) => { if (typeof v !== 'string' || !v.trim()) err(path, 'must be non-empty text') }
  const list = (path: string, v: unknown, len?: number) => {
    if (!Array.isArray(v) || v.length === 0 || v.some(x => typeof x !== 'string' || !x.trim())) return err(path, 'must be a list of text items')
    if (len && v.length !== len) err(path, `must have exactly ${len} items (has ${v.length})`)
  }
  const url = (path: string, v: unknown) => {
    let u: URL
    try { u = new URL(String(v)) } catch { return err(path, 'must be a full https:// URL') }
    if (u.protocol !== 'https:') err(path, 'must use https://')
    if (BLOCKED_HOSTS.test(u.hostname)) err(path, `${u.hostname} is not an allowed source (write from public evidence only)`)
    if (TRACKING.test(u.search)) err(path, 'remove tracking or affiliate parameters')
  }
  const price = (path: string, p: any) => {
    if (!p || typeof p !== 'object') return err(path, 'missing')
    const a = p.amount
    const ok = (typeof a === 'number' && a > 0) || (Array.isArray(a) && a.length === 2 && a.every(n => typeof n === 'number' && n > 0) && a[0] <= a[1])
    if (!ok) err(`${path}.amount`, 'must be a positive number or [min, max]')
    if (!UNITS.includes(p.unit)) err(`${path}.unit`, `must be one of ${UNITS.join(', ')}`)
    if (p.source !== 'estimate') url(`${path}.source`, p.source)
  }

  if (!q || typeof q !== 'object') return { errors: ['frontmatter must be a mapping'], warnings }
  for (const k of ['title', 'one_liner', 'buyer', 'problem', 'learn_first', 'first_customers', 'kill_criteria', 'proceed_if', 'opening_line']) str(k, q[k])
  if (typeof q.id !== 'string' || !SLUG.test(q.id)) err('id', 'must be a lowercase-hyphen slug')
  else if (q.id !== stem) err('id', `must match the file name (${stem}.md)`)
  if (!FIELDS.includes(q.field)) err('field', `must be one of ${FIELDS.join(', ')}`)
  if (!OFFER_TYPES.includes(q.offer_type)) err('offer_type', `must be one of ${OFFER_TYPES.join(', ')}`)
  if (!Array.isArray(q.buyer_tags) || !q.buyer_tags.length || q.buyer_tags.some((t: any) => !BUYER_TAGS.includes(t))) err('buyer_tags', `must list one or more of ${BUYER_TAGS.join(', ')}`)
  if (![1, 2, 3].includes(q.level)) err('level', 'must be 1, 2 or 3')
  if (typeof q.start_cost_usd !== 'number' || q.start_cost_usd < 0 || q.start_cost_usd > 1000) err('start_cost_usd', 'must be a number from 0 to 1000')
  if (typeof q.hours_min !== 'number' || q.hours_min <= 0) err('hours_min', 'must be a positive number of hours per week')
  if (typeof q.start_while_employed !== 'boolean') err('start_while_employed', 'must be true or false')

  const regions: unknown[] = Array.isArray(q.regions) ? q.regions : []
  if (regions.length === 0 || regions.some(r => r !== 'IN' && r !== 'global')) err('regions', 'must list IN and/or global')
  for (const [m, region] of MARKETS) {
    if (!regions.includes(region) && !q.price?.[m]) continue
    price(`price.${m}`, q.price?.[m])
    const cost = q.unit_cost?.[m], floor = low(q.price?.[m])
    if (typeof cost !== 'number' || cost < 0) err(`unit_cost.${m}`, 'must be the variable cost per paid unit, same currency as the price')
    else if (typeof floor === 'number' && cost >= floor) err(`unit_cost.${m}`, 'is not below the lowest price, so every sale loses money')
  }
  str('unit_cost.covers', q.unit_cost?.covers)

  const mk = q.market
  if (!mk || typeof mk !== 'object') err('market', 'missing')
  else {
    if (!Number.isInteger(mk.population) || mk.population <= 0) err('market.population', 'must be a whole number above 0')
    str('market.unit', mk.unit)
    str('market.how_to_test', mk.how_to_test)
    if (mk.region !== 'IN' && mk.region !== 'global') err('market.region', 'must be IN or global')
    else if (!regions.includes(mk.region)) err('market.region', 'must be one of the quest regions')
    if (typeof mk.eligible_pct !== 'number' || mk.eligible_pct <= 0 || mk.eligible_pct > 100) err('market.eligible_pct', 'must be a percentage above 0 and at most 100')
    url('market.source', mk.source)
  }

  const budget = q.budget
  if (!Array.isArray(budget) || !budget.length || budget.some((b: any) => typeof b?.item !== 'string' || !b.item.trim() || typeof b?.usd !== 'number' || b.usd < 0)) {
    err('budget', 'must be a list of {item, usd} lines')
  } else if (typeof q.start_cost_usd === 'number') {
    const sum = budget.reduce((s: number, b: any) => s + b.usd, 0)
    if (Math.abs(sum - q.start_cost_usd) > 1) err('budget', `lines add up to $${sum}, not start_cost_usd $${q.start_cost_usd}`)
  }
  // An unquoted comma in `{ item: Domain, email and site, usd: 30 }` cuts the item short and leaves a stray key.
  if (Array.isArray(budget) && budget.some((b: any) => Object.keys(b ?? {}).some(k => k !== 'item' && k !== 'usd')))
    err('budget', 'a line has keys besides item and usd; put item text that contains a comma in quotes')

  if (q.ad_test !== undefined) {
    const a = q.ad_test ?? {}
    for (const k of ['channel', 'audience', 'decide']) str(`ad_test.${k}`, a[k])
    if (typeof a.daily_usd !== 'number' || a.daily_usd < 0) err('ad_test.daily_usd', 'must be a number of dollars per day')
    if (!Number.isInteger(a.days) || a.days < 1 || a.days > 60) err('ad_test.days', 'must be a whole number of days from 1 to 60')
    else if (typeof a.daily_usd === 'number' && typeof q.start_cost_usd === 'number' && a.daily_usd * a.days > q.start_cost_usd) err('ad_test', 'costs more than the whole start budget')
  }

  list('validate', q.validate, 3)
  list('build_steps', q.build_steps, 3)
  list('growth_angles', q.growth_angles, 3)
  list('week_one', q.week_one, 7)
  for (const k of ['build_stack', 'launch_channels', 'risks']) list(k, q[k])
  for (const w of ['product', 'growth', 'support']) for (const k of ['input', 'action', 'human_review', 'prompt']) str(`ai_workflows.${w}.${k}`, q.ai_workflows?.[w]?.[k])
  for (const k of ['first_10', 'at_target']) str(`scale.${k}`, q.scale?.[k])
  for (const k of ['roles', 'industries', 'skills', 'strong_if']) list(`fit.${k}`, q.fit?.[k])
  if (q.fit?.synonyms !== undefined) list('fit.synonyms', q.fit.synonyms)
  for (const k of ['roles', 'industries', 'skills', 'synonyms'])
    for (const t of Array.isArray(q.fit?.[k]) ? q.fit[k] : [])
      if (GENERIC.test(String(t).trim())) err(`fit.${k}`, `"${t}" is too generic to match on; use a specific phrase such as "corporate training"`)

  if (!Array.isArray(q.evidence) || q.evidence.length < 2) err('evidence', 'needs at least 2 dated, linked public signals')
  else q.evidence.forEach((e: any, i: number) => {
    const p = `evidence[${i}]`
    if (!EVIDENCE_KINDS.includes(e?.kind)) err(`${p}.kind`, `must be one of ${EVIDENCE_KINDS.join(', ')}`)
    str(`${p}.claim`, e?.claim)
    url(`${p}.url`, e?.url)
    const d = new Date(String(e?.checked))
    if (!DATE.test(String(e?.checked)) || isNaN(+d)) return err(`${p}.checked`, 'must be a YYYY-MM-DD date')
    // A day of slack: a date written in India just after midnight is still "tomorrow" in UTC until 05:30.
    if (+d > +today + 864e5) err(`${p}.checked`, 'is in the future')
    else if ((+today - +d) / 864e5 > STALE_DAYS) warnings.push(`${p}.checked: older than ${STALE_DAYS} days, re-check it`)
  })

  for (const [path, text] of strings(q)) {
    if (HTML.test(text)) err(path, 'raw HTML is not allowed')
    const f = FILLER.exec(text)
    if (f) err(path, `replace the filler phrase "${f[0]}" with something concrete`)
  }
  return { errors, warnings }
}

function* strings(v: unknown, path = ''): Generator<[string, string]> {
  if (typeof v === 'string') yield [path || 'value', v]
  else if (Array.isArray(v)) for (let i = 0; i < v.length; i++) yield* strings(v[i], `${path}[${i}]`)
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) yield* strings(x, path ? `${path}.${k}` : k)
}

// E34: the math is computed, never hand-written. Project and one-time prices count one sale per customer per year.
export function customersFor(target: number, p: Price): number {
  return Math.ceil(target / (p.unit === 'month' ? mid(p) * 12 : mid(p)))
}

const TARGETS = { in: [10_000_000, '₹1 Cr ARR'], global: [1_000_000, '$1M ARR'] } as const

// Per market: customers needed for the target, margin per paid unit, and the share of the sourced reachable market it takes.
export function questMath(q: Quest) {
  const out: NonNullable<Quest['math']> = {}
  for (const [m, region] of MARKETS) {
    const p = q.price[m]
    if (!p) continue
    const [target, label] = TARGETS[m]
    const customers = customersFor(target, p)
    const margin = mid(p) - (q.unit_cost[m] ?? 0)
    const reachable = q.market.region === region ? Math.round(q.market.population * q.market.eligible_pct / 100) : 0
    out[m] = {
      target: label, customers, unit: p.unit, margin_per_unit: Math.round(margin), margin_pct: Math.round(margin / mid(p) * 100),
      ...(reachable > 0 && { reachable, share_pct: Math.round(customers / reachable * 10_000) / 100 }),
    }
  }
  return out
}

// E48: warn when two quests look like the same idea.
export function nearDuplicates(quests: Pick<Quest, 'id' | 'title' | 'buyer'>[], threshold = 0.8): [string, string, number][] {
  const toks = quests.map(q => new Set(`${q.title} ${q.buyer}`.toLowerCase().match(/[a-z0-9]+/g) ?? []))
  const out: [string, string, number][] = []
  for (let i = 0; i < quests.length; i++) for (let j = i + 1; j < quests.length; j++) {
    const inter = [...toks[i]].filter(t => toks[j].has(t)).length
    const sim = inter / (toks[i].size + toks[j].size - inter || 1)
    if (sim > threshold) out.push([quests[i].id, quests[j].id, Math.round(sim * 100) / 100])
  }
  return out
}
