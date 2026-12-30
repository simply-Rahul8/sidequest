// AI answers kept in this tab, one per quest (E40): a reload or another quest doesn't lose a run the member paid for in
// tokens or money. Start over clears them. Each is checked when read back, since a tab can outlive an update.
import type { Buyer, Chips } from './match.ts'
import { BUYER_TAGS } from './quest.ts'

export const SAVED_KIT = 'sq_kit'
export const SAVED_MESSAGE = 'sq_msg'

const all = (store: string): Record<string, unknown> => {
  try { return JSON.parse(sessionStorage.getItem(store) ?? '{}') ?? {} } catch { return {} }
}
export function loadSaved<T>(store: string, id: string, ok: (x: any) => boolean): T | null {
  const x = all(store)[id]
  return ok(x) ? (x as T) : null
}
export function save(store: string, id: string, value: unknown) {
  try { sessionStorage.setItem(store, JSON.stringify({ ...all(store), [id]: value })) } catch { /* private mode */ }
}

// The results view for one profile: settings, review edits and the edited text. A reload or the sign-in round trip
// keeps it, and with it the AI ranking made for it (E78, E80).
export const SAVED_VIEW = 'sq_view'
export type View = { own: string; extra: string[]; chosen: Chips; off: string[]; added: string[]; buyerAdd: Buyer[]; buyerOff: Buyer[] }
export function readView(profile: string): Partial<View> {
  let v
  try { v = JSON.parse(sessionStorage.getItem(SAVED_VIEW) ?? 'null') } catch { return {} }
  if (v?.profile !== profile) return {}
  const list = (x: unknown) => (Array.isArray(x) && x.every(s => typeof s === 'string') ? (x as string[]) : undefined)
  const buyers = (x: unknown) => list(x)?.filter((t): t is Buyer => (BUYER_TAGS as readonly string[]).includes(t))
  return {
    own: typeof v.own === 'string' ? v.own : undefined,
    extra: list(v.extra)?.length === 3 ? v.extra : undefined,
    chosen: v.chosen && typeof v.chosen === 'object' && !Array.isArray(v.chosen) ? v.chosen : undefined,
    off: list(v.off),
    added: list(v.added),
    buyerAdd: buyers(v.buyerAdd),
    buyerOff: buyers(v.buyerOff),
  }
}
export function saveView(profile: string, view: View) {
  try { sessionStorage.setItem(SAVED_VIEW, JSON.stringify({ profile, ...view })) } catch { /* private mode */ }
}
