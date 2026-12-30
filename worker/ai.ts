// The free AI runs (E16-E22, E28): two fixed tasks on Workers AI, "personalize" and "rewrite my first message". The
// member's daily tokens and the shared Neuron pool are reserved before the call and settled to what it really used; a run
// with no usable answer costs the member nothing. The browser checks every answer the same way for every AI path.
import { MESSAGE_SCHEMA, messagePrompt, type MessageBrief } from '../src/message.ts'
import { SCHEMA, prompt, type Brief } from '../src/prompt.ts'
import type { Env } from './types.ts'
import { json, utcDay } from './util.ts'

export const TEXT_MAX = 8000
const CANDIDATES_MAX = 20
export const OUT_MAX = 2000 // ten picks with reasons and a line to watch for each, plus gpt-oss's low-effort thinking
export const MESSAGE_OUT = 800 // a short message, plus gpt-oss's low-effort thinking
const MODELS_TRIED = 2
// $ per million input and output tokens in Cloudflare's model catalog (checked 2026-12-27); 1,000 Neurons cost $0.011 (E19).
// Used only for the reservation; settling uses the Neurons Cloudflare reports with each answer.
const RATES: Record<string, [number, number]> = {
  '@cf/openai/gpt-oss-20b': [0.2, 0.3],
  '@cf/meta/llama-4-scout-17b-16e-instruct': [0.27, 0.85],
  '@cf/mistralai/mistral-small-3.1-24b-instruct': [0.351, 0.555],
  '@cf/openai/gpt-oss-120b': [0.35, 0.75],
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast': [0.293, 2.253],
}
const neuronsFor = (model: string, input: number, output: number) => {
  const [i, o] = RATES[model] ?? [1, 3]
  return Math.ceil((input * i + output * o) / 1e6 / 0.000011)
}

// The quests come from the app's own catalogs, so a prompt can only ever describe real quests (E28). Each task reads only
// the slim file it needs, once per isolate.
const catalogs = new Map<string, Promise<Map<string, unknown>>>()
function quests<T>(env: Env, req: Request, file: string): Promise<Map<string, T>> {
  let c = catalogs.get(file)
  if (!c) {
    c = env.ASSETS.fetch(new URL(file, req.url).toString())
      .then(r => r.json() as Promise<{ id: string }[]>)
      .then(list => new Map(list.map(q => [q.id, q])))
      .catch(e => { catalogs.delete(file); throw e })
    catalogs.set(file, c)
  }
  return c as Promise<Map<string, T>>
}

// Tried in order on every run (E21); an empty AI_MODELS switches the free AI off (E22).
// shortcut: no daily health check of the models; add a cron if the first model starts failing often
export const models = (env: Pick<Env, 'AI_MODELS'>) => (env.AI_MODELS ?? '').split(',').map(m => m.trim()).filter(Boolean).slice(0, MODELS_TRIED)

// One call to one model, made the same way by every free run and by the eval's free tier (eval/worker.ts).
export async function callModel(env: Pick<Env, 'AI'>, model: string, messages: { role: string; content: string }[], schema: object, valid: (j: any) => boolean, outMax: number, input: number) {
  const out = (await env.AI.run(model, {
    messages, response_format: { type: 'json_schema', json_schema: schema }, max_tokens: outMax,
    // gpt-oss reasons before answering; at its default effort it spent all 1,200 output tokens thinking (E58).
    ...(model.includes('gpt-oss') && { reasoning_effort: 'low' }),
  })) as any
  const u = out?.usage ?? {}
  return {
    neurons: Math.ceil(u.neurons ?? neuronsFor(model, u.prompt_tokens ?? input, u.completion_tokens ?? outMax)),
    tokens: (u.prompt_tokens ?? input) + (u.completion_tokens ?? 0),
    result: parse(out, valid),
  }
}

// Models put their JSON in different fields; an answer that isn't the task's shape is a failure (E20, E58).
function parse(out: any, valid: (j: any) => boolean): unknown {
  const r = out?.response ?? out?.output_text ?? out?.choices?.[0]?.message?.content
  try {
    const j = typeof r === 'string' ? JSON.parse(r.replace(/^\s*```(?:json)?|```\s*$/g, '')) : r
    return valid(j) ? j : null
  } catch {
    return null
  }
}

export async function personalize(req: Request, env: Env, member: string): Promise<Response> {
  if (!models(env).length) return json({ error: 'off' }, 503)
  const body = (await req.json().catch(() => null)) as { text?: unknown; candidates?: unknown } | null
  const text = typeof body?.text === 'string' ? body.text.trim() : ''
  const ids: unknown[] = Array.isArray(body?.candidates) ? body.candidates : []
  if (!text || text.length > TEXT_MAX || !ids.length || ids.length > CANDIDATES_MAX || new Set(ids).size !== ids.length) {
    return json({ error: 'bad request' }, 400)
  }
  const known = await quests<Brief>(env, req, '/catalog-ai.json')
  const list = ids.map(id => (typeof id === 'string' ? known.get(id) : undefined))
  if (list.some(q => !q)) return json({ error: 'bad request' }, 400)
  const out = await freeRun(env, member, prompt(text, list as Brief[]), SCHEMA, j => Array.isArray(j?.picks), OUT_MAX)
  return out instanceof Response ? out : json({ ...out, candidates: ids })
}

