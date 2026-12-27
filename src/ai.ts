// The free AI run from the browser: contact details removed (E6), long profiles trimmed (E7), then the Worker's fixed task.
import { redact } from './redact.ts'

export type AiError = 'signin' | 'allowance' | 'pool' | 'failed'
export type AiOutcome =
  | { ok: true; result: unknown; candidates: string[]; model: string; tokensLeft: number; sent: string; removed: number }
  | { ok: false; error: AiError }

const MAX = 8000
// E7: very long profiles keep their top (headline, about, recent roles) and their end (the PDF's sidebar of skills).
export const trim = (text: string, max = MAX) => (text.length <= max ? text : `${text.slice(0, max - 2100)}\n…\n${text.slice(-2000)}`)
// What every AI path sends: the free pool, the member's own key and copy-prompt.
export const prepare = (profile: string) => {
  const r = redact(profile)
  return { sent: trim(r.text.trim()), removed: r.removed }
}

export async function personalize(profile: string, candidates: string[]): Promise<AiOutcome> {
  const { sent, removed } = prepare(profile)
  try {
    const res = await fetch('/api/ai/personalize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: sent, candidates }),
    })
    const body = await res.json()
    if (res.ok) return { ok: true, ...body, sent, removed }
    if (res.status === 401) return { ok: false, error: 'signin' }
    return { ok: false, error: body?.error === 'allowance' || body?.error === 'pool' ? body.error : 'failed' }
  } catch {
    return { ok: false, error: 'failed' }
  }
}
