// Local only: the free tier of `npm run eval -- --free`. It runs the personalize task through the same call as the app's
// Worker (callModel in worker/ai.ts), with the models from wrangler.toml tried in the same order, minus sign-in and quotas,
// so the score is the one members get. Start it with `npm run eval:worker`; it is never deployed.
import { OUT_MAX, callModel, models } from '../worker/ai.ts'
import { SCHEMA, prompt, type Brief } from '../src/prompt.ts'
import type { Env } from '../worker/types.ts'

export default {
  async fetch(req: Request, env: Pick<Env, 'AI'>): Promise<Response> {
    const { text, quests, list } = (await req.json()) as { text: string; quests: Brief[]; list: string }
    const messages = prompt(text, quests)
    const input = Math.ceil(messages.reduce((n, m) => n + m.content.length, 0) / 3)
    let neurons = 0
    for (const model of models({ AI_MODELS: list })) {
      try {
        const r = await callModel(env, model, messages, SCHEMA, j => Array.isArray(j?.picks), OUT_MAX, input)
        neurons += r.neurons
        if (r.result) return Response.json({ model, result: r.result, neurons })
      } catch { /* the next model, as in the app (E21) */ }
    }
    return Response.json({ error: 'no model answered', neurons }, { status: 502 })
  },
}
