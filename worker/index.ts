// The Worker answers /auth/* and /api/*; every other path is the built app, served straight from ./dist (plan: Architecture).
import { callback, member, signIn, signOut, unavailable } from './auth.ts'
import type { Env } from './types.ts'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
// E17: the allowance runs on UTC days, the clock Workers AI resets its free Neurons on.
export const utcDay = (now = new Date()) => now.toISOString().slice(0, 10)
const nextReset = (now = new Date()) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)).toISOString()

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url)
    // E26: anything that changes state must come from our own pages.
    if (req.method === 'POST' && req.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403)
    const enabled = !!env.GITHUB_CLIENT_ID && (!env.APP_ORIGIN || env.APP_ORIGIN === url.origin)
    switch (`${req.method} ${url.pathname}`) {
      case 'GET /auth/github': return enabled ? signIn(req, env) : unavailable(req)
      case 'GET /auth/github/callback': return callback(req, env)
      case 'POST /auth/logout': return signOut()
      case 'GET /api/me': return me(req, env, enabled)
      case 'POST /api/me/delete': return deleteMe(req, env)
    }
    return json({ error: 'not found' }, 404)
  },
}

async function me(req: Request, env: Env, signInEnabled: boolean): Promise<Response> {
  const id = await member(req, env)
  if (!id) return json({ signedIn: false, signInEnabled })
  const quota = Number(env.QUOTA_TOKENS)
  const used = await env.DB.prepare('SELECT tokens FROM usage WHERE member = ? AND day = ?').bind(id, utcDay()).first<{ tokens: number }>()
  return json({ signedIn: true, quota, tokensLeft: Math.max(0, quota - (used?.tokens ?? 0)), refillsAt: nextReset() })
}

// E29: "Delete my data" removes every row for the member, then signs them out.
async function deleteMe(req: Request, env: Env): Promise<Response> {
  const id = await member(req, env)
  if (id) await env.DB.prepare('DELETE FROM usage WHERE member = ?').bind(id).run()
  return signOut()
}
