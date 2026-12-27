import { describe, it, expect } from 'vitest'
import { guessLevel, guessRegion, has, marks, pick, rank, type Match } from '../src/match.ts'
import type { Quest } from '../src/quest.ts'

const quest = (id: string, field: string, level: 1 | 2 | 3, fit: Partial<Quest['fit']> = {}, extra: Partial<Quest> = {}) =>
  ({
    id, field, level, regions: ['IN', 'global'], hours_min: 5, start_cost_usd: 100, start_while_employed: true,
    fit: { roles: [], industries: [], skills: [], synonyms: [], strong_if: [], ...fit }, ...extra,
  }) as Quest

// Ranked matches with falling scores, each in its own field unless one is given.
const ranked = (specs: [level: 1 | 2 | 3, field?: string][], extra: Partial<Quest> = {}): Match[] =>
  specs.map(([level, field], i) => ({ quest: quest(`q${String(i).padStart(2, '0')}`, field ?? `f${i}`, level, {}, extra), score: 100 - i, matched: [], stretch: false }))

describe('has (E8)', () => {
  it('matches whole words and keeps symbols in terms', () => {
    expect(has('Skilled in C++ and Node.js', 'c++')).toBe(true)
    expect(has('Skilled in C++ and Node.js', 'node.js')).toBe(true)
    expect(has('Excellent communication', 'excel')).toBe(false)
    expect(has('GSTR-2B matching', 'gstr-2b')).toBe(true)
  })

  it('matches short acronyms only in capitals', () => {
    expect(has('Worked in IT support', 'it')).toBe(true)
    expect(has('I made it work', 'it')).toBe(false)
    expect(has('CA Inter qualified', 'ca')).toBe(true)
    expect(has('Call me at 5 pm', 'pm')).toBe(false)
  })
})

describe('rank', () => {
  const quests = [
    quest('gst', 'finance', 2, { industries: ['accounting'], skills: ['gst', 'tally'] }),
    quest('reels', 'real-estate', 1, { industries: ['real estate'], skills: ['video editing'] }),
    quest('excel-everywhere', 'any', 1, { skills: ['excel'] }),
  ]

  it('puts the quest with more, heavier and rarer matching terms first', () => {
    const r = rank('Accountant in an accounting firm. Skills: GST, Tally, Excel', quests)
    expect(r.map(m => m.quest.id)).toEqual(['gst', 'excel-everywhere', 'reels'])
    expect(r[0].matched).toEqual(['accounting', 'gst', 'tally'])
  })

  it('ignores section headings that every profile has (E10)', () => {
    const school = quest('school', 'education', 1, { industries: ['education'] })
    expect(rank('Education: B.Com\nEducation\nSkills: Tally', [school])[0].score).toBe(0)
    expect(rank('Teacher at a K-12 education company', [school])[0].matched).toEqual(['education'])
  })

  it('breaks ties by id so results never shuffle (E11)', () => {
    expect(rank('nothing relevant here', quests).map(m => m.quest.id)).toEqual(['excel-everywhere', 'gst', 'reels'])
  })
})

describe('marks', () => {
  it('highlights what matched, as written in the profile, by the same rules as matching', () => {
    const text = 'Skills\nCBSE teacher, it works. Question paper setting in Excel, excellent results'
    const runs = marks(text, ['cbse', 'it', 'excel', 'skills', 'question paper', 'question paper setting'])
    expect(runs.filter(r => r.hit).map(r => r.text)).toEqual(['CBSE', 'Question paper setting', 'Excel'])
    expect(runs.map(r => r.text).join('')).toBe(text)
  })
})

describe('pick (E12, E14, E15)', () => {
  it('returns 7 quests at the member level and 3 stretch quests one level up', () => {
    const { picks } = pick(ranked([...Array(8).fill([2]), ...Array(5).fill([3]), ...Array(5).fill([1])]), { level: 2 })
    expect(picks).toHaveLength(10)
    expect(picks.filter(m => m.stretch).map(m => m.quest.level)).toEqual([3, 3, 3])
    expect(picks.filter(m => !m.stretch).every(m => m.quest.level <= 2)).toBe(true)
  })

  it('keeps at most 2 quests per field when close alternatives exist', () => {
    const { picks } = pick(ranked([[2, 'finance'], [2, 'finance'], [2, 'finance'], ...Array(8).fill([2])]), { level: 3 })
    expect(picks.filter(m => m.quest.field === 'finance')).toHaveLength(2)
  })

  it('lets a quest two levels up in as a stretch only when the profile matches it (E14)', () => {
    const list = ranked([...Array(9).fill([1]), [2], [3], [3]])
    list[11] = { ...list[11], score: 0 }
    const { picks } = pick(list, { level: 1 })
    const ids = picks.map(m => m.quest.id)
    expect(ids).toContain('q10')
    expect(ids).not.toContain('q11')
    expect(picks.find(m => m.quest.id === 'q10')?.stretch).toBe(true)
  })

  it('fills from other levels when a level runs short, and always returns 10', () => {
    const { picks } = pick(ranked([...Array(4).fill([1]), ...Array(8).fill([3])]), { level: 1 })
    expect(picks).toHaveLength(10)
    expect(picks.filter(m => m.stretch).every(m => m.quest.level === 3)).toBe(true)
  })

  it('relaxes time before budget and reports it, instead of coming back empty', () => {
    const { picks, relaxed } = pick(ranked(Array(12).fill([2]), { hours_min: 8 }), { hours: 4, budget_usd: 500 })
    expect(relaxed).toEqual(['hours'])
    expect(picks).toHaveLength(10)
  })

  it('relaxes the market last, and keeps quests that serve the member above the ones let back in', () => {
    const r = ranked(Array(12).fill([2]), { regions: ['IN'] })
    r[11].quest.regions = ['global']
    const { picks, relaxed } = pick(r, { region: 'global' })
    expect(relaxed).toEqual(['region'])
    expect(picks).toHaveLength(10)
    expect(picks[0].quest.regions).toEqual(['global'])
  })
})

describe('chip defaults', () => {
  it('guesses the level from the skills a profile mentions', () => {
    expect(guessLevel('Python developer, FastAPI and LangChain')).toBe(3)
    expect(guessLevel('Accountant, Tally and Excel')).toBe(2)
    expect(guessLevel('Dermatologist running a clinic')).toBe(1)
  })

  it('guesses the market from the location', () => {
    expect(guessRegion('Hyderabad, Telangana, India')).toBe('IN')
    expect(guessRegion('Austin, Texas, United States')).toBe('global')
  })
})
