import { describe, it, expect, vi, afterEach } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PROVIDERS, RUN_LIMIT_MS, cost, detect, keyOf, runWithKey } from '../src/providers.ts'
import { SCHEMA, brief, prompt, tagOf } from '../src/prompt.ts'
import { PASTE_MAX, pastePrompt } from '../src/OwnAi.tsx'
import { readReply } from '../src/check.ts'
import { parseQuestFile, type Quest } from '../src/quest.ts'

const MESSAGES = prompt('Accountant at a trading firm. GST returns and Tally.', [])
const ANSWER = '{"who": "You know GST.", "picks": [{"n": 1, "fit": "strong", "why": []}]}'

// Answers the way the provider's API would, and records what was sent.
function serve(...replies: [number, unknown][]) {
  const fetch = vi.fn(async (_url: string | URL | Request, _init?: RequestInit) => {
    const [status, body] = replies.length > 1 ? replies.shift()! : replies[0]
    return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  })
  vi.stubGlobal('fetch', fetch)
  return fetch
}
type Served = ReturnType<typeof serve>
const sentBody = (f: Served, i = 0) => JSON.parse(String(f.mock.calls[i][1]?.body))
const sentHeaders = (f: Served, i = 0) => new Headers(f.mock.calls[i][1]?.headers)

afterEach(() => vi.unstubAllGlobals())

describe('own keys: the provider and the price (E33, E36)', () => {
  it('reads the provider from the key prefix, and rejects anything else', () => {
    expect(detect(`sk-ant-api03-${'a'.repeat(20)}`)).toBe('anthropic')
    expect(detect(`sk-proj-${'a'.repeat(20)}`)).toBe('openai')
    expect(detect(`sk-${'a'.repeat(20)}`)).toBe('openai')
    expect(detect(`AIza${'a'.repeat(30)}`)).toBe('google')
    expect(detect(`AQ.Ab8-x_${'a'.repeat(40)}`)).toBe('google') // AI Studio's auth keys, since May 2026
    expect(detect('sk-ant-short')).toBeNull()
    expect(detect('this is not a key, just some words')).toBeNull()
    expect(detect(`sk-proj-ключ${'a'.repeat(20)}`)).toBeNull()
  })

  it('finds the key in a pasted line that carries a label or quotes', () => {
    const gemini = `AQ.Ab8-x_${'a'.repeat(40)}`
    expect(keyOf(`GEMINI_API_KEY=${gemini}`)).toBe(gemini)
    expect(keyOf(`my key = ${gemini}\n`)).toBe(gemini)
    expect(keyOf(`"sk-ant-api03-${'b'.repeat(30)}"`)).toBe(`sk-ant-api03-${'b'.repeat(30)}`)
    expect(keyOf('  not a key  ')).toBe('not a key')
  })

  it('prices a run from the prompt size plus 3,000 output tokens', () => {
    expect(cost(PROVIDERS.anthropic.models[0], 12000)).toBeCloseTo((4000 * 4 + 3000 * 20) / 1e6)
  })
})

describe('own key: OpenAI (E34)', () => {
  it('asks for strict JSON in the shared schema and reads the answer', async () => {
    const f = serve([200, { choices: [{ message: { content: ANSWER, refusal: null }, finish_reason: 'stop' }] }])
    expect(await runWithKey('openai', 'gpt-6-luna', 'sk-test', MESSAGES)).toEqual({ ok: true, result: ANSWER })
    expect(f.mock.calls[0][0]).toBe('https://api.openai.com/v1/chat/completions')
    expect(sentHeaders(f).get('Authorization')).toBe('Bearer sk-test')
    expect(sentBody(f)).toMatchObject({
      model: 'gpt-6-luna', messages: MESSAGES, max_completion_tokens: 16000,
      response_format: { type: 'json_schema', json_schema: { schema: SCHEMA, strict: true } },
    })
  })

  it('names each failure plainly', async () => {
    const cases: [number, unknown, string][] = [
      [401, { error: { message: 'Incorrect API key provided', type: 'invalid_request_error' } }, 'key'],
      [429, { error: { message: 'No credit left', type: 'insufficient_quota', code: 'credit_balance_exhausted' } }, 'credit'],
      [429, { error: { message: 'Rate limit reached', code: 'rate_limit_exceeded' } }, 'rate'],
      [404, { error: { message: 'The model does not exist' } }, 'model'],
      [503, { error: { message: 'Overloaded' } }, 'busy'],
      [200, { choices: [{ message: { content: null, refusal: 'I will not help with that.' }, finish_reason: 'stop' }] }, 'declined'],
      [200, { choices: [{ message: { content: '{"who": "Yo' }, finish_reason: 'length' }] }, 'cut'],
    ]
    for (const [status, body, error] of cases) {
      serve([status, body])
      expect(await runWithKey('openai', 'gpt-6-luna', 'sk-test', MESSAGES)).toMatchObject({ ok: false, error })
    }
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('Failed to fetch') }))
    expect(await runWithKey('openai', 'gpt-6-luna', 'sk-test', MESSAGES)).toEqual({ ok: false, error: 'network' })
  })
})

