// U11: a quest's 30-day sprint, built from its own playbook, and the ticks a member makes on it and on the validation
// checklist. Ticks and the sprint's start date stay in this browser's localStorage, so they outlive the tab. They hold
// quest ids, item keys and dates, never profile text, and are checked when read, since anyone can edit them.
import { useEffect, useState } from 'react'
import { tagOf } from './prompt.ts'
import type { Quest } from './quest.ts'

export const PROGRESS = 'sq_progress'
const CHANGED = 'sq-progress'
const DATE = /^\d{4}-\d{2}-\d{2}$/
export type Progress = { done: string[]; start?: string }
type Store = Pick<Storage, 'getItem' | 'setItem'>

// A tick follows its item's text, so a reordered playbook keeps it; edit the text and the tick stays with the old wording.
export const itemKey = (section: string, text: string) => `${section}:${tagOf([text])}`

const all = (store: Store): Record<string, unknown> => {
  try {
    const x = JSON.parse(store.getItem(PROGRESS) ?? '{}')
    return x && typeof x === 'object' && !Array.isArray(x) ? x : {}
  } catch {
    return {}
  }
}
export function readProgress(store: Store, id: string): Progress {
  const p = all(store)[id] as { done?: unknown; start?: unknown } | undefined
  return {
    done: Array.isArray(p?.done) ? p.done.filter((k): k is string => typeof k === 'string').slice(0, 200) : [],
    ...(typeof p?.start === 'string' && DATE.test(p.start) && { start: p.start }),
  }
}
export function writeProgress(store: Store, id: string, p: Progress) {
  try { store.setItem(PROGRESS, JSON.stringify({ ...all(store), [id]: p })) } catch { /* full or blocked: ticks last until the page closes */ }
}

// Reading localStorage can itself throw when the browser blocks site data.
const local = (): Store | null => {
  try { return localStorage } catch { return null }
}

// One quest's ticks, kept in step across the playbook, the sprint page and other tabs.
export function useProgress(id: string) {
  const [p, setP] = useState<Progress>(() => { const s = local(); return s ? readProgress(s, id) : { done: [] } })
  useEffect(() => {
    const sync = () => { const s = local(); if (s) setP(readProgress(s, id)) }
    addEventListener(CHANGED, sync)
    addEventListener('storage', sync)
    return () => { removeEventListener(CHANGED, sync); removeEventListener('storage', sync) }
  }, [id])
  const set = (next: Progress) => {
    const s = local()
    if (s) writeProgress(s, id, next)
    setP(next)
    dispatchEvent(new Event(CHANGED))
  }
  return {
    ...p,
    toggle: (key: string) => set({ ...p, done: p.done.includes(key) ? p.done.filter(k => k !== key) : [...p.done, key] }),
    begin: (start: string) => set({ ...p, start }),
  }
}
export type ProgressState = ReturnType<typeof useProgress>

export type Task = { key: string; label: string; text: string }
export type Week = { title: string; build: boolean; note?: string; tasks: Task[] }
export const tasks = (section: string, items: string[], label: (i: number) => string = () => ''): Task[] =>
  items.map((text, i) => ({ key: itemKey(section, text), label: label(i), text }))

// Week one as the playbook plans it, then the buyers, the build and the content, all from the quest itself.
export function sprintWeeks(q: Quest): Week[] {
  return [
    { title: 'Talk to buyers', build: false, tasks: tasks('week_one', q.week_one, i => `Day ${i + 1}`) },
    { title: 'Win the first customers', build: false, note: q.first_customers, tasks: tasks('launch_channels', q.launch_channels, () => 'Reach out') },
    { title: 'Build and deliver', build: true, note: `Learn first: ${q.learn_first}`, tasks: tasks('build_steps', q.build_steps, () => 'Build') },
    { title: 'Grow, then decide', build: false, tasks: tasks('growth_angles', q.growth_angles, () => 'Post') },
  ]
}

// A week's hours: one for the review, and most of the rest where that week counts, with buyers or on the build.
export function timeBox(hours: number, build: boolean) {
  const review = hours >= 3 ? 1 : 0
  const main = Math.ceil((hours - review) * 0.6)
  const other = hours - review - main
  return build ? { build: main, buyers: other, review } : { buyers: main, build: other, review }
}

export const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10)
// The member's own calendar date, not UTC's.
export const today = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)
