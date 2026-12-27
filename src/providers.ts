// Members' own keys (E32-E36). Requests go from this tab straight to the provider: SideQuest's Worker never sees the key
// or the profile, and the key lives only in this tab's memory. Models and prices were read from each provider's docs on
// 2026-12-27. Claude goes through Anthropic's SDK, loaded only when it's used; OpenAI and Gemini are one fetch each.
import { SCHEMA } from './prompt.ts'

export type Provider = 'anthropic' | 'openai' | 'google'
export type Model = { id: string; label: string; price: [number, number] } // $ per million input and output tokens
type Messages = { role: string; content: string }[]

export const PROVIDERS: Record<Provider, { name: string; models: Model[] }> = {
  anthropic: {
    name: 'Claude',
    models: [
      { id: 'claude-opus-5-5', label: 'Claude Opus 5.5', price: [4, 20] },
      { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5', price: [2, 10] },
      { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5', price: [0.1, 0.5] },
    ],
  },
  openai: {
    name: 'OpenAI',
    models: [
      { id: 'gpt-6.3-astra', label: 'GPT-6.3 Astra', price: [8, 40] },
      { id: 'gpt-6-luna', label: 'GPT-6 Luna', price: [0.1, 0.5] },
    ],
  },
  google: {
    name: 'Gemini',
    // Flash prices double on 1 Jan 2027; these are the new ones.
    models: [
      { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash', price: [1.5, 7.5] },
      { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite', price: [0.3, 2.5] },
    ],
  },
}

// E33: the provider from the key's prefix. Anthropic's keys also start with "sk-", so they are checked first.
export function detect(key: string): Provider | null {
  if (!/^[\x21-\x7e]{20,}$/.test(key)) return null
  return key.startsWith('sk-ant-') ? 'anthropic' : key.startsWith('sk-') ? 'openai' : key.startsWith('AIza') ? 'google' : null
}

// E36: the prompt at about 3 characters a token, plus the answer and the model's thinking.
export const cost = (m: Model, promptChars: number) => (Math.ceil(promptChars / 3) * m.price[0] + 3000 * m.price[1]) / 1e6

export type KeyError = 'key' | 'credit' | 'rate' | 'model' | 'busy' | 'declined' | 'cut' | 'network' | 'other'
export type KeyOutcome = { ok: true; result: string } | { ok: false; error: KeyError; detail?: string }

const MAX_OUT = 16000
// E34: one plain reason per kind of failure, whichever provider it came from.
const failure = (status: number, credit: boolean, detail?: unknown): KeyOutcome => ({
  ok: false,
  error: credit || status === 402 ? 'credit' : status === 401 || status === 403 ? 'key' : status === 404 ? 'model'
    : status === 429 ? 'rate' : status >= 500 ? 'busy' : 'other',
  detail: typeof detail === 'string' ? detail.slice(0, 200) : undefined,
})

export async function runWithKey(provider: Provider, model: string, key: string, messages: Messages): Promise<KeyOutcome> {
  try {
    return await (provider === 'anthropic' ? claude : provider === 'openai' ? openai : gemini)(model, key, messages)
  } catch {
    return { ok: false, error: 'network' }
  }
}

async function claude(model: string, key: string, messages: Messages, fallback = !model.includes('haiku')): Promise<KeyOutcome> {
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true })
  const [system, user] = messages
  try {
    const msg = await client.beta.messages.create({
      model,
      max_tokens: MAX_OUT,
      system: system.content,
      messages: [{ role: 'user', content: user.content }],
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } },
      // A declined request re-runs on the model Anthropic picks for that kind of refusal. Haiku has no fallback.
      ...(fallback && { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }),
    })
    if (msg.stop_reason === 'refusal') return { ok: false, error: 'declined' }
    if (msg.stop_reason === 'max_tokens') return { ok: false, error: 'cut' }
    // After a fallback, the answer is the text that follows the last hand-over.
    const answer = msg.content.slice(msg.content.findLastIndex(b => b.type === 'fallback') + 1)
    return { ok: true, result: answer.map(b => (b.type === 'text' ? b.text : '')).join('') }
  } catch (e) {
    // The fallback is a beta; if a request with it is refused as malformed, run once without it.
    if (fallback && e instanceof Anthropic.BadRequestError) return claude(model, key, messages, false)
    if (e instanceof Anthropic.APIConnectionError) return { ok: false, error: 'network' }
    if (e instanceof Anthropic.APIError) return failure(e.status ?? 0, e.type === 'billing_error', e.message)
    throw e
  }
}

async function openai(model: string, key: string, messages: Messages): Promise<KeyOutcome> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages,
      reasoning_effort: 'medium',
      max_completion_tokens: MAX_OUT,
      response_format: { type: 'json_schema', json_schema: { name: 'side_quests', schema: SCHEMA, strict: true } },
    }),
  })
  const body = await res.json().catch(() => null)
  const err = body?.error
  if (!res.ok) return failure(res.status, err?.code === 'credit_balance_exhausted' || err?.type === 'insufficient_quota', err?.message)
  const c = body?.choices?.[0]
  if (c?.message?.refusal || c?.finish_reason === 'content_filter') return { ok: false, error: 'declined' }
  if (c?.finish_reason === 'length') return { ok: false, error: 'cut' }
  return { ok: true, result: c?.message?.content ?? '' }
}

async function gemini(model: string, key: string, [system, user]: Messages): Promise<KeyOutcome> {
  // The key goes in a header, never in the URL (E32).
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system.content }] },
      contents: [{ role: 'user', parts: [{ text: user.content }] }],
      generationConfig: { responseMimeType: 'application/json', responseJsonSchema: SCHEMA, maxOutputTokens: MAX_OUT },
    }),
  })
  const body = await res.json().catch(() => null)
  const err = body?.error
  // Google answers a bad key with 400 INVALID_ARGUMENT, not 401.
  if (!res.ok) return failure(res.status === 400 && /api key/i.test(err?.message ?? '') ? 401 : res.status, false, err?.message)
  const c = body?.candidates?.[0]
  if (body?.promptFeedback?.blockReason || (c?.finishReason && !['STOP', 'MAX_TOKENS'].includes(c.finishReason))) {
    return { ok: false, error: 'declined' }
  }
  if (c?.finishReason === 'MAX_TOKENS') return { ok: false, error: 'cut' }
  const parts: { text?: string; thought?: boolean }[] = c?.content?.parts ?? []
  return { ok: true, result: parts.filter(p => !p.thought).map(p => p.text ?? '').join('') }
}
