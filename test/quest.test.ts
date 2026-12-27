import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseQuestFile, lintQuest, customersFor, nearDuplicates, questMath, type Quest } from '../src/quest.ts'

const today = new Date('2026-12-27')
const template = parseQuestFile(readFileSync(join(import.meta.dirname, '..', 'quests', '_template.md'), 'utf8'))
const base = () => structuredClone(template.data) as any
const lint = (q: any) => lintQuest(q, q.id, today)

describe('lintQuest', () => {
  it('accepts the contributor template', () => {
    expect(lint(base())).toEqual({ errors: [], warnings: [] })
  })

  it('rejects fewer than 2 evidence items', () => {
    const q = base(); q.evidence = q.evidence.slice(0, 1)
    expect(lint(q).errors).toContain('evidence: needs at least 2 dated, linked public signals')
  })

  it('rejects a start cost above $1,000', () => {
    const q = base(); q.start_cost_usd = 1500
    expect(lint(q).errors).toContain('start_cost_usd: must be a number from 0 to 1000')
  })

  it('needs exactly 7 week_one steps and 3 validation tests', () => {
    const q = base(); q.week_one.pop(); q.validate.push('extra')
    const { errors } = lint(q)
    expect(errors).toContain('week_one: must have exactly 7 items (has 6)')
    expect(errors).toContain('validate: must have exactly 3 items (has 4)')
  })

  it('blocks tracking params, plain http, and the original paid source (E31, E36)', () => {
    const q = base()
    q.evidence[0].url = 'https://example.com/page?utm_source=x'
    q.evidence[1].url = 'http://example.com/'
    q.price.global.source = 'https://www.outskill.com/soloindex'
    const { errors } = lint(q)
    expect(errors).toContain('evidence[0].url: remove tracking or affiliate parameters')
    expect(errors).toContain('evidence[1].url: must use https://')
    expect(errors.some(e => e.startsWith('price.global.source: www.outskill.com is not an allowed source'))).toBe(true)
  })

  it('blocks raw HTML and filler phrases anywhere (E45)', () => {
    const q = base(); q.problem = 'Click <script>alert(1)</script>'; q.one_liner = 'Leverage AI for clients'
    const { errors } = lint(q)
    expect(errors).toContain('problem: raw HTML is not allowed')
    expect(errors).toContain('one_liner: replace the filler phrase "Leverage" with something concrete')
  })

  it('flags future dates as errors and stale evidence as warnings (E46)', () => {
    const q = base(); q.evidence[0].checked = '2027-02-01'; q.evidence[1].checked = '2026-01-01'
    const { errors, warnings } = lint(q)
    expect(errors).toContain('evidence[0].checked: is in the future')
    expect(warnings).toContain('evidence[1].checked: older than 180 days, re-check it')
  })

  it('accepts the Indian date just after midnight, while UTC is still on the day before', () => {
    const q = base(); q.evidence[0].checked = '2026-12-28'
    expect(lintQuest(q, q.id, new Date('2026-12-27T18:39:00Z')).errors).toEqual([])
  })

  it('requires the id to match the file name', () => {
    expect(lintQuest(base(), 'other-name', today).errors).toContain('id: must match the file name (other-name.md)')
  })

  it('keeps YAML `no` as a string, so it fails the boolean check instead of silently passing (E44)', () => {
    const q = parseQuestFile('---\nstart_while_employed: no\n---\n').data as any
    expect(q.start_while_employed).toBe('no')
  })

  it('asks for a price only in the markets the quest serves', () => {
    const inOnly = base(); inOnly.regions = ['IN']; delete inOnly.price.global
    expect(lint(inOnly).errors).toEqual([])
    const missing = base(); missing.regions = ['IN']; delete missing.price.in; delete missing.price.global
    expect(lint(missing).errors).toContain('price.in: missing')
  })

  it('requires budget lines to add up to the start cost', () => {
    const q = base(); q.budget[0].usd = 50
    expect(lint(q).errors).toContain('budget: lines add up to $130, not start_cost_usd $100')
  })

  it('catches an unquoted comma that cuts a budget line short', () => {
    const q = base(); q.budget[0] = { ...q.budget[0], item: 'Domain', 'email and site': null }
    expect(lint(q).errors).toContain('budget: a line has keys besides item and usd; put item text that contains a comma in quotes')
  })

  it('rejects a unit cost at or above the lowest price', () => {
    const q = base(); q.unit_cost.global = 300
    expect(lint(q).errors).toContain('unit_cost.global: is not below the lowest price, so every sale loses money')
  })

  it('checks the market region and the buyer tags', () => {
    const q = base(); q.market.region = 'global'; q.regions = ['IN']; delete q.price.global; q.buyer_tags = ['aliens']
    const { errors } = lint(q)
    expect(errors).toContain('market.region: must be one of the quest regions')
    expect(errors.some(e => e.startsWith('buyer_tags: must list one or more of'))).toBe(true)
  })

  it('rejects an ad test that costs more than the whole start budget', () => {
    const q = base(); q.ad_test = { channel: 'Google Search', audience: 'invoice keywords', daily_usd: 20, days: 10, decide: 'stop if no signups' }
    expect(lint(q).errors).toContain('ad_test: costs more than the whole start budget')
  })

  it('rejects fit terms too generic to match on (E10)', () => {
    const q = base(); q.fit.industries = ['training', 'corporate training']
    expect(lint(q).errors).toEqual(['fit.industries: "training" is too generic to match on; use a specific phrase such as "corporate training"'])
  })

  it('rejects a reversed price range and an unknown unit', () => {
    const q = base(); q.price.in = { amount: [40000, 15000], unit: 'weekly', source: 'estimate' }
    const { errors } = lint(q)
    expect(errors).toContain('price.in.amount: must be a positive number or [min, max]')
    expect(errors).toContain('price.in.unit: must be one of month, project, year, one-time')
  })
})

describe('customersFor (E34)', () => {
  it('computes monthly, ranged and one-time prices', () => {
    expect(customersFor(1_000_000, { amount: 1000, unit: 'month', source: 'estimate' })).toBe(84)
    expect(customersFor(10_000_000, { amount: 25000, unit: 'month', source: 'estimate' })).toBe(34)
    expect(customersFor(1_000_000, { amount: [800, 1200], unit: 'month', source: 'estimate' })).toBe(84)
    expect(customersFor(1_000_000, { amount: 2500, unit: 'project', source: 'estimate' })).toBe(400)
  })
})

describe('questMath', () => {
  it('computes customers, margin and the share of the sourced reachable market', () => {
    const m = questMath({ ...base(), body: '' } as Quest)
    expect(m.in).toEqual({ target: '₹1 Cr ARR', customers: 31, unit: 'month', margin_per_unit: 26900, margin_pct: 98, reachable: 10000, share_pct: 0.31 })
    // the market block is IN, so the global market gets no share figure
    expect(m.global).toEqual({ target: '$1M ARR', customers: 152, unit: 'month', margin_per_unit: 535, margin_pct: 97 })
  })
})

describe('nearDuplicates (E48)', () => {
  it('warns on near-identical title and buyer, not on different ideas', () => {
    const a = { id: 'a', title: 'GST reconciliation for CA firms', buyer: 'small CA firms in India' }
    const b = { id: 'b', title: 'GST reconciliation for CA firms', buyer: 'small CA firms India' }
    const c = { id: 'c', title: 'AI receptionist for dental clinics', buyer: 'dentists' }
    expect(nearDuplicates([a, b, c]).map(([x, y]) => `${x}~${y}`)).toEqual(['a~b'])
  })
})
