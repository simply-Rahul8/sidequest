// The Worker answers /auth/* and /api/*; every other path is the built app, served straight from ./dist (plan: Architecture).
import { models, personalize, rewrite } from './ai.ts'
import { callback, member, signIn, signOut, unavailable } from './auth.ts'
import type { Env } from './types.ts'
import { json, nextReset, utcDay } from './util.ts'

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
      case 'POST /api/ai/personalize':
      case 'POST /api/ai/message': {
        const id = await member(req, env)
        if (!id) return json({ error: 'signin' }, 401)
        return url.pathname === '/api/ai/message' ? rewrite(req, env, id) : personalize(req, env, id)
      }
    }
    return json({ error: 'not found' }, 404)
  },

  // PRIVACY.md: token counts only matter for the current day, so each night deletes every earlier day.
  async scheduled(_event: unknown, env: Env): Promise<void> {
    const today = utcDay()
    await env.DB.prepare('DELETE FROM usage WHERE day < ?').bind(today).run()
    await env.DB.prepare('DELETE FROM pool WHERE day < ?').bind(today).run()
  },
}

async function me(req: Request, env: Env, signInEnabled: boolean): Promise<Response> {
  const id = await member(req, env)
  const ai = models(env).length > 0
  if (!id) return json({ signedIn: false, signInEnabled, ai })
  const quota = Number(env.QUOTA_TOKENS)
  const used = await env.DB.prepare('SELECT tokens FROM usage WHERE member = ? AND day = ?').bind(id, utcDay()).first<{ tokens: number }>()
  return json({ signedIn: true, ai, quota, tokensLeft: Math.max(0, quota - (used?.tokens ?? 0)), refillsAt: nextReset() })
}

// E29: "Delete my data" removes every row for the member, then signs them out.
async function deleteMe(req: Request, env: Env): Promise<Response> {
  const id = await member(req, env)
  if (id) await env.DB.prepare('DELETE FROM usage WHERE member = ?').bind(id).run()
  return signOut()
}
