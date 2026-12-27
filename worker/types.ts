// What the Worker gets from wrangler.toml, plus secrets from .dev.vars locally and `wrangler secret put` in production.
export interface Env {
  DB: D1Database
  APP_ORIGIN: string // sign-in shows only on this address, so other URLs never hit a callback mismatch (E25)
  GITHUB_CLIENT_ID: string
  GITHUB_CLIENT_SECRET: string
  SESSION_SECRET: string
  QUOTA_TOKENS: string
}

// The slice of D1 we use. Cloudflare's full runtime types would clash with the DOM types the app is checked against.
export interface D1Database { prepare(sql: string): D1Statement }
export interface D1Statement {
  bind(...values: unknown[]): D1Statement
  first<T>(): Promise<T | null>
  run(): Promise<unknown>
}
