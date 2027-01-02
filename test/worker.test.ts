import { describe, it, expect, vi, afterEach } from 'vitest'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import worker from '../worker/index.ts'
import { MESSAGE_OUT, OUT_MAX } from '../worker/ai.ts'
import { brief, prompt } from '../src/prompt.ts'
import { MESSAGE_SCHEMA, messageBrief, messagePrompt } from '../src/message.ts'
import { utcDay } from '../worker/util.ts'
import type { D1Statement, Env } from '../worker/types.ts'
import { parseQuestFile, type Quest } from '../src/quest.ts'

const ORIGIN = 'https://app.example'
const QUESTS = [
  { id: 'gst-desk', title: 'GST desk for CA firms', one_liner: 'You run monthly GST matching.', level: 2, fit: { roles: ['accountant'], industries: ['accounting'] } },
  { id: 'reels-studio', title: 'Reels studio for brokers', one_liner: 'You edit listing reels.', level: 1, fit: { roles: ['video editor'], industries: ['real estate'] } },
  { id: 'clinic-desk', title: 'WhatsApp desk for clinics', one_liner: 'You run a clinic assistant.', level: 2, fit: { roles: ['clinic manager'], industries: ['healthcare'] } },
] as unknown as Quest[]
const MESSAGES = [
  { id: 'gst-desk', title: 'GST desk for CA firms', buyer: 'CA firms', problem: 'Matching takes days.', opening_line: 'Can I match your GST for a month, free?' },
  { id: 'clinic-desk', title: 'WhatsApp desk for clinics', buyer: 'Clinic doctors', problem: 'Patients cannot get through.', opening_line: 'Doctor, can I answer your patients on WhatsApp?' },
]
const answer = (neurons = 40) => ({
  response: JSON.stringify({ who: 'You know GST work.', picks: [{ n: 1, fit: 'strong', why: [{ point: 'GST work', quote: 'GST returns' }] }] }),
  usage: { prompt_tokens: 900, completion_tokens: 300, total_tokens: 1200, neurons },
})

// D1's prepare/bind/first/run over Node's built-in SQLite, with the real migration applied.
function setup(over: Partial<Env> = {}) {
  const db = new DatabaseSync(':memory:')
  db.exec(readFileSync(join(import.meta.dirname, '..', 'migrations', '0001_init.sql'), 'utf8'))
  const statement = (sql: string, args: unknown[] = []): D1Statement => ({
    bind: (...values) => statement(sql, values),
    first: async <T,>() => (db.prepare(sql).get(...(args as never[])) as T) ?? null,
    run: async () => db.prepare(sql).run(...(args as never[])),
  })
  const env: Env = {
    DB: { prepare: sql => statement(sql) },
    AI: { run: vi.fn(async () => answer()) },
    ASSETS: { fetch: async (u: string) => {
      const file = new URL(u).pathname
      return file === '/catalog-ai.json' ? Response.json(QUESTS) : file === '/catalog-msg.json' ? Response.json(MESSAGES) : new Response('', { status: 404 })
    } },
    APP_ORIGIN: ORIGIN, GITHUB_CLIENT_ID: 'client-id', GITHUB_CLIENT_SECRET: 'client-secret', GOOGLE_CLIENT_ID: '', GOOGLE_CLIENT_SECRET: '',
    SESSION_SECRET: 'test-session-secret',
    QUOTA_TOKENS: '12000', POOL_NEURONS: '9000', AI_MODELS: 'model-a, model-b', ...over,
  }
  return { db, env }
}

const call = (env: Env, path: string, init: RequestInit = {}, origin = ORIGIN) => worker.fetch(new Request(origin + path, init), env)
const cookieOf = (res: Response, name: string) => res.headers.getSetCookie().find(c => c.startsWith(`${name}=`)) ?? ''
const pair = (setCookie: string) => setCookie.split(';')[0]

