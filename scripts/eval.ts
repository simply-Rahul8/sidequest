// Scores free matching against the synthetic personas in eval/personas.yaml (plan: "Measuring quality").
// Run with `npm run eval` (it rebuilds public/catalog.json first).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import type { Quest } from '../src/quest.ts'
import { guessLevel, guessRegion, pick, rank } from '../src/match.ts'

type Persona = { id: string; level?: 1 | 2 | 3; good: string[]; ok: string[]; text: string }

const root = join(import.meta.dirname, '..')
const quests: Quest[] = JSON.parse(readFileSync(join(root, 'public', 'catalog.json'), 'utf8'))
const personas: Persona[] = parse(readFileSync(join(root, 'eval', 'personas.yaml'), 'utf8'))

const known = new Set(quests.map(q => q.id))
for (const p of personas) for (const id of [...p.good, ...p.ok]) if (!known.has(id)) throw new Error(`${p.id}: unknown quest "${id}"`)

let top3 = 0
let recall = 0
let fit = 0
for (const p of personas) {
  const { picks, relaxed } = pick(rank(p.text, quests), { level: p.level ?? guessLevel(p.text), region: guessRegion(p.text) })
  const got = picks.map(m => m.quest.id)
  const liked = new Set([...p.good, ...p.ok])
  const hit = got.slice(0, 3).some(id => p.good.includes(id))
  top3 += Number(hit)
  recall += p.good.filter(id => got.includes(id)).length / p.good.length
  fit += got.filter(id => liked.has(id)).length / Math.min(10, liked.size)
  const shown = got.slice(0, 3).map(id => (p.good.includes(id) ? `${id} ✓` : id)).join(' | ')
  console.log(`${hit ? '✓' : '✗'} ${p.id.padEnd(28)}${shown}${relaxed.length ? `   (relaxed: ${relaxed.join(', ')})` : ''}`)
  // --why: the terms behind each of the top 3, for tuning fit fields
  if (process.argv.includes('--why')) for (const m of picks.slice(0, 3)) console.log(`    ${m.quest.id}: ${m.matched.join(', ')}`)
}

const n = personas.length
console.log(`\n${n} personas, ${quests.length} quests`)
console.log(`good quest in the top 3:   ${top3}/${n}`)
console.log(`good quests in the top 10: ${(recall / n).toFixed(2)}`)
console.log(`liked quests in the top 10: ${(fit / n).toFixed(2)}  (keyword bar 0.5; liked = good + ok, capped at 10)`)