describe('own key: Gemini (E34)', () => {
  it('sends the key in a header, never the URL, and skips thought parts', async () => {
    const f = serve([200, { candidates: [{ content: { parts: [{ text: 'Thinking…', thought: true }, { text: ANSWER }] }, finishReason: 'STOP' }] }])
    expect(await runWithKey('google', 'gemini-3.8-flash', 'AIza-test', MESSAGES)).toEqual({ ok: true, result: ANSWER })
    expect(f.mock.calls[0][0]).toBe('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent')
    expect(sentHeaders(f).get('x-goog-api-key')).toBe('AIza-test')
    expect(sentBody(f)).toMatchObject({
      systemInstruction: { parts: [{ text: MESSAGES[0].content }] },
      contents: [{ role: 'user', parts: [{ text: MESSAGES[1].content }] }],
      generationConfig: { responseMimeType: 'application/json', responseJsonSchema: SCHEMA, thinkingConfig: { thinkingLevel: 'low' } },
    })
  })

  it("asks 3.8 Flash for low thinking and leaves Flash-Lite at Google's default", async () => {
    const f = serve([200, { candidates: [{ content: { parts: [{ text: ANSWER }] }, finishReason: 'STOP' }] }])
    await runWithKey('google', 'gemini-3.5-flash-lite', 'AIza-test', MESSAGES)
    expect(sentBody(f).generationConfig).not.toHaveProperty('thinkingConfig')
  })

  it('names each failure plainly', async () => {
    const cases: [number, unknown, string][] = [
      [400, { error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT' } }, 'key'],
      [400, { error: { code: 400, message: 'Invalid JSON payload received.', status: 'INVALID_ARGUMENT' } }, 'other'],
      [429, { error: { code: 429, message: 'Resource has been exhausted.', status: 'RESOURCE_EXHAUSTED' } }, 'rate'],
      [200, { promptFeedback: { blockReason: 'SAFETY' } }, 'declined'],
      [200, { candidates: [{ content: { parts: [] }, finishReason: 'RECITATION' }] }, 'declined'],
      [200, { candidates: [{ content: { parts: [{ text: '{"who"' }] }, finishReason: 'MAX_TOKENS' }] }, 'cut'],
    ]
    for (const [status, body, error] of cases) {
      serve([status, body])
      expect(await runWithKey('google', 'gemini-3.8-flash', 'AIza-test', MESSAGES)).toMatchObject({ ok: false, error })
    }
  })
})

describe('own key: Claude through the SDK (E34)', () => {
  const message = (content: unknown[], stop_reason = 'end_turn') =>
    ({ id: 'msg_test', type: 'message', role: 'assistant', model: 'claude-opus-5-5', content, stop_reason, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } })

  it('asks for JSON at medium effort with the refusal fallback, and keeps only the text after a hand-over', async () => {
    const f = serve([200, message([
      { type: 'text', text: '{"who": "half an answer' },
      { type: 'fallback', from: { model: 'claude-opus-5-5' }, to: { model: 'claude-opus-4-8' }, trigger: { type: 'refusal' } },
      { type: 'text', text: ANSWER },
    ])])
    expect(await runWithKey('anthropic', 'claude-opus-5-5', 'sk-ant-test', MESSAGES)).toEqual({ ok: true, result: ANSWER })
    expect(String(f.mock.calls[0][0])).toContain('https://api.anthropic.com/v1/messages')
    // SDK 1.x sends an API key as a bearer token; this is the member's key, not a credential from the environment.
    expect(sentHeaders(f).get('authorization')).toBe('Bearer sk-ant-test')
    expect(sentHeaders(f).get('anthropic-dangerous-direct-browser-access')).toBe('true')
    expect(sentHeaders(f).get('anthropic-beta')).toBe('server-side-fallback-2026-07-01')
    expect(sentBody(f)).toMatchObject({
      model: 'claude-opus-5-5', system: MESSAGES[0].content, messages: [{ role: 'user', content: MESSAGES[1].content }], fallbacks: 'default',
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } },
    })
  })

  it('sends Haiku without the fallback, which it lacks', async () => {
    const f = serve([200, message([{ type: 'text', text: ANSWER }])])
    expect(await runWithKey('anthropic', 'claude-haiku-5-5', 'sk-ant-test', MESSAGES)).toEqual({ ok: true, result: ANSWER })
    expect(sentHeaders(f).get('anthropic-beta')).toBeNull()
    expect(sentBody(f).fallbacks).toBeUndefined()
  })

  it('names refusals, cut-offs, bad keys and empty credit, and retries once without the beta if a request with it is refused', async () => {
    const opus = () => runWithKey('anthropic', 'claude-opus-5-5', 'sk-ant-test', MESSAGES)
    serve([200, message([], 'refusal')])
    expect(await opus()).toEqual({ ok: false, error: 'declined' })
    serve([200, message([{ type: 'text', text: '{"who"' }], 'max_tokens')])
    expect(await opus()).toEqual({ ok: false, error: 'cut' })
    serve([401, { type: 'error', error: { type: 'authentication_error', message: 'invalid x-api-key' } }])
    expect(await opus()).toMatchObject({ ok: false, error: 'key' })
    serve([402, { type: 'error', error: { type: 'billing_error', message: 'Your credit balance is too low.' } }])
    expect(await opus()).toMatchObject({ ok: false, error: 'credit' })

    const f = serve(
      [400, { type: 'error', error: { type: 'invalid_request_error', message: 'Unexpected value(s) for the `anthropic-beta` header.' } }],
      [200, message([{ type: 'text', text: ANSWER }])],
    )
    expect(await opus()).toEqual({ ok: true, result: ANSWER })
    expect(sentHeaders(f, 1).get('anthropic-beta')).toBeNull()
    expect(sentBody(f, 1).fallbacks).toBeUndefined()
  })
})