// GitHub's token endpoint and user API, answering as they document.
function github(token: object = { access_token: 'gho_test', token_type: 'bearer' }, user: object = { id: 4242, login: 'someone' }) {
  const fetch = vi.fn(async (url: string | URL | Request, _init?: RequestInit) => Response.json(String(url).includes('access_token') ? token : user))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

// Google's token endpoint, answering with an ID token as it documents; only its claims are read, so the signature is a stub.
const GOOGLE = { GOOGLE_CLIENT_ID: 'google-id', GOOGLE_CLIENT_SECRET: 'google-secret' }
function google(claims: object = {}, answer?: object) {
  const payload = { iss: 'https://accounts.google.com', aud: 'google-id', sub: '109876543210', exp: Math.floor(Date.now() / 1000) + 3600, ...claims }
  const idToken = ['e30', Buffer.from(JSON.stringify(payload)).toString('base64url'), 'sig'].join('.')
  const fetch = vi.fn(async (_url: string | URL | Request, _init?: RequestInit) => Response.json(answer ?? { access_token: 'ya29.test', id_token: idToken }))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

async function signIn(env: Env, p = 'github') {
  const start = await call(env, `/auth/${p}`)
  const state = new URL(start.headers.get('Location')!).searchParams.get('state')
  const back = await call(env, `/auth/${p}/callback?code=the-code&state=${state}`, { headers: { Cookie: pair(cookieOf(start, '__Host-sq_oauth')) } })
  return { start, back, session: pair(cookieOf(back, '__Host-sq_session')) }
}

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

describe('GitHub sign-in (E24-E26)', () => {
  it('sends members to GitHub with a state and a PKCE challenge, kept for 10 minutes', async () => {
    const { env } = setup()
    const res = await call(env, '/auth/github')
    const to = new URL(res.headers.get('Location')!)
    expect(res.status).toBe(302)
    expect(to.origin + to.pathname).toBe('https://github.com/login/oauth/authorize')
    expect(to.searchParams.get('client_id')).toBe('client-id')
    expect(to.searchParams.get('redirect_uri')).toBe(`${ORIGIN}/auth/github/callback`)
    expect(to.searchParams.get('code_challenge_method')).toBe('S256')
    expect(to.searchParams.has('scope')).toBe(false)

    const oauth = cookieOf(res, '__Host-sq_oauth')
    expect(oauth).toContain('Max-Age=600; HttpOnly; Secure; SameSite=Lax')
    const [state, verifier] = pair(oauth).split('=')[1].split('.')
    expect(to.searchParams.get('state')).toBe(state)
    const digest = Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))).toString('base64url')
    expect(to.searchParams.get('code_challenge')).toBe(digest)
  })

  it('signs in on the callback, keeps only a scrambled id, and reports the free allowance', async () => {
    const { db, env } = setup()
    const fetch = github()
    const { back, session } = await signIn(env)
    expect(back.headers.get('Location')).toBe(`${ORIGIN}/`)
    expect(cookieOf(back, '__Host-sq_session')).toContain('HttpOnly; Secure; SameSite=Lax')
    expect(session).not.toContain('4242')

    const body = fetch.mock.calls[0][1]!.body as URLSearchParams
    expect(Object.fromEntries(body)).toMatchObject({ client_secret: 'client-secret', code: 'the-code', redirect_uri: `${ORIGIN}/auth/github/callback` })
    expect(body.get('code_verifier')).toBeTruthy()
    expect(new Headers(fetch.mock.calls[1][1]!.headers).get('User-Agent')).toBe('SideQuest')

    const me = async () => (await call(env, '/api/me', { headers: { Cookie: session } })).json()
    expect(await me()).toMatchObject({ signedIn: true, quota: 12000, tokensLeft: 12000 })
    const memberId = session.split('=')[1].split('.')[0]
    db.prepare('INSERT INTO usage (member, day, tokens) VALUES (?, ?, 2500)').run(memberId, utcDay())
    expect(await me()).toMatchObject({ tokensLeft: 9500 })
  })

  it('gives the same member id on every sign-in, and a different one to another account', async () => {
    const { env } = setup()
    github()
    const first = (await signIn(env)).session.split('.')[0]
    expect((await signIn(env)).session.split('.')[0]).toBe(first)
    github(undefined, { id: 7 })
    expect((await signIn(env)).session.split('.')[0]).not.toBe(first)
  })

  it('refuses a callback with the wrong state, a cancelled consent, or a code GitHub rejects', async () => {
    const { env } = setup()
    github({ error: 'bad_verification_code', error_description: 'The code passed is incorrect or expired.' })
    const start = await call(env, '/auth/github')
    const Cookie = pair(cookieOf(start, '__Host-sq_oauth'))
    const state = new URL(start.headers.get('Location')!).searchParams.get('state')

    const wrong = await call(env, '/auth/github/callback?code=x&state=forged', { headers: { Cookie } })
    expect(wrong.headers.get('Location')).toBe(`${ORIGIN}/?signin=expired`)
    expect(cookieOf(wrong, '__Host-sq_session')).toBe('')
    const noCookie = await call(env, `/auth/github/callback?code=x&state=${state}`)
    expect(noCookie.headers.get('Location')).toBe(`${ORIGIN}/?signin=expired`)
    const cancelled = await call(env, `/auth/github/callback?error=access_denied&state=${state}`, { headers: { Cookie } })
    expect(cancelled.headers.get('Location')).toBe(`${ORIGIN}/?signin=cancelled`)
    const rejected = await call(env, `/auth/github/callback?code=x&state=${state}`, { headers: { Cookie } })
    expect(rejected.headers.get('Location')).toBe(`${ORIGIN}/?signin=failed`)
  })

  it('ignores tampered and expired sessions', async () => {
    const { env } = setup()
    github()
    const { session } = await signIn(env)
    const tampered = session.replace(/=(.)/, (_, c) => `=${c === 'A' ? 'B' : 'A'}`)
    expect(await (await call(env, '/api/me', { headers: { Cookie: tampered } })).json()).toMatchObject({ signedIn: false })
    vi.useFakeTimers({ now: Date.now() + 31 * 86400_000 })
    expect(await (await call(env, '/api/me', { headers: { Cookie: session } })).json()).toMatchObject({ signedIn: false })
  })
})

