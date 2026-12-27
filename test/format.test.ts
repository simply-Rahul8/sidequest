import { describe, it, expect } from 'vitest'
import { dateText, host, marketFor, nonLatinShare, paragraphs, priceText, stale } from '../src/format.ts'
import type { Quest } from '../src/quest.ts'

describe('format', () => {
  it('writes prices in the market currency, with Indian digit grouping for rupees (E47)', () => {
    expect(priceText('in', { amount: [15000, 40000], unit: 'year', source: 'estimate' })).toBe('₹15,000–40,000 a year')
    expect(priceText('in', { amount: 150000, unit: 'project', source: 'estimate' })).toBe('₹1,50,000 a project')
    expect(priceText('global', { amount: [1500, 4000], unit: 'one-time', source: 'estimate' })).toBe('$1,500–4,000 one-time')
  })

  it("shows a quest in the member's market when it sells there", () => {
    const both = { price: { in: {}, global: {} } } as Quest
    const indiaOnly = { price: { in: {} } } as Quest
    expect(marketFor(both, 'global')).toBe('global')
    expect(marketFor(indiaOnly, 'global')).toBe('in')
    expect(marketFor({ price: { global: {} } } as Quest, 'IN')).toBe('global')
  })

  it('formats dates and sources, and flags evidence older than 180 days (E46)', () => {
    expect(dateText('2026-12-27')).toBe('27 Dec 2026')
    expect(host('https://to.indeed.com/aavnd6zxjbwf')).toBe('indeed.com')
    expect(host('https://www.constructionworld.in/x')).toBe('constructionworld.in')
    const e = { kind: 'jobs', claim: 'c', url: 'https://example.com', checked: '2026-06-01' } as const
    expect(stale(e, new Date('2026-11-27'))).toBe(false)
    expect(stale(e, new Date('2026-12-27'))).toBe(true)
  })

  it('splits a quest body into lead-in paragraphs without rendering markup', () => {
    expect(paragraphs('**Why this fits.** One.\n\n**Price logic.** Two **bold** words.\n\nPlain <b>tag</b>')).toEqual([
      { lead: 'Why this fits.', text: 'One.' },
      { lead: 'Price logic.', text: 'Two bold words.' },
      { lead: '', text: 'Plain <b>tag</b>' },
    ])
  })

  it('measures how much of a profile is outside the Latin script (E5)', () => {
    expect(nonLatinShare('Teacher at a CBSE school')).toBe(0)
    expect(nonLatinShare('నేను గణితం టీచర్ Teacher')).toBeGreaterThan(0.3)
    expect(nonLatinShare('')).toBe(0)
  })
})
