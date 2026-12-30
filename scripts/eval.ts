// Scores the ranking against synthetic personas (plan: "Measuring quality"). Keyword matching always; the AI tiers when asked:
//   npm run eval                          eval/personas.yaml, keyword only (what CI runs)
//   npm run eval -- --holdout             eval/holdout.yaml instead: personas kept out of tuning, scored for the record
//   npm run eval -- --free                also the free AI, through eval/worker.ts (start it first with npm run eval:worker)
//   npm run eval -- --key-file <path> [--model <id>]   also your own key's AI: costs money; the key is never printed
//   --limit N scores only the first N personas; --why prints the terms behind each keyword top 3.
// `npm run eval` rebuilds public/catalog.json first.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import type { Quest } from '../src/quest.ts'
import { guessLevel, guessRegion, pick, rank } from '../src/match.ts'
import { prepare } from '../src/ai.ts'
import { check } from '../src/check.ts'
import { brief, prompt } from '../src/prompt.ts'
import { PROVIDERS, cost, detect, keyOf, runWithKey } from '../src/providers.ts'

type Persona = { id: string; level?: 1 | 2 | 3; good: string[]; ok: string[]; text: string }
type Answer = { result?: unknown; failed?: string; spent: number; model?: string }
type Row = { p: Persona; ids: string[]; ms: number; failed?: string; spent: number; model?: string }

const root = join(import.meta.dirname, '..')
const args = process.argv.slice(2)
const flag = (name: string) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined)
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
const quests: Quest[] = JSON.parse(readFileSync(join(root, 'public', 'catalog.json'), 'utf8'))
const load = (file: string): Persona[] => parse(readFileSync(join(root, 'eval', file), 'utf8'))
const main = load('personas.yaml')
const held = load('holdout.yaml')

// Labels must name real quests in both sets, so CI fails on a retired quest even though it never scores the held-out set.
const known = new Set(quests.map(q => q.id))
for (const p of [...main, ...held]) for (const id of [...p.good, ...p.ok]) if (!known.has(id)) throw new Error(`${p.id}: unknown quest "${id}"`)

const personas = (args.includes('--holdout') ? held : main).slice(0, Number(flag('limit') ?? Infinity))
const SHORTLIST = 20 // the candidates every AI path sees, as in Results.tsx and scripts/my10.ts

// The app's view of a persona: its keyword 10, and the ranking the AI's shortlist is drawn from.
function keyword(p: Persona) {
  const { picks, pool, relaxed } = pick(rank(p.text, quests), { level: p.level ?? guessLevel(p.text), region: guessRegion(p.text) })
  return { picks, relaxed, ids: picks.map(m => m.quest.id), list: [...new Map([...picks, ...pool].map(m => [m.quest.id, m.quest])).values()] }
}

function score(p: Persona, ids: string[]) {
  const top = ids.slice(0, 10)
  const liked = new Set([...p.good, ...p.ok])
  return {
    top3: Number(ids.slice(0, 3).some(id => p.good.includes(id))),
    recall: p.good.filter(id => top.includes(id)).length / p.good.length,
    fit: top.filter(id => liked.has(id)).length / Math.min(10, liked.size),
  }
}
const totals = (rows: { p: Persona; ids: string[] }[]) => {
  const s = rows.map(r => score(r.p, r.ids))
  const mean = (k: 'recall' | 'fit') => s.reduce((a, x) => a + x[k], 0) / s.length
  return { top3: s.reduce((a, x) => a + x.top3, 0), recall: mean('recall'), fit: mean('fit') }
}
const width = Math.max(...personas.map(p => p.id.length)) + 2
const line = (p: Persona, ids: string[], note = '') =>
  console.log(`${ids.slice(0, 3).some(id => p.good.includes(id)) ? '✓' : '✗'} ${p.id.padEnd(width)}${ids.slice(0, 3).map(id => (p.good.includes(id) ? `${id} ✓` : id)).join(' | ')}${note}`)
const delta = (x: number) => `${x >= 0 ? '+' : ''}${x.toFixed(2)}`

// Keyword matching, and how much of the good quests the AI's shortlist even contains.
const n = personas.length
console.log(`Keyword ranking: ${n} ${args.includes('--holdout') ? 'held-out ' : ''}personas, ${quests.length} quests`)
const base = personas.map(p => {
  const k = keyword(p)
  line(p, k.ids, k.relaxed.length ? `   (relaxed: ${k.relaxed.join(', ')})` : '')
  if (args.includes('--why')) for (const m of k.picks.slice(0, 3)) console.log(`    ${m.quest.id}: ${m.matched.join(', ')}`)
  const within = (size: number) => p.good.filter(id => k.list.slice(0, size).some(q => q.id === id)).length / p.good.length
  return { p, ids: k.ids, in20: within(SHORTLIST), in40: within(40) }
})
const kw = totals(base)
console.log(`\ngood quest in the top 3:   ${kw.top3}/${n}`)
console.log(`good quests in the top 10: ${kw.recall.toFixed(2)}`)
console.log(`liked quests in the top 10: ${kw.fit.toFixed(2)}  (keyword bar 0.5; liked = good + ok, capped at 10)`)
console.log(`good quests in the AI's shortlist of ${SHORTLIST}: ${(base.reduce((a, r) => a + r.in20, 0) / n).toFixed(2)}; of 40: ${(base.reduce((a, r) => a + r.in40, 0) / n).toFixed(2)}  (bar 0.9)`)