describe('member API', () => {
  it('refuses state changes from other sites (E26) and deletes the member rows on request (E29)', async () => {
    const { db, env } = setup()
    github()
    const { session } = await signIn(env)
    const memberId = session.split('=')[1].split('.')[0]
    db.prepare('INSERT INTO usage (member, day, tokens) VALUES (?, ?, 100), (?, ?, 50)').run(memberId, '2026-12-26', memberId, utcDay())

    const forged = await call(env, '/api/me/delete', { method: 'POST', headers: { Cookie: session, Origin: 'https://evil.example' } })
    expect(forged.status).toBe(403)
    const deleted = await call(env, '/api/me/delete', { method: 'POST', headers: { Cookie: session, Origin: ORIGIN } })
    expect(deleted.status).toBe(204)
    expect(cookieOf(deleted, '__Host-sq_session')).toContain('Max-Age=0')
    expect(db.prepare('SELECT COUNT(*) AS n FROM usage').get()).toEqual({ n: 0 })
  })

  it('offers sign-in only on the app address and only once GitHub is set up (E25)', async () => {
    const { env } = setup()
    expect(await (await call(env, '/api/me')).json()).toEqual({ signedIn: false, signIn: ['github'], ai: true })
    expect(await (await call(env, '/api/me', {}, 'https://preview.example')).json()).toEqual({ signedIn: false, signIn: [], ai: true })
    expect((await call(env, '/auth/github', {}, 'https://preview.example')).headers.get('Location')).toBe('https://preview.example/?signin=unavailable')
    const { env: bare } = setup({ GITHUB_CLIENT_ID: '' })
    expect(await (await call(bare, '/api/me')).json()).toEqual({ signedIn: false, signIn: [], ai: true })
    expect((await call(bare, '/auth/github')).headers.get('Location')).toBe(`${ORIGIN}/?signin=unavailable`)
  })

  it('deletes the token counts of every finished day each night (PRIVACY.md)', async () => {
    const { db, env } = setup()
    const today = utcDay()
    db.exec(`INSERT INTO usage VALUES ('member-a', '2026-01-01', 900), ('member-a', '${today}', 1200); INSERT INTO pool VALUES ('2026-01-01', 40), ('${today}', 60)`)
    await worker.scheduled({}, env)
    expect(db.prepare('SELECT day FROM usage').all()).toEqual([{ day: today }])
    expect(db.prepare('SELECT day FROM pool').all()).toEqual([{ day: today }])
  })

  it('answers unknown API paths with a JSON 404', async () => {
    const { env } = setup()
    const res = await call(env, '/api/nope')
    expect(res.status).toBe(404)
    expect(res.headers.get('Cache-Control')).toBe('no-store')
  })
})

