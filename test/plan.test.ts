import { describe, it, expect } from 'vitest'
import { PROGRESS, addDays, itemKey, readProgress, sprintWeeks, timeBox, today, writeProgress } from '../src/plan.ts'
import type { Quest } from '../src/quest.ts'

const memory = (init: Record<string, string> = {}) => {
  const m = new Map(Object.entries(init))
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
}

describe('saved ticks (U11)', () => {
  it('round-trips one quest without touching the others', () => {
    const s = memory()
    writeProgress(s, 'a', { done: ['validate:X'], start: '2026-12-30' })
    writeProgress(s, 'b', { done: [] })
    expect(readProgress(s, 'a')).toEqual({ done: ['validate:X'], start: '2026-12-30' })
    expect(readProgress(s, 'b')).toEqual({ done: [] })
    expect(readProgress(s, 'c')).toEqual({ done: [] })
  })

  it('keeps only well-formed ticks and dates from storage anyone can edit', () => {
    const s = memory({ [PROGRESS]: JSON.stringify({ a: { done: ['ok', 7, null], start: 'next week' }, b: 'junk' }) })
    expect(readProgress(s, 'a')).toEqual({ done: ['ok'] })
    expect(readProgress(s, 'b')).toEqual({ done: [] })
    expect(readProgress(memory({ [PROGRESS]: '{not json' }), 'a')).toEqual({ done: [] })
    expect(readProgress(memory({ [PROGRESS]: '[1,2]' }), 'a')).toEqual({ done: [] })
  })

  it('keys an item by its section and text, not its place in the list', () => {
    expect(itemKey('validate', 'Ask 15 founders')).toBe(itemKey('validate', 'Ask 15 founders'))
    expect(itemKey('validate', 'Ask 15 founders')).not.toBe(itemKey('week_one', 'Ask 15 founders'))
  })
})

describe('the 30-day sprint (U11)', () => {
  const q = {
    week_one: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], launch_channels: ['groups', 'directories'], build_steps: ['x', 'y', 'z'],
    growth_angles: ['p', 'q', 'r'], first_customers: 'Friends first.', learn_first: 'The CRM.',
  } as Quest

  it('builds four weeks from the playbook, with every task keyed once', () => {
    const weeks = sprintWeeks(q)
    expect(weeks.map(w => w.tasks.length)).toEqual([7, 2, 3, 3])
    expect(weeks[0].tasks[6].label).toBe('Day 7')
    expect(weeks.filter(w => w.build)).toHaveLength(1)
    const keys = weeks.flatMap(w => w.tasks.map(t => t.key))
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('splits a week into hours with buyers, building and the review that add up', () => {
    for (const h of [5, 6, 8, 10, 12, 15]) for (const build of [false, true]) {
      const t = timeBox(h, build)
      expect(t.buyers + t.build + t.review).toBe(h)
      expect(build ? t.build >= t.buyers : t.buyers >= t.build).toBe(true)
    }
    expect(timeBox(5, false)).toEqual({ buyers: 3, build: 1, review: 1 })
  })

  it('counts days across a month and year end, in the member’s own date', () => {
    expect(addDays('2026-12-30', 29)).toBe('2027-01-28')
    expect(addDays('2027-02-27', 2)).toBe('2027-03-01')
    expect(today(new Date(2026, 11, 31, 23, 30))).toBe('2026-12-31')
  })
})
