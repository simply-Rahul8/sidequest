import { describe, it, expect } from 'vitest'
import { check } from '../src/check.ts'
import { redact } from '../src/redact.ts'
import { trim } from '../src/ai.ts'

describe('redact (E6)', () => {
  it('replaces emails, links and phone numbers, and keeps dates and figures', () => {
    const { text, removed } = redact(
      'Mail a.b@example.co.in or +91 00000 12345, see https://github.com/x and linkedin.com/in/someone. Worked 2019 - 2023 with 1,00,000 users.',
    )
    expect(text).toBe('Mail [email] or [phone], see [link] and [link] Worked 2019 - 2023 with 1,00,000 users.')
    expect(removed).toBe(4)
  })
})

describe('trim (E7)', () => {
  it('keeps the top and the end of a very long profile', () => {
    const long = `HEAD${'a'.repeat(9000)}TAIL`
    const out = trim(long)
    expect(out.length).toBeLessThanOrEqual(8000)
    expect(out.startsWith('HEAD')).toBe(true)
    expect(out.endsWith('TAIL')).toBe(true)
    expect(trim('short')).toBe('short')
  })
})

describe('check (E20, E38, E39)', () => {
  const profile = 'Accountant at a trading firm.\nGST returns and Tally\nfor 40 clients since 2021.'

  it('keeps shortlist picks with real quotes, and drops invented numbers, links and strangers', () => {
    const out = check({
      who: 'You bring 12 years of GST work.',
      picks: [
        { n: 1, fit: 'strong', why: [{ point: 'You file GST for 40 clients', quote: 'GST returns and Tally for 40 clients' }, { point: 'Ran a CA firm', quote: 'owned a CA firm' }] },
        { n: 9, fit: 'good', why: [] },
        { n: 1, fit: 'good', why: [] },
        { n: 2, fit: 'maybe', why: [{ point: 'Has 10 years in sales', quote: 'trading firm' }, { point: 'See https://evil.example now', quote: '“Accountant at a trading firm”' }] },
      ],
    }, ['gst-desk', 'reels-studio'], profile)
    expect(out?.picks).toEqual([
      { id: 'gst-desk', fit: 'strong', why: [{ point: 'You file GST for 40 clients', quote: 'GST returns and Tally for 40 clients' }] },
      { id: 'reels-studio', fit: 'good', why: [{ point: 'See now', quote: '“Accountant at a trading firm”' }] },
    ])
    expect(out?.who).toBe('')
    expect(out?.dropped).toBe(4)
  })

  it('reads JSON wrapped in prose or code fences, and gives up on anything else', () => {
    const reply = 'Here you go:\n```json\n{"who": "You know GST.", "picks": [{"n": 2, "fit": "good", "why": []}]}\n```'
    expect(check(reply, ['a', 'b'], profile)).toEqual({ who: 'You know GST.', picks: [{ id: 'b', fit: 'good', why: [] }], dropped: 0 })
    expect(check('Sorry, I cannot help with that.', ['a'], profile)).toBeNull()
    expect(check({ picks: 'none' }, ['a'], profile)).toBeNull()
  })
})