describe('Google sign-in (E24)', () => {
  it('sends members to Google asking for the account id only, with a state and a PKCE challenge', async () => {
    const { env } = setup(GOOGLE)
    const res = await call(env, '/auth/google')
    const to = new URL(res.headers.get('Location')!)
    expect(to.origin + to.pathname).toBe('https://accounts.google.com/o/oauth2/v2/auth')
    expect(Object.fromEntries(to.searchParams)).toMatchObject({
      client_id: 'google-id', redirect_uri: `${ORIGIN}/auth/google/callback`, response_type: 'code', scope: 'openid', code_challenge_method: 'S256',
    })
    expect(to.searchParams.get('state')).toBe(pair(cookieOf(res, '__Host-sq_oauth')).split('=')[1].split('.')[0])
  })

  it('signs in from the ID token, with a member id apart from any GitHub account', async () => {
    const { env } = setup(GOOGLE)
    const fetch = google()
    const { back, session } = await signIn(env, 'google')
    expect(back.headers.get('Location')).toBe(`${ORIGIN}/`)
    expect(session).not.toContain('109876543210')
    expect(String(fetch.mock.calls[0][0])).toBe('https://oauth2.googleapis.com/token')
    const body = fetch.mock.calls[0][1]!.body as URLSearchParams
    expect(Object.fromEntries(body)).toMatchObject({
      client_id: 'google-id', client_secret: 'google-secret', code: 'the-code', grant_type: 'authorization_code', redirect_uri: `${ORIGIN}/auth/google/callback`,
    })
    expect(body.get('code_verifier')).toBeTruthy()
    expect(await (await call(env, '/api/me', { headers: { Cookie: session } })).json()).toMatchObject({ signedIn: true, signIn: ['google', 'github'] })
    expect((await signIn(env, 'google')).session.split('.')[0]).toBe(session.split('.')[0])
    github(undefined, { id: 109876543210 })
    expect((await signIn(env)).session.split('.')[0]).not.toBe(session.split('.')[0])
  })

  it("refuses an ID token meant for another app, from another issuer, expired, or missing", async () => {
    const { env } = setup(GOOGLE)
    for (const [claims, answer] of [[{ aud: 'another-app' }], [{ iss: 'https://accounts.example' }], [{ exp: 1 }], [{}, { error: 'invalid_grant' }]] as const) {
      google(claims, answer)
      expect((await signIn(env, 'google')).back.headers.get('Location')).toBe(`${ORIGIN}/?signin=failed`)
    }
  })

  it('is offered only once its client id is set, and unknown providers are not found', async () => {
    const { env } = setup()
    expect((await call(env, '/auth/google')).headers.get('Location')).toBe(`${ORIGIN}/?signin=unavailable`)
    expect((await call(env, '/auth/toString')).status).toBe(404)
    const { env: both } = setup(GOOGLE)
    expect(await (await call(both, '/api/me')).json()).toEqual({ signedIn: false, signIn: ['google', 'github'], ai: true })
  })
})

