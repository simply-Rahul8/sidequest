// Members' own keys (E32-E36). Requests go from this tab straight to the provider: SideQuest's Worker never sees the key
// or the profile, and the key lives only in this tab's memory. Models and prices were read from each provider's docs on
// 2026-12-27. Claude goes through Anthropic's SDK, loaded only when it's used; OpenAI and Gemini are one fetch each.
import { SCHEMA } from './prompt.ts'

export type Provider = 'anthropic' | 'openai' | 'google'
type Thinking = 'low' | 'medium' | 'high'
// price: $ per million input and output tokens; thinking: the Gemini 3.x thinking level asked for unless a task sets one.
export type Model = { id: string; label: string; price: [number, number]; thinking?: Thinking }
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
      // Low: on 4 personas (2027-01-02) the same picks as Google's default, medium, at 9.5 s a run instead of 164 s.
      { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash', price: [1.5, 7.5], thinking: 'low' },
      { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite', price: [0.3, 2.5] },
    ],
  },
}

// E33: the provider from the key's prefix. Anthropic's keys also start with "sk-", so they are checked first. Gemini keys
// made in AI Studio since 28 May 2026 are "auth" keys starting "AQ."; older ones start "AIza". Both go in x-goog-api-key.
export function detect(key: string): Provider | null {
  if (!/^[\x21-\x7e]{20,}$/.test(key)) return null
  return key.startsWith('sk-ant-') ? 'anthropic' : key.startsWith('sk-') ? 'openai' : key.startsWith('AIza') || key.startsWith('AQ.') ? 'google' : null
}

// A key pasted with its label or quotes ("GEMINI_API_KEY=AQ.…", "'sk-…'") still works: keys never hold spaces, =, :,
// quotes or commas, so the part with a known prefix is the key.
export const keyOf = (raw: string) => raw.split(/[\s=:"'`,;]+/).find(t => detect(t)) ?? raw.trim()

// E36: the prompt at about 3 characters a token, plus the answer and the model's thinking.
export const cost = (m: Model, promptChars: number, outTokens = 3000) => (Math.ceil(promptChars / 3) * m.price[0] + outTokens * m.price[1]) / 1e6

export type KeyError = 'key' | 'credit' | 'rate' | 'model' | 'busy' | 'declined' | 'cut' | 'network' | 'slow' | 'stopped' | 'other'
export type KeyOutcome = { ok: true; result: string } | { ok: false; error: KeyError; detail?: string }
// What a run asks for: the JSON shape, for long answers a progress callback, which also switches on streaming (E37), and
// a signal the member can stop it with.
// thinking overrides the model's Gemini 3.x thinking level (the eval compares them).
export type Task = { schema: object; name: string; onProgress?: (chars: number) => void; signal?: AbortSignal; thinking?: Thinking }
export const PERSONALIZE: Task = { schema: SCHEMA, name: 'side_quests' }
// A run gives up after 10 minutes. A Gemini launch kit took about 7 on a busy day (2026-12-30), so less would cut real answers.
export const RUN_LIMIT_MS = 10 * 60_000

const MAX_OUT = 16000
// E34: one plain reason per kind of failure, whichever provider it came from.
const failure = (status: number, credit: boolean, detail?: unknown): KeyOutcome => ({
  ok: false,
  error: credit || status === 402 ? 'credit' : status === 401 || status === 403 ? 'key' : status === 404 ? 'model'
    : status === 429 ? 'rate' : status >= 500 ? 'busy' : 'other',
  detail: typeof detail === 'string' ? detail.slice(0, 200) : undefined,
})

export async function runWithKey(provider: Provider, model: string, key: string, messages: Messages, task = PERSONALIZE): Promise<KeyOutcome> {
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), RUN_LIMIT_MS)
  const stop = () => ctl.abort()
  task.signal?.addEventListener('abort', stop)
  try {
    const out = await (provider === 'anthropic' ? claude : provider === 'openai' ? openai : gemini)(model, key, messages, { ...task, signal: ctl.signal })
      .catch((): KeyOutcome => ({ ok: false, error: 'network' }))
    // An aborted request fails as whatever the SDK or fetch makes of it; say which stop it was.
    return !out.ok && ctl.signal.aborted ? { ok: false, error: task.signal?.aborted ? 'stopped' : 'slow' } : out
  } finally {
    clearTimeout(timer)
    task.signal?.removeEventListener('abort', stop)
  }
}

// Server-sent events as parsed JSON, for the providers called with fetch. A malformed event is skipped.
async function* events(res: Response): AsyncGenerator<any> {
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader()
  let buf = ''
  for (;;) {
    const { value, done } = await reader.read()
    buf = (buf + (value ?? '')).replace(/\r\n?/g, '\n')
    for (let i = buf.indexOf('\n\n'); i >= 0 || (done && buf.trim()); i = buf.indexOf('\n\n')) {
      const block = i >= 0 ? buf.slice(0, i) : buf
      buf = i >= 0 ? buf.slice(i + 2) : ''
      const data = block.split('\n').filter(l => l.startsWith('data:')).map(l => l.slice(5).trim()).join('\n')
      if (data && data !== '[DONE]') {
        try { yield JSON.parse(data) } catch { /* skipped */ }
      }
    }
    if (done) return
  }
}

