import { describe, it, expect, vi, afterEach } from 'vitest'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import worker, { utcDay } from '../worker/index.ts'
import type { D1Statement, Env } from '../worker/types.ts'

const ORIGIN = 'https://app.example'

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
    DB: { prepare: sql => statement(sql) }, APP_ORIGIN: ORIGIN, GITHUB_CLIENT_ID: 'client-id', GITHUB_CLIENT_SECRET: 'client-secret',
    SESSION_SECRET: 'test-session-secret', QUOTA_TOKENS: '12000', ...over,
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

async function signIn(env: Env) {
  const start = await call(env, '/auth/github')
  const state = new URL(start.headers.get('Location')!).searchParams.get('state')
  const back = await call(env, `/auth/github/callback?code=the-code&state=${state}`, { headers: { Cookie: pair(cookieOf(start, '__Host-sq_oauth')) } })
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
    expect(await (await call(env, '/api/me')).json()).toEqual({ signedIn: false, signInEnabled: true })
    expect(await (await call(env, '/api/me', {}, 'https://preview.example')).json()).toEqual({ signedIn: false, signInEnabled: false })
    expect((await call(env, '/auth/github', {}, 'https://preview.example')).headers.get('Location')).toBe('https://preview.example/?signin=unavailable')
    const { env: bare } = setup({ GITHUB_CLIENT_ID: '' })
    expect(await (await call(bare, '/api/me')).json()).toEqual({ signedIn: false, signInEnabled: false })
  })

  it('answers unknown API paths with a JSON 404', async () => {
    const { env } = setup()
    const res = await call(env, '/api/nope')
    expect(res.status).toBe(404)
    expect(res.headers.get('Cache-Control')).toBe('no-store')
  })
})