describe('free AI run (E16-E22, E28)', () => {
  const PROFILE = 'Accountant at a trading firm. GST returns and Tally for 40 clients.'
  const run = (env: Env, session: string, body: unknown = { text: PROFILE, candidates: ['gst-desk', 'reels-studio'] }) =>
    call(env, '/api/ai/personalize', { method: 'POST', headers: { Cookie: session, Origin: ORIGIN }, body: JSON.stringify(body) })
  const memberOf = (session: string) => session.split('=')[1].split('.')[0]
  const hold = Math.ceil(prompt(PROFILE, QUESTS.slice(0, 2)).reduce((n, m) => n + m.content.length, 0) / 3) + OUT_MAX

  it('switches off cleanly when no model is set (E22)', async () => {
    const { db, env } = setup({ AI_MODELS: '' })
    expect(await (await call(env, '/api/me')).json()).toEqual({ signedIn: false, signIn: ['github'], ai: false })
    github()
    const { session } = await signIn(env)
    expect(await (await call(env, '/api/me', { headers: { Cookie: session } })).json()).toMatchObject({ signedIn: true, ai: false })
    expect((await run(env, session)).status).toBe(503)
    expect(env.AI.run).not.toHaveBeenCalled()
    expect(db.prepare('SELECT COUNT(*) AS n FROM pool').get()).toEqual({ n: 0 })
  })

  it('describes quests from the slim catalog exactly as from the full one (E30)', () => {
    const full = parseQuestFile(readFileSync(join(import.meta.dirname, '..', 'quests', '_template.md'), 'utf8')).data as Quest
    expect(prompt(PROFILE, [brief(full)])).toEqual(prompt(PROFILE, [full]))
    expect(JSON.stringify(brief(full)).length).toBeLessThan(JSON.stringify(full).length / 4)
  })

  it('reads the catalog and builds the prompt well inside the free plan CPU limit of 10 ms, even at 500 quests (E30)', () => {
    const full = parseQuestFile(readFileSync(join(import.meta.dirname, '..', 'quests', '_template.md'), 'utf8')).data as Quest
    const slim = JSON.stringify(Array.from({ length: 500 }, (_, i) => ({ ...brief(full), id: `quest-${i}` })))
    const runs = Array.from({ length: 5 }, () => {
      const start = performance.now()
      prompt('x'.repeat(8000), (JSON.parse(slim) as Quest[]).slice(0, 20))
      return performance.now() - start
    })
    expect(slim.length).toBeLessThan(400_000)
    expect(Math.min(...runs)).toBeLessThan(5)
  })

  it('needs a signed-in member and a request built from real quests', async () => {
    const { env } = setup()
    expect((await run(env, '')).status).toBe(401)
    github()
    const { session } = await signIn(env)
    expect((await run(env, session, { text: PROFILE, candidates: ['made-up'] })).status).toBe(400)
    expect((await run(env, session, { text: PROFILE, candidates: ['gst-desk', 'gst-desk'] })).status).toBe(400)
    expect((await run(env, session, { text: 'x'.repeat(8001), candidates: ['gst-desk'] })).status).toBe(400)
    expect(env.AI.run).not.toHaveBeenCalled()
  })

  it('sends one fixed prompt, then settles the allowance and the pool to the real usage', async () => {
    const { db, env } = setup()
    github()
    const { session } = await signIn(env)
    const res = await run(env, session)
    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ model: 'model-a', candidates: ['gst-desk', 'reels-studio'], tokensLeft: 12000 - 1200 })

    const [model, input] = vi.mocked(env.AI.run).mock.calls[0] as [string, { messages: { content: string }[]; response_format: { type: string } }]
    expect(model).toBe('model-a')
    expect(input.response_format.type).toBe('json_schema')
    const user = input.messages[1].content
    expect(user).toContain(PROFILE)
    expect(user).toContain('1. GST desk for CA firms')
    expect(user).not.toContain('WhatsApp desk')
    expect(db.prepare('SELECT tokens FROM usage WHERE member = ?').get(memberOf(session))).toEqual({ tokens: 1200 })
    expect(db.prepare('SELECT neurons FROM pool').get()).toEqual({ neurons: 40 })
  })

  it('tries the next model, and charges the member only for an answer (E20, E21, E58)', async () => {
    const { db, env } = setup({ AI_MODELS: '@cf/openai/gpt-oss-20b, model-b' })
    github()
    const { session } = await signIn(env)
    const thinking = { choices: [{ message: { content: null, reasoning: 'We need to pick…' } }], usage: { prompt_tokens: 900, completion_tokens: 1600, neurons: 20.4 } }
    env.AI.run = vi.fn().mockResolvedValueOnce(thinking).mockResolvedValueOnce(answer())
    expect(await (await run(env, session)).json()).toMatchObject({ model: 'model-b', tokensLeft: 12000 - 1200 })
    const calls = vi.mocked(env.AI.run).mock.calls as unknown as [string, Record<string, unknown>][]
    expect(calls[0][1].reasoning_effort).toBe('low')
    expect(calls[1][1]).not.toHaveProperty('reasoning_effort')
    expect(db.prepare('SELECT neurons FROM pool').get()).toEqual({ neurons: 21 + 40 })

    db.exec('DELETE FROM usage; DELETE FROM pool')
    env.AI.run = vi.fn().mockRejectedValueOnce(new Error('timeout')).mockResolvedValueOnce({ response: 'Sure! Here are some ideas', usage: { prompt_tokens: 900, completion_tokens: 50, neurons: 30 } })
    expect((await run(env, session)).status).toBe(502)
    expect(db.prepare('SELECT tokens FROM usage').get()).toEqual({ tokens: 0 })
    expect(db.prepare('SELECT neurons FROM pool').get()).toEqual({ neurons: 30 })
  })

  it('stops at the daily allowance and at the shared pool, without calling the model (E16, E18)', async () => {
    const { db, env } = setup()
    github()
    const { session } = await signIn(env)
    db.prepare('INSERT INTO usage (member, day, tokens) VALUES (?, ?, ?)').run(memberOf(session), utcDay(), 12000 - hold + 1)
    expect(await (await run(env, session)).json()).toEqual({ error: 'allowance', tokensLeft: hold - 1 })

    db.exec('DELETE FROM usage')
    db.prepare('INSERT INTO pool (day, neurons) VALUES (?, 8990)').run(utcDay())
    const res = await run(env, session)
    expect(res.status).toBe(429)
    expect(await res.json()).toEqual({ error: 'pool' })
    expect(db.prepare('SELECT tokens FROM usage').get()).toEqual({ tokens: 0 })
    expect(env.AI.run).not.toHaveBeenCalled()
  })

  it('never lets parallel runs spend past the allowance (E16)', async () => {
    const { db, env } = setup({ QUOTA_TOKENS: String(2 * hold + 10) })
    github()
    const { session } = await signIn(env)
    let release = () => {}
    const gate = new Promise<void>(r => { release = r })
    env.AI.run = vi.fn(async () => { await gate; return answer() })
    let done = 0
    const runs = Array.from({ length: 10 }, () => run(env, session).then(r => { done++; return r.status }))
    await vi.waitFor(() => expect(done).toBe(8))
    release()
    const statuses = await Promise.all(runs)
    expect(statuses.filter(s => s === 200)).toHaveLength(2)
    expect(statuses.filter(s => s === 429)).toHaveLength(8)
    expect(db.prepare('SELECT tokens FROM usage').get()).toEqual({ tokens: 2400 })
  })

  it("marks the pool full when Cloudflare says the account's free Neurons are gone (E18)", async () => {
    const { db, env } = setup()
    github()
    const { session } = await signIn(env)
    env.AI.run = vi.fn().mockRejectedValue(new Error('4006: you have used up your daily free allocation of 10,000 neurons'))
    expect(await (await run(env, session)).json()).toEqual({ error: 'pool' })
    expect(db.prepare('SELECT neurons FROM pool').get()).toEqual({ neurons: 9000 })
    expect(db.prepare('SELECT tokens FROM usage').get()).toEqual({ tokens: 0 })
  })
})

