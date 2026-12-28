// The free AI runs from the browser: contact details removed (E6), long profiles trimmed (E7), then one of the Worker's
// fixed tasks, personalize or rewrite a first message.
import { redact } from './redact.ts'

export type AiError = 'signin' | 'allowance' | 'pool' | 'failed'
type Run = { result: unknown; model: string; tokensLeft: number; sent: string; removed: number }
export type AiOutcome = ({ ok: true; candidates: string[] } & Run) | { ok: false; error: AiError }
export type RewriteOutcome = ({ ok: true } & Run) | { ok: false; error: AiError }

const MAX = 8000
// E7: very long profiles keep their top (headline, about, recent roles) and their end (the PDF's sidebar of skills).
export const trim = (text: string, max = MAX) => (text.length <= max ? text : `${text.slice(0, max - 2100)}\n…\n${text.slice(-2000)}`)
// What every AI path sends: the free pool, the member's own key and copy-prompt.
export const prepare = (profile: string) => {
  const r = redact(profile)
  return { sent: trim(r.text.trim()), removed: r.removed }
}

async function run(path: string, profile: string, payload: object) {
  const { sent, removed } = prepare(profile)
  try {
    const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: sent, ...payload }) })
    const body = await res.json()
    if (res.ok) return { ok: true as const, ...body, sent, removed }
    if (res.status === 401) return { ok: false as const, error: 'signin' as const }
    return { ok: false as const, error: body?.error === 'allowance' || body?.error === 'pool' ? (body.error as AiError) : 'failed' as const }
  } catch {
    return { ok: false as const, error: 'failed' as const }
  }
}
export const personalize = (profile: string, candidates: string[]): Promise<AiOutcome> => run('/api/ai/personalize', profile, { candidates })
export const rewrite = (profile: string, quest: string): Promise<RewriteOutcome> => run('/api/ai/message', profile, { quest })