async function claude(model: string, key: string, messages: Messages, task: Task, fallback = !model.includes('haiku')): Promise<KeyOutcome> {
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true })
  const [system, user] = messages
  const params = {
    model,
    max_tokens: MAX_OUT,
    system: system.content,
    messages: [{ role: 'user' as const, content: user.content }],
    output_config: { effort: 'medium' as const, format: { type: 'json_schema' as const, schema: task.schema as Record<string, unknown> } },
    // A declined request re-runs on the model Anthropic picks for that kind of refusal. Haiku has no fallback.
    ...(fallback && { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }),
  }
  try {
    let chars = 0
    const msg = task.onProgress
      ? await client.beta.messages.stream(params, { signal: task.signal }).on('text', d => task.onProgress!((chars += d.length))).finalMessage()
      : await client.beta.messages.create(params, { signal: task.signal })
    if (msg.stop_reason === 'refusal') return { ok: false, error: 'declined' }
    if (msg.stop_reason === 'max_tokens') return { ok: false, error: 'cut' }
    // After a fallback, the answer is the text that follows the last hand-over.
    const answer = msg.content.slice(msg.content.findLastIndex(b => b.type === 'fallback') + 1)
    return { ok: true, result: answer.map(b => (b.type === 'text' ? b.text : '')).join('') }
  } catch (e) {
    // The fallback is a beta; if a request with it is refused as malformed, run once without it.
    if (fallback && e instanceof Anthropic.BadRequestError) return claude(model, key, messages, task, false)
    if (e instanceof Anthropic.APIConnectionError) return { ok: false, error: 'network' }
    if (e instanceof Anthropic.APIError) return failure(e.status ?? 0, e.type === 'billing_error', e.message)
    throw e
  }
}

async function openai(model: string, key: string, messages: Messages, { schema, name, onProgress, signal }: Task): Promise<KeyOutcome> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    signal,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages,
      reasoning_effort: 'medium',
      max_completion_tokens: MAX_OUT,
      response_format: { type: 'json_schema', json_schema: { name, schema, strict: true } },
      ...(onProgress && { stream: true }),
    }),
  })
  let c
  if (!res.ok || !onProgress) {
    const body = await res.json().catch(() => null)
    const err = body?.error
    if (!res.ok) return failure(res.status, err?.code === 'credit_balance_exhausted' || err?.type === 'insufficient_quota', err?.message)
    c = body?.choices?.[0]
  } else {
    // Streamed: the same choice, assembled from its deltas.
    c = { message: { content: '', refusal: '' }, finish_reason: '' }
    for await (const e of events(res)) {
      const d = e?.choices?.[0]
      c.message.content += d?.delta?.content ?? ''
      c.message.refusal += d?.delta?.refusal ?? ''
      c.finish_reason = d?.finish_reason ?? c.finish_reason
      onProgress(c.message.content.length)
    }
  }
  if (c?.message?.refusal || c?.finish_reason === 'content_filter') return { ok: false, error: 'declined' }
  if (c?.finish_reason === 'length') return { ok: false, error: 'cut' }
  return { ok: true, result: c?.message?.content ?? '' }
}

async function gemini(model: string, key: string, [system, user]: Messages, { schema, onProgress, signal, thinking }: Task): Promise<KeyOutcome> {
  const level = thinking ?? PROVIDERS.google.models.find(m => m.id === model)?.thinking
  // The key goes in a header, never in the URL (E32).
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:${onProgress ? 'streamGenerateContent?alt=sse' : 'generateContent'}`, {
    method: 'POST',
    signal,
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system.content }] },
      contents: [{ role: 'user', parts: [{ text: user.content }] }],
      generationConfig: { responseMimeType: 'application/json', responseJsonSchema: schema, maxOutputTokens: MAX_OUT, ...(level && { thinkingConfig: { thinkingLevel: level } }) },
    }),
  })
  let body
  if (!res.ok || !onProgress) {
    body = await res.json().catch(() => null)
    const err = body?.error
    // Google answers a bad key with 400 INVALID_ARGUMENT, not 401.
    if (!res.ok) return failure(res.status === 400 && /api key/i.test(err?.message ?? '') ? 401 : res.status, false, err?.message)
  } else {
    // Streamed: one candidate, assembled from the parts of each chunk.
    const c = { content: { parts: [] as { text?: string; thought?: boolean }[] }, finishReason: undefined }
    body = { promptFeedback: undefined, candidates: [c] }
    let chars = 0
    for await (const e of events(res)) {
      if (e?.promptFeedback?.blockReason) body.promptFeedback = e.promptFeedback
      const d = e?.candidates?.[0]
      for (const p of d?.content?.parts ?? []) {
        c.content.parts.push(p)
        if (!p.thought) chars += p.text?.length ?? 0
      }
      c.finishReason = d?.finishReason ?? c.finishReason
      onProgress(chars)
    }
  }
  const c = body?.candidates?.[0]
  if (body?.promptFeedback?.blockReason || (c?.finishReason && !['STOP', 'MAX_TOKENS'].includes(c.finishReason))) {
    return { ok: false, error: 'declined' }
  }
  if (c?.finishReason === 'MAX_TOKENS') return { ok: false, error: 'cut' }
  const parts: { text?: string; thought?: boolean }[] = c?.content?.parts ?? []
  return { ok: true, result: parts.filter(p => !p.thought).map(p => p.text ?? '').join('') }
}