describe('rewrite my first message on the free pool (roadmap step 7)', () => {
  const PROFILE = 'Front office executive at a dental clinic. Handles patient calls and WhatsApp bookings.'
  const ask = (env: Env, session: string, body: unknown = { text: PROFILE, quest: 'clinic-desk' }) =>
    call(env, '/api/ai/message', { method: 'POST', headers: { Cookie: session, Origin: ORIGIN }, body: JSON.stringify(body) })
  const written = (message: unknown = 'Doctor, I run a clinic front desk every day. Can I answer your patients on WhatsApp?') =>
    ({ response: JSON.stringify({ message }), usage: { prompt_tokens: 500, completion_tokens: 100, neurons: 12 } })

  it('needs a signed-in member, a real quest and a profile, and switches off with the free AI', async () => {
    const { env } = setup()
    expect((await ask(env, '')).status).toBe(401)
    github()
    const { session } = await signIn(env)
    expect((await ask(env, session, { text: PROFILE, quest: 'made-up' })).status).toBe(400)
    expect((await ask(env, session, { text: ' ', quest: 'clinic-desk' })).status).toBe(400)
    expect((await ask(env, session, { text: 'x'.repeat(8001), quest: 'clinic-desk' })).status).toBe(400)
    expect(env.AI.run).not.toHaveBeenCalled()
    expect((await ask({ ...env, AI_MODELS: '' }, session)).status).toBe(503)
  })

  it('sends the one fixed message prompt for that quest, then settles the allowance and the pool', async () => {
    const { db, env } = setup()
    env.AI.run = vi.fn(async () => written())
    github()
    const { session } = await signIn(env)
    const res = await ask(env, session)
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ model: 'model-a', result: { message: 'Doctor, I run a clinic front desk every day. Can I answer your patients on WhatsApp?' }, tokensLeft: 12000 - 600 })
    const [, input] = vi.mocked(env.AI.run).mock.calls[0] as unknown as [string, { messages: { content: string }[]; max_tokens: number; response_format: { json_schema: unknown } }]
    expect(input.messages).toEqual(messagePrompt(PROFILE, MESSAGES[1]))
    expect(input.messages[1].content).not.toContain('GST')
    expect(input.max_tokens).toBe(MESSAGE_OUT)
    expect(input.response_format.json_schema).toEqual(MESSAGE_SCHEMA)
    expect(db.prepare('SELECT tokens FROM usage').get()).toEqual({ tokens: 600 })
    expect(db.prepare('SELECT neurons FROM pool').get()).toEqual({ neurons: 12 })
  })

  it('charges nothing for an answer with no message in it', async () => {
    const { db, env } = setup({ AI_MODELS: 'model-a' })
    env.AI.run = vi.fn(async () => written(''))
    github()
    const { session } = await signIn(env)
    expect((await ask(env, session)).status).toBe(502)
    expect(db.prepare('SELECT tokens FROM usage').get()).toEqual({ tokens: 0 })
  })

  it('describes the quest from its slim file exactly as from the full quest, small and fast at 500 quests (E30)', () => {
    const full = parseQuestFile(readFileSync(join(import.meta.dirname, '..', 'quests', '_template.md'), 'utf8')).data as Quest
    expect(messagePrompt(PROFILE, messageBrief(full))).toEqual(messagePrompt(PROFILE, full))
    const slim = JSON.stringify(Array.from({ length: 500 }, (_, i) => ({ ...messageBrief(full), id: `quest-${i}` })))
    const start = performance.now()
    messagePrompt('x'.repeat(8000), new Map((JSON.parse(slim) as Quest[]).map(q => [q.id, q])).get('quest-250')!)
    expect(performance.now() - start).toBeLessThan(5)
    expect(slim.length).toBeLessThan(400_000)
  })
})
