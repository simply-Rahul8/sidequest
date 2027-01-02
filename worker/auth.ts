// Google and GitHub sign-in (E24-E26). The state and a PKCE verifier ride in a 10-minute cookie; the session cookie holds
// only a scrambled member id and an expiry, signed with SESSION_SECRET. The provider's token is used once to read the
// account's id, never stored.
import type { Env } from './types.ts'

const SESSION = '__Host-sq_session'
const OAUTH = '__Host-sq_oauth'
const SESSION_SECONDS = 30 * 86400
const enc = new TextEncoder()

const b64url = (bytes: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
const random = () => b64url(crypto.getRandomValues(new Uint8Array(32)))
async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)))
}
// Compares every character instead of stopping at the first difference.
function same(a: string, b: string): boolean {
  let diff = a.length ^ b.length
  for (let i = 0; i < a.length && i < b.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

const cookie = (name: string, value: string, maxAge: number) => `${name}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`
function read(req: Request, name: string): string {
  for (const part of (req.headers.get('Cookie') ?? '').split(';')) {
    const [k, v = ''] = part.trim().split('=')
    if (k === name) return v
  }
  return ''
}
function redirect(req: Request, to: string, ...cookies: string[]): Response {
  const headers = new Headers({ Location: new URL(to, req.url).toString() })
  for (const c of cookies) headers.append('Set-Cookie', c)
  return new Response(null, { status: 302, headers })
}

export type SignInWith = 'google' | 'github'
type Exchange = (code: string, verifier: string, redirectUri: string, env: Env) => Promise<string | null>
const PROVIDERS: Record<SignInWith, { authorize: string; params: Record<string, string>; clientId: (env: Env) => string; id: Exchange }> = {
  // Scope openid alone: Google's answer carries only its stable account id, no email, name or photo.
  google: { authorize: 'https://accounts.google.com/o/oauth2/v2/auth', params: { response_type: 'code', scope: 'openid' }, clientId: env => env.GOOGLE_CLIENT_ID, id: googleId },
  // No scope: the token can read public profile data only, and we read just the numeric id.
  github: { authorize: 'https://github.com/login/oauth/authorize', params: {}, clientId: env => env.GITHUB_CLIENT_ID, id: githubId },
}
export const SIGN_IN = Object.keys(PROVIDERS) as SignInWith[]
export const isSignIn = (p = ''): p is SignInWith => Object.hasOwn(PROVIDERS, p)
export const configured = (env: Env, p: SignInWith) => !!PROVIDERS[p].clientId(env)
const callbackUrl = (req: Request, p: SignInWith) => new URL(`/auth/${p}/callback`, req.url).toString()

export async function signIn(req: Request, env: Env, p: SignInWith): Promise<Response> {
  const state = random()
  const verifier = random()
  const url = new URL(PROVIDERS[p].authorize)
  url.search = new URLSearchParams({
    client_id: PROVIDERS[p].clientId(env),
    redirect_uri: callbackUrl(req, p),
    state,
    code_challenge: b64url(await crypto.subtle.digest('SHA-256', enc.encode(verifier))),
    code_challenge_method: 'S256',
    ...PROVIDERS[p].params,
  }).toString()
  return redirect(req, url.toString(), cookie(OAUTH, `${state}.${verifier}`, 600))
}

export async function callback(req: Request, env: Env, p: SignInWith): Promise<Response> {
  const url = new URL(req.url)
  const [state, verifier] = read(req, OAUTH).split('.')
  const done = (to: string, ...cookies: string[]) => redirect(req, to, cookie(OAUTH, '', 0), ...cookies)
  if (url.searchParams.get('error') === 'access_denied') return done('/?signin=cancelled')
  const code = url.searchParams.get('code')
  if (!code || !state || !verifier || !same(state, url.searchParams.get('state') ?? '')) return done('/?signin=expired')
  const id = await PROVIDERS[p].id(code, verifier, callbackUrl(req, p), env).catch(() => null)
  if (!id) return done('/?signin=failed')
  const value = `${await hmac(env.SESSION_SECRET, `member:${p}:${id}`)}.${Math.floor(Date.now() / 1000) + SESSION_SECONDS}`
  return done('/', cookie(SESSION, `${value}.${await hmac(env.SESSION_SECRET, `session:${value}`)}`, SESSION_SECONDS))
}

async function githubId(code: string, verifier: string, redirectUri: string, env: Env): Promise<string | null> {
  const token = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new URLSearchParams({
      client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code, redirect_uri: redirectUri, code_verifier: verifier,
    }),
  }).then(r => r.json() as Promise<{ access_token?: string }>)
  if (!token.access_token) return null
  const user = await fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${token.access_token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'SideQuest' },
  })
  const { id } = user.ok ? ((await user.json()) as { id?: unknown }) : {}
  return typeof id === 'number' ? String(id) : null
}

async function googleId(code: string, verifier: string, redirectUri: string, env: Env): Promise<string | null> {
  const token = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, code, redirect_uri: redirectUri, code_verifier: verifier,
      grant_type: 'authorization_code',
    }),
  }).then(r => r.json() as Promise<{ id_token?: string }>)
  // The ID token comes straight from Google's token endpoint over TLS, so its signature needs no check (OpenID Connect
  // Core 3.1.3.7); its issuer, audience and expiry still do.
  const part = token.id_token?.split('.')[1]
  if (!part) return null
  const c = JSON.parse(atob(part.replaceAll('-', '+').replaceAll('_', '/'))) as { iss?: string; aud?: string; exp?: number; sub?: unknown }
  const valid = ['https://accounts.google.com', 'accounts.google.com'].includes(c.iss ?? '') && c.aud === env.GOOGLE_CLIENT_ID
    && Number(c.exp) * 1000 > Date.now() && typeof c.sub === 'string'
  return valid ? (c.sub as string) : null
}

// The signed-in member's scrambled id; null for no cookie, a bad signature or an expired session.
export async function member(req: Request, env: Env): Promise<string | null> {
  const [id, expires, sig] = read(req, SESSION).split('.')
  if (!id || !sig || !(Number(expires) * 1000 > Date.now())) return null
  return same(sig, await hmac(env.SESSION_SECRET, `session:${id}.${expires}`)) ? id : null
}

export const signOut = () => new Response(null, { status: 204, headers: { 'Set-Cookie': cookie(SESSION, '', 0) } })
export const unavailable = (req: Request) => redirect(req, '/?signin=unavailable')