describe('own key: stopping a run', () => {
  // A provider that never answers, until the request is aborted.
  const hang = () => vi.stubGlobal('fetch', vi.fn((_url: unknown, init?: RequestInit) => new Promise<Response>((_, reject) =>
    init?.signal?.addEventListener('abort', () => reject(new DOMException('The operation was aborted.', 'AbortError'))))))
  const task = (signal?: AbortSignal) => ({ schema: SCHEMA, name: 'side_quests', signal })
  afterEach(() => vi.useRealTimers())

  it("says a member's stop was theirs, through fetch and through the SDK", async () => {
    for (const [provider, model, key] of [['openai', 'gpt-6-luna', 'sk-test'], ['anthropic', 'claude-opus-5-5', 'sk-ant-test']] as const) {
      hang()
      const ctl = new AbortController()
      const run = runWithKey(provider, model, key, MESSAGES, task(ctl.signal))
      await vi.waitFor(() => expect(fetch).toHaveBeenCalled())
      ctl.abort()
      expect(await run).toEqual({ ok: false, error: 'stopped' })
    }
  })

  it(`gives up after ${RUN_LIMIT_MS / 60_000} minutes`, async () => {
    vi.useFakeTimers()
    hang()
    const run = runWithKey('google', 'gemini-3.8-flash', 'AIza-test', MESSAGES, task())
    await vi.advanceTimersByTimeAsync(RUN_LIMIT_MS - 1)
    expect(vi.mocked(fetch).mock.calls[0][1]?.signal?.aborted).toBe(false)
    await vi.advanceTimersByTimeAsync(1)
    expect(await run).toEqual({ ok: false, error: 'slow' })
  })
})

describe('copy-prompt (E39)', () => {
  const full = parseQuestFile(readFileSync(join(import.meta.dirname, '..', 'quests', '_template.md'), 'utf8')).data as Quest
  const twenty = Array.from({ length: 20 }, (_, i) => ({ ...brief(full), id: `quest-${i}` }))
  const ids = twenty.map(q => q.id)

  it('stays under 15,000 characters, keeping the top and the end of a long profile', () => {
    const text = pastePrompt(`HEAD${'a'.repeat(7990)}TAIL`, twenty)
    expect(text.length).toBeLessThanOrEqual(PASTE_MAX)
    expect(text).toContain('HEAD')
    expect(text).toContain('TAIL')
    expect(text).toContain(`"tag": "${tagOf(ids)}"`)
    expect(pastePrompt('Accountant.', twenty)).toContain('"""\nAccountant.\n"""')
  })

  it('reads an answer for this shortlist, and catches one for an earlier prompt', () => {
    const reply = (tag: string) => `{"tag": "${tag}", "who": "", "picks": [{"n": 2, "fit": "good", "why": []}]}`
    expect(readReply(reply(tagOf(ids)), ids, 'Accountant.')).toMatchObject({ picks: [{ id: 'quest-1' }] })
    expect(readReply(reply(tagOf(ids).toLowerCase()), ids, 'Accountant.')).toMatchObject({ picks: [{ id: 'quest-1' }] })
    expect(readReply(reply(tagOf([...ids].reverse())), ids, 'Accountant.')).toBe('stale')
    expect(readReply('Sorry, I cannot help with that.', ids, 'Accountant.')).toBeNull()
  })
})