// One AI tier: the shortlist goes to the model, its checked picks come first and keyword picks fill the 10, as in the app.
// A failed run scores as the keyword 10, since that is what the member would see.
async function tier(title: string, ask: (sent: string, list: Quest[]) => Promise<Answer>, spent: (x: number) => string) {
  console.log(`\n${title}`)
  const rows: Row[] = []
  for (const p of personas) {
    const k = keyword(p)
    const list = k.list.slice(0, SHORTLIST)
    const { sent } = prepare(p.text)
    const t0 = performance.now()
    const a = await ask(sent, list)
    const ms = performance.now() - t0
    const ai = (a.result ? check(a.result, list.map(q => q.id), sent)?.picks.map(x => x.id) : undefined) ?? []
    const failed = a.failed ?? (ai.length ? undefined : 'no usable picks')
    const ids = [...ai, ...k.ids.filter(id => !ai.includes(id))].slice(0, 10)
    rows.push({ p, ids, ms, failed, spent: a.spent, model: a.model })
    line(p, ids, failed ? `   (failed: ${failed}, keyword shown)` : '')
  }
  const t = totals(rows)
  const ms = rows.filter(r => !r.failed).map(r => r.ms / 1000).sort((a, b) => a - b)
  const at = (q: number) => (ms.length ? ms[Math.min(ms.length - 1, Math.ceil(q * ms.length) - 1)].toFixed(1) : '-')
  const used = Object.entries(rows.reduce<Record<string, number>>((m, r) => (r.model ? { ...m, [r.model]: (m[r.model] ?? 0) + 1 } : m), {}))
  console.log(`\ngood quest in the top 3:   ${t.top3}/${n}  (keyword ${kw.top3}/${n})`)
  console.log(`good quests in the top 10: ${t.recall.toFixed(2)}  (${delta(t.recall - kw.recall)} on keyword)`)
  console.log(`liked quests in the top 10: ${t.fit.toFixed(2)}  (${delta(t.fit - kw.fit)} on keyword)`)
  console.log(`seconds a run: ${at(0.5)} at the median, ${at(0.95)} at p95; ${rows.filter(r => r.failed).length} failed${used.length > 1 ? `; answered by ${used.map(([m, c]) => `${m.split('/').pop()} ${c}`).join(', ')}` : ''}; ${spent(rows.reduce((a, r) => a + r.spent, 0))}`)
  return t
}

if (args.includes('--free')) {
  // The same models, in the same order, as the app's Worker.
  const list = /^AI_MODELS\s*=\s*"([^"]*)"/m.exec(readFileSync(join(root, 'wrangler.toml'), 'utf8'))?.[1] ?? ''
  const t = await tier(`Free AI (${list.split(',')[0].split('/').pop()} first): ${n} personas`, async (sent, quests) => {
    const res = await fetch('http://127.0.0.1:8788', { method: 'POST', body: JSON.stringify({ text: sent, quests: quests.map(brief), list }) }).catch(() => null)
    if (!res) {
      console.error('The eval Worker isn\'t running. Start it with `npm run eval:worker`, then run this again.')
      process.exit(1)
    }
    const j = (await res.json()) as { result?: unknown; error?: string; neurons?: number; model?: string }
    return { result: j.result, failed: j.error, spent: j.neurons ?? 0, model: j.model }
  }, x => `${x.toLocaleString('en-IN')} Neurons of Cloudflare's free 10,000 a day`)
  console.log(`E22: the free AI ships switched on only at +0.10 liked quests on keyword; here ${delta(t.fit - kw.fit)}.`)
}

const file = flag('key-file')
if (file) {
  const key = keyOf(readFileSync(file, 'utf8'))
  const provider = detect(key)
  if (!provider) {
    console.error("That file has no Claude (sk-ant-), OpenAI (sk-) or Gemini (AIza or AQ.) key.")
    process.exit(1)
  }
  const model = PROVIDERS[provider].models.find(m => m.id === flag('model')) ?? PROVIDERS[provider].models[0]
  const size = (sent: string, list: Quest[]) => prompt(sent, list.map(brief)).reduce((a, m) => a + m.content.length, 0)
  const estimate = personas.reduce((a, p) => a + cost(model, size(prepare(p.text).sent, keyword(p).list.slice(0, SHORTLIST))), 0)
  await tier(`Your key (${model.label}): ${n} personas, about $${estimate.toFixed(2)} in all. The key is read from the file, never printed`, async (sent, quests) => {
    let out = await runWithKey(provider, model.id, key, prompt(sent, quests.map(brief)))
    // A busy or rate-limited provider gets one more try (Gemini answered 503 "high demand" often on 2026-12-30).
    if (!out.ok && (out.error === 'busy' || out.error === 'rate')) {
      await sleep(20000)
      out = await runWithKey(provider, model.id, key, prompt(sent, quests.map(brief)))
    }
    return out.ok ? { result: out.result, spent: cost(model, size(sent, quests)) } : { failed: out.error, spent: 0 }
  }, x => `about $${x.toFixed(2)} spent`)
  console.log('Own-key bars: liked quests in the top 10 at least 0.70, and p95 under 30 seconds.')
}
