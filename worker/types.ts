// What the Worker gets from wrangler.toml, plus secrets from .dev.vars locally and `wrangler secret put` in production.
export interface Env {
  DB: D1Database
  AI: { run(model: string, input: Record<string, unknown>): Promise<unknown> }
  ASSETS: { fetch(input: string): Promise<Response> }
  APP_ORIGIN: string // sign-in shows only on this address, so other URLs never hit a callback mismatch (E25)
  GITHUB_CLIENT_ID: string
  GITHUB_CLIENT_SECRET: string
  GOOGLE_CLIENT_ID: string // empty switches Google sign-in off
  GOOGLE_CLIENT_SECRET: string
  SESSION_SECRET: string
  QUOTA_TOKENS: string // each member's free AI tokens a day
  POOL_NEURONS: string // everyone's Neurons a day, kept below Cloudflare's free 10,000 (E18)
  AI_MODELS: string // comma-separated, tried in order (E21)
}

// The slice of D1 we use. Cloudflare's full runtime types would clash with the DOM types the app is checked against.
export interface D1Database { prepare(sql: string): D1Statement }
export interface D1Statement {
  bind(...values: unknown[]): D1Statement
  first<T>(): Promise<T | null>
  run(): Promise<unknown>
}
