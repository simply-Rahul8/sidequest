// Small helpers the Worker routes share.
export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

// E17: the allowance runs on UTC days, the clock Workers AI resets its free Neurons on.
export const utcDay = (now = new Date()) => now.toISOString().slice(0, 10)
export const nextReset = (now = new Date()) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)).toISOString()
