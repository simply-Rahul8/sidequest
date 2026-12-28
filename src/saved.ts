// AI answers kept in this tab, one per quest (E40): a reload or another quest doesn't lose a run the member paid for in
// tokens or money. Start over clears them. Each is checked when read back, since a tab can outlive an update.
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