// Rewrite my first message (roadmap step 7): one quest's opening line, rewritten from the member's profile.
export async function rewrite(req: Request, env: Env, member: string): Promise<Response> {
  if (!models(env).length) return json({ error: 'off' }, 503)
  const body = (await req.json().catch(() => null)) as { text?: unknown; quest?: unknown } | null
  const text = typeof body?.text === 'string' ? body.text.trim() : ''
  const q = typeof body?.quest === 'string' ? (await quests<MessageBrief>(env, req, '/catalog-msg.json')).get(body.quest) : undefined
  if (!text || text.length > TEXT_MAX || !q) return json({ error: 'bad request' }, 400)
  const out = await freeRun(env, member, messagePrompt(text, q), MESSAGE_SCHEMA, j => typeof j?.message === 'string' && !!j.message.trim(), MESSAGE_OUT)
  return out instanceof Response ? out : json(out)
}

// One run of a fixed task: reserve the member's tokens and the pool, try the models in order, settle to real usage.
async function freeRun(env: Env, member: string, messages: { role: string; content: string }[], schema: object, valid: (j: any) => boolean, outMax: number) {
  const tried = models(env)
  const input = Math.ceil(messages.reduce((n, m) => n + m.content.length, 0) / 3) // generous: a token is 3-4 characters
  const quota = Number(env.QUOTA_TOKENS)
  const cap = Number(env.POOL_NEURONS)
  const day = utcDay()
  const hold = { tokens: input + outMax, neurons: Math.ceil(Math.max(...tried.map(m => neuronsFor(m, input, outMax))) * 1.1) }

  // E16: each reservation is one conditional statement, so double clicks and parallel tabs can't overspend.
  // shortcut: no IP cap (Indian mobile networks share IPs) and the pool cap keeps abuse at $0 (E27); add one if abuse appears
  const mine = hold.tokens <= quota && await env.DB.prepare(
    `INSERT INTO usage (member, day, tokens) VALUES (?1, ?2, ?3) ON CONFLICT (member, day)
     DO UPDATE SET tokens = usage.tokens + excluded.tokens WHERE usage.tokens + excluded.tokens <= ?4 RETURNING tokens`,
  ).bind(member, day, hold.tokens, quota).first()
  if (!mine) {
    const used = await env.DB.prepare('SELECT tokens FROM usage WHERE member = ? AND day = ?').bind(member, day).first<{ tokens: number }>()
    return json({ error: 'allowance', tokensLeft: Math.max(0, quota - (used?.tokens ?? 0)) }, 429)
  }
  const shared = hold.neurons <= cap && await env.DB.prepare(
    `INSERT INTO pool (day, neurons) VALUES (?1, ?2) ON CONFLICT (day)
     DO UPDATE SET neurons = pool.neurons + excluded.neurons WHERE pool.neurons + excluded.neurons <= ?3 RETURNING neurons`,
  ).bind(day, hold.neurons, cap).first()
  if (!shared) {
    await env.DB.prepare('UPDATE usage SET tokens = MAX(0, tokens - ?3) WHERE member = ?1 AND day = ?2').bind(member, day, hold.tokens).run()
    return json({ error: 'pool' }, 429)
  }

  let neurons = 0
  let answer: { model: string; result: unknown; tokens: number } | null = null
  let poolGone = false
  for (const model of tried) {
    try {
      const r = await callModel(env, model, messages, schema, valid, outMax, input)
      neurons += r.neurons
      if (r.result) { answer = { model, result: r.result, tokens: r.tokens }; break }
    } catch (e) {
      // Cloudflare refuses once the account's free daily Neurons are used up (E18); other errors move to the next model (E21).
      if (/neurons|allocation/i.test(String(e))) { poolGone = true; break }
    }
  }

  // The member pays only for the answer they get; the pool records every call, because each one spent real Neurons.
  const used = answer?.tokens ?? 0
  const row = await env.DB.prepare('UPDATE usage SET tokens = MAX(0, tokens + ?3) WHERE member = ?1 AND day = ?2 RETURNING tokens')
    .bind(member, day, used - hold.tokens).first<{ tokens: number }>()
  if (poolGone) {
    // Mark today's pool full so later runs stop at the reservation instead of calling Cloudflare again.
    await env.DB.prepare('UPDATE pool SET neurons = ?2 WHERE day = ?1').bind(day, cap).run()
    return json({ error: 'pool' }, 429)
  }
  await env.DB.prepare('UPDATE pool SET neurons = MAX(0, neurons + ?2) WHERE day = ?1').bind(day, neurons - hold.neurons).run()
  if (!answer) return json({ error: 'model' }, 502)
  return { model: answer.model, result: answer.result, tokensLeft: Math.max(0, quota - (row?.tokens ?? 0)) }
}
