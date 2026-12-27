// The free AI run from the browser: contact details removed (E6), long profiles trimmed (E7), then the Worker's fixed task.
import { redact } from './redact.ts'

export type AiError = 'signin' | 'allowance' | 'pool' | 'failed'
export type AiOutcome =
  | { ok: true; result: unknown; candidates: string[]; model: string; tokensLeft: number; sent: string; removed: number }
  | { ok: false; error: AiError }

const MAX = 8000
// E7: very long profiles keep their top (headline, about, recent roles) and their end (the PDF's sidebar of skills).
export const trim = (text: string) => (text.length <= MAX ? text : `${text.slice(0, MAX - 2100)}\n…\n${text.slice(-2000)}`)

export async function personalize(profile: string, candidates: string[]): Promise<AiOutcome> {
  const redacted = redact(profile)
  const sent = trim(redacted.text.trim())
  try {
    const res = await fetch('/api/ai/personalize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: sent, candidates }),
    })
    const body = await res.json()
    if (res.ok) return { ok: true, ...body, sent, removed: redacted.removed }
    if (res.status === 401) return { ok: false, error: 'signin' }
    return { ok: false, error: body?.error === 'allowance' || body?.error === 'pool' ? body.error : 'failed' }
  } catch {
    return { ok: false, error: 'failed' }
  }
}
