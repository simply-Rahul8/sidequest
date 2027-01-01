// What the scripts share: reading a profile file, and the rankings a member can get from it, made the way the app makes
// them (scripts/eval.ts, scripts/testers.ts, scripts/my10.ts).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { extractText } from '../src/extract.ts'
import { exportText } from '../src/linkedin.ts'
import { guessLevel, guessRegion, pick, rank, shortlist } from '../src/match.ts'
import { load, questVectors, similarities } from '../src/embed.ts'
import { check } from '../src/check.ts'
import { brief } from '../src/prompt.ts'
import type { Quest } from '../src/quest.ts'

export const root = join(import.meta.dirname, '..')
export const SHORTLIST = 20 // the candidates every AI path sees, as in Results.tsx

const model = load(readFileSync(join(root, 'public', 'embed', 'potion-base-4M.bin')), readFileSync(join(root, 'public', 'embed', 'vocab.txt'), 'utf8'))
// The profile's similarity to each quest, as the app computes it once the model has loaded.
export const sims = (text: string, quests: Quest[]) => similarities(model, text, questVectors(model, quests))

// A LinkedIn PDF, a data-export ZIP, or pasted text.
export async function readProfile(path: string): Promise<string> {
  const data = readFileSync(path)
  if (/\.pdf$/i.test(path)) {
    const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs') // only when a PDF needs it
    return extractText(await getDocument({ data: new Uint8Array(data) }).promise)
  }
  if (/\.zip$/i.test(path)) return exportText(new Uint8Array(data))
  return data.toString('utf8')
}

// The keyword 10, and the ranking the AI's shortlist is drawn from.
export function keyword(text: string, quests: Quest[], level?: 1 | 2 | 3) {
  const { picks, pool, relaxed } = pick(rank(text, quests, { sims: sims(text, quests) }), { level: level ?? guessLevel(text), region: guessRegion(text) })
  return { picks, relaxed, ids: picks.map(m => m.quest.id), list: shortlist(picks, pool) }
}

// As the app shows an AI ranking: its checked picks first, keyword picks filling the 10; no usable picks leaves the keyword 10.
export function withAi(result: unknown, list: Quest[], sent: string, keywordIds: string[]) {
  const ai = (result ? check(result, list.map(q => q.id), sent)?.picks.map(x => x.id) : undefined) ?? []
  return { ai, ids: [...ai, ...keywordIds.filter(id => !ai.includes(id))].slice(0, 10) }
}

// The free AI, through the local eval Worker (eval/worker.ts, started with npm run eval:worker), with the app's models in order.
export const FREE_MODELS = /^AI_MODELS\s*=\s*"([^"]*)"/m.exec(readFileSync(join(root, 'wrangler.toml'), 'utf8'))?.[1] ?? ''
export async function freeAi(sent: string, list: Quest[]): Promise<{ result?: unknown; failed?: string; spent: number; model?: string }> {
  const res = await fetch('http://127.0.0.1:8788', { method: 'POST', body: JSON.stringify({ text: sent, quests: list.map(brief), list: FREE_MODELS }) }).catch(() => null)
  if (!res) {
    console.error("The eval Worker isn't running. Start it with `npm run eval:worker`, then run this again.")
    process.exit(1)
  }
  const j = (await res.json()) as { result?: unknown; error?: string; neurons?: number; model?: string }
  return { result: j.result, failed: j.error, spent: j.neurons ?? 0, model: j.model }
}
