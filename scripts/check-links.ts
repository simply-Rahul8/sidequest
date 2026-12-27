// The weekly evidence check (E46): every source link in the quests, fetched once. Writes linkcheck.md listing the links
// that look gone (404/410, unreachable, server errors). Sites that block automated visits (E62) are only counted, since
// a person can still open them. Run with `node scripts/check-links.ts`; in CI it sets the `broken` output.
import { appendFileSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { parseQuestFile } from '../src/quest.ts'

const root = join(import.meta.dirname, '..')
const AGENT = 'SideQuest link check (+https://github.com/simply-Rahul8/sidequest)'
const BLOCKED = new Set([401, 403, 405, 429, 999])

function* mdFiles(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* mdFiles(p)
    else if (name.endsWith('.md') && !name.startsWith('_') && name !== 'README.md') yield p
  }
}

// Every https:// value anywhere in a quest: evidence, price sources, market sources.
const urls = (v: unknown): string[] =>
  typeof v === 'string' ? (/^https:\/\/\S+$/.test(v) ? [v] : []) : v && typeof v === 'object' ? Object.values(v).flatMap(urls) : []

async function status(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': AGENT }, signal: AbortSignal.timeout(20_000) })
    await res.body?.cancel()
    if (res.ok || BLOCKED.has(res.status)) return BLOCKED.has(res.status) ? 'blocked' : null
    return res.status === 404 || res.status === 410 ? `gone (${res.status})` : `server error (${res.status})`
  } catch (e) {
    return `unreachable (${(e as Error).name === 'TimeoutError' ? 'timed out' : (e as Error).message})`
  }
}

const found = new Map<string, string[]>() // url -> the quest files that cite it
for (const file of mdFiles(join(root, 'quests'))) {
  for (const url of new Set(urls(parseQuestFile(readFileSync(file, 'utf8')).data))) {
    found.set(url, [...(found.get(url) ?? []), relative(root, file).replaceAll('\\', '/')])
  }
}

const results: [string, string | null][] = []
const queue = [...found.keys()]
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let url = queue.shift(); url; url = queue.shift()) results.push([url, await status(url)])
}))

const broken = results.filter(([, s]) => s && s !== 'blocked')
const blocked = results.filter(([, s]) => s === 'blocked').length
const report = [
  `Checked ${results.length} source links on ${new Date().toISOString().slice(0, 10)}: ${broken.length} look broken, ${blocked} block automated checks.`,
  '',
  ...(broken.length
    ? ['| Link | Problem | Cited in |', '|---|---|---|', ...broken.map(([u, s]) => `| ${u} | ${s} | ${found.get(u)!.join(', ')} |`), '',
      'Replace each with a current page that shows the same thing, and update its `checked` date.']
    : ['Nothing to fix.']),
].join('\n')
writeFileSync(join(root, 'linkcheck.md'), `${report}\n`)
console.log(report)
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `broken=${broken.length}\n`)
