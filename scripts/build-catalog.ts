// Lint every quest and write public/catalog.json, plus the Worker's slim catalog-ai.json. `--check` lints without writing.
// Exits 1 on any error.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs'
import { join, basename, relative } from 'node:path'
import { parseQuestFile, lintQuest, questMath, nearDuplicates, type Quest } from '../src/quest.ts'
import { brief } from '../src/prompt.ts'
import { messageBrief } from '../src/message.ts'

const root = join(import.meta.dirname, '..')
const questDir = join(root, 'quests')

function* mdFiles(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* mdFiles(p)
    else if (name.endsWith('.md') && !name.startsWith('_') && name !== 'README.md') yield p
  }
}

const quests: Quest[] = []
let errorCount = 0
const ids = new Map<string, string>()
for (const file of mdFiles(questDir)) {
  const rel = relative(root, file).replaceAll('\\', '/')
  let parsed
  try { parsed = parseQuestFile(readFileSync(file, 'utf8')) } catch (e) {
    console.error(`✗ ${rel}: ${(e as Error).message}`); errorCount++; continue
  }
  const { errors, warnings } = lintQuest(parsed.data, basename(file, '.md'))
  const q = { ...(parsed.data as Quest), body: parsed.body }
  if (ids.has(q.id)) errors.push(`id: "${q.id}" is already used by ${ids.get(q.id)}`)
  ids.set(q.id, rel)
  for (const w of warnings) console.warn(`! ${rel}: ${w}`)
  for (const e of errors) console.error(`✗ ${rel}: ${e}`)
  errorCount += errors.length
  if (!errors.length) quests.push(q)
}
for (const [a, b, sim] of nearDuplicates(quests)) console.warn(`! near-duplicate: ${a} ~ ${b} (${sim})`)

if (errorCount) {
  console.error(`\n${errorCount} error(s). Fix them before the catalog can be built.`)
  process.exit(1)
}
if (!process.argv.includes('--check')) {
  mkdirSync(join(root, 'public'), { recursive: true })
  const catalog = quests.sort((a, b) => a.id.localeCompare(b.id)).map(q => ({ ...q, math: questMath(q) }))
  writeFileSync(join(root, 'public', 'catalog.json'), JSON.stringify(catalog))
  writeFileSync(join(root, 'public', 'catalog-ai.json'), JSON.stringify(catalog.map(brief)))
  writeFileSync(join(root, 'public', 'catalog-msg.json'), JSON.stringify(catalog.map(messageBrief)))
}
console.log(`✓ ${quests.length} quest(s) passed`)
