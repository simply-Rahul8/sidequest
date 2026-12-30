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

  // E39: how chatbots really answer when the prompt is pasted in.
  const ids = ['gst-desk', 'reels-studio', 'clinic-desk']
  const messy: [string, string, string[]][] = [
    ['code fences', '```json\n{"who": "x", "picks": [{"n": 1, "fit": "good", "why": []}]}\n```', ['gst-desk']],
    ['prose around it', 'Sure! Here are your picks:\n{"who": "x", "picks": [{"n": 2, "fit": "good", "why": []}]}\nWant more detail?', ['reels-studio']],
    ['trailing commas', '{"who": "x", "picks": [{"n": 1, "fit": "good", "why": [],}, {"n": 3, "fit": "good", "why": [],},],}', ['gst-desk', 'clinic-desk']],
    ['typographic quotes', '{“who”: “x”, “picks”: [{“n”: 3, “fit”: “good”, “why”: []}]}', ['clinic-desk']],
    ['numbers as text', '{"picks": [{"n": "#2", "fit": "Strong", "why": []}, {"n": "1", "fit": "good", "why": []}]}', ['reels-studio', 'gst-desk']],
    ['a cut-off pick', '{"who": "x", "picks": [{"n": 1, "fit": "good", "why": []}, {"n": 2, "fit": "go', ['gst-desk']],
    ['a cut-off reason', '{"picks": [{"n": 3, "fit": "good", "why": [{"point": "GST work", "quote": "GST returns and Tally"}, {"point": "Tal', ['clinic-desk']],
    ['quote marks inside a quote', '{"picks": [{"n": 1, "fit": "good", "why": [{"point": "Tally work", "quote": "“GST returns and Tally”"}]}]}', ['gst-desk']],
  ]
  it.each(messy)('reads a pasted answer with %s', (_, reply, expected) => {
    expect(check(reply, ids, profile)?.picks.map(p => p.id)).toEqual(expected)
  })

  it('keeps what a cut-off answer finished, and fits written in capitals', () => {
    expect(check(messy[6][1], ids, profile)?.picks[0].why).toEqual([{ point: 'GST work', quote: 'GST returns and Tally' }])
    expect(check(messy[4][1], ids, profile)?.picks[0].fit).toBe('strong')
  })

  it('reads JSON wrapped in prose or code fences, and gives up on anything else', () => {
    const reply = 'Here you go:\n```json\n{"who": "You know GST.", "picks": [{"n": 2, "fit": "good", "why": []}]}\n```'
    expect(check(reply, ['a', 'b'], profile)).toEqual({ who: 'You know GST.', picks: [{ id: 'b', fit: 'good', why: [] }], dropped: 0 })
    expect(check('Sorry, I cannot help with that.', ['a'], profile)).toBeNull()
    expect(check({ picks: 'none' }, ['a'], profile)).toBeNull()
  })

  it('keeps a short tradeoff, without links or numbers the profile lacks (U10)', () => {
    const pick = (tradeoff: unknown) => check({ picks: [{ n: 1, fit: 'good', why: [], tradeoff }] }, ['a'], profile)!.picks[0]
    expect(pick('You have not sold to clinics yet; see https://x.example first.').tradeoff).toBe('You have not sold to clinics yet; see first.')
    expect(pick(`Learn the CRM first. ${'x'.repeat(300)}`).tradeoff).toHaveLength(160)
    expect(pick('Expect 6 months before it pays').tradeoff).toBeUndefined()
    expect(pick('You already file for 40 clients, so time is tight.').tradeoff).toBe('You already file for 40 clients, so time is tight.')
    expect(pick(undefined)).toEqual({ id: 'a', fit: 'good', why: [] })
  })

  it('drops a reason’s closing full stop, since the card follows it with the quote', () => {
    const out = check({ picks: [{ n: 1, fit: 'good', why: [{ point: 'You file GST returns.', quote: 'GST returns and Tally' }] }] }, ['a'], profile)
    expect(out?.picks[0].why[0].point).toBe('You file GST returns')
  })

  it('treats number words as numbers: "a decade" needs a decade, or 10, in the profile', () => {
    const who = (w: string, p = profile) => check({ who: w, picks: [{ n: 1, fit: 'good', why: [] }] }, ['a'], p)!.who
    expect(who('You bring a decade of GST work.')).toBe('')
    expect(who('Dozens of clients rely on you.')).toBe('')
    expect(who('Five years of filing.', 'Accountant for 5 years.')).toBe('Five years of filing.')
    expect(who('Over a decade in tax.', 'Over a decade in tax practice.')).toBe('Over a decade in tax.')
    expect(who('You often handle GST.')).toBe('You often handle GST.')
  })
})
