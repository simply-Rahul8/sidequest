import { afterEach, describe, it, expect, vi } from 'vitest'
import { SAVED_VIEW, readView } from '../src/saved.ts'

const tab = (raw: string) => vi.stubGlobal('sessionStorage', { getItem: (k: string) => (k === SAVED_VIEW ? raw : null) })
afterEach(() => vi.unstubAllGlobals())

describe('the results view kept in the tab (E78, E80)', () => {
  const view = {
    profile: 'HR executive', own: 'HR executive, payroll', extra: ['', '', 'clinics'], chosen: { keep_job: true },
    off: ['recruiter'], added: ['payroll processing'], buyerAdd: ['clinics', 'aliens'], buyerOff: [],
  }

  it('comes back for the same profile, without buyers the app doesn’t know', () => {
    tab(JSON.stringify(view))
    expect(readView('HR executive')).toEqual({
      own: 'HR executive, payroll', extra: ['', '', 'clinics'], chosen: { keep_job: true }, off: ['recruiter'],
      added: ['payroll processing'], buyerAdd: ['clinics'], buyerOff: [],
    })
    expect(readView('Maths teacher')).toEqual({})
  })

  it('drops fields of the wrong shape, and anything that isn’t JSON', () => {
    tab(JSON.stringify({ ...view, off: 'recruiter', extra: ['a'], chosen: [1], own: 7 }))
    expect(readView('HR executive')).toEqual({ added: ['payroll processing'], buyerAdd: ['clinics'], buyerOff: [] })
    tab('{not json')
    expect(readView('HR executive')).toEqual({})
  })
})
