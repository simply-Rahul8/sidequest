// The tester round (roadmap step 14, eval/TESTERS.md): real people rate the quests SideQuest picks from their own profiles,
// blind to which ranking picked them, and the scores decide whether the free AI ships switched on (E22). Everything lives in
// testers/, which git ignores. Profile text is never printed; with each tester's consent it leaves this computer once, for
// the free AI run, with contact details removed.
//   node scripts/testers.ts sheets   each testers/<code>.pdf|.zip|.txt without a sheet yet: ranks it with keyword matching
//                                    and the free AI (start npm run eval:worker first), then writes <code>.sheet.txt to send
//                                    the tester and <code>.key.json, which says which ranking picked what
//   node scripts/testers.ts score    reads each <code>.ratings.txt (their reply, like "1G 2N 3O") and scores both rankings
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { prepare } from '../src/ai.ts'
import type { Quest } from '../src/quest.ts'
import { SHORTLIST, freeAi, keyword, readProfile, root, withAi } from './lib.ts'

type Key = { made: string; model?: string; quests: { n: number; id: string; keyword: number | null; ai: number | null }[] }

const dir = join(root, 'testers')
mkdirSync(dir, { recursive: true })
const quests: Quest[] = JSON.parse(readFileSync(join(root, 'public', 'catalog.json'), 'utf8'))
const byId = new Map(quests.map(q => [q.id, q]))
const cmd = process.argv[2]

// The same order every time for the same tester, and no hint of which ranking a quest came from.
function shuffle<T>(list: T[], seed: string): T[] {
  let h = [...seed].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 2654435761), 1779033703) >>> 0
  const next = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 2 ** 32
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

if (cmd === 'sheets') {
  const profiles = readdirSync(dir).filter(f => /\.(pdf|zip|txt)$/i.test(f) && !/\.(sheet|ratings)\.txt$/i.test(f))
  if (!profiles.length) console.log('No profiles in testers/ yet. Save each as testers/<code>.pdf, .zip or .txt, with a code like t01.')
  for (const f of profiles) {
    const code = f.replace(/\.(pdf|zip|txt)$/i, '')
    if (existsSync(join(dir, `${code}.key.json`))) continue
    const text = (await readProfile(join(dir, f)).catch(() => '')).trim()
    if (!text) {
      console.log(`${code}: no readable text in ${f}; ask them for their profile pasted as text instead`)
      continue
    }
    const k = keyword(text, quests)
    const list = k.list.slice(0, SHORTLIST)
    const { sent } = prepare(text)
    const a = await freeAi(sent, list)
    const { ai, ids } = withAi(a.result, list, sent, k.ids)
    if (!ai.length) {
      console.log(`${code}: the free AI gave no usable picks (${a.failed ?? 'nothing usable'}); run sheets again in a minute`)
      continue
    }
    const both = shuffle([...new Set([...k.ids, ...ids])], code)
    const key: Key = {
      made: new Date().toISOString().slice(0, 10),
      model: a.model,
      quests: both.map((id, i) => ({ n: i + 1, id, keyword: k.ids.indexOf(id) + 1 || null, ai: ids.indexOf(id) + 1 || null })),
    }
    const sheet = [
      `SideQuest picked these ${both.length} side quests from your profile. They're in random order. For each one, reply with a letter:`,
      'G if it fits you well and you would seriously consider it',
      'O if it is a reasonable fit',
      'N if it is not for you',
      '',
      ...both.flatMap((id, i) => [`${i + 1}. ${byId.get(id)!.title}`, `   ${byId.get(id)!.one_liner}`]),
      '',
      'Reply with each number and letter, like: 1G 2N 3O',
    ].join('\n')
    writeFileSync(join(dir, `${code}.key.json`), `${JSON.stringify(key, null, 2)}\n`)
    writeFileSync(join(dir, `${code}.sheet.txt`), `${sheet}\n`)
    console.log(`${code}: ${both.length} quests to rate (the two rankings share ${20 - both.length}); send them testers/${code}.sheet.txt`)
  }
} else if (cmd === 'score') {
  type Side = { good3: number; great3: number; liked: number }
  const rows: { code: string; keyword: Side; ai: Side }[] = []
  const keys = readdirSync(dir).filter(x => x.endsWith('.key.json')).sort()
  if (!keys.length) console.log('No sheets yet: run node scripts/testers.ts sheets first.')
  for (const f of keys) {
    const code = f.replace(/\.key\.json$/, '')
    const reply = join(dir, `${code}.ratings.txt`)
    if (!existsSync(reply)) {
      console.log(`${code}: waiting for ratings (paste their reply into testers/${code}.ratings.txt)`)
      continue
    }
    const key: Key = JSON.parse(readFileSync(join(dir, f), 'utf8'))
    const rating = new Map([...readFileSync(reply, 'utf8').matchAll(/(\d+)\s*[-.:)]?\s*([GON])\b/gi)].map(m => [Number(m[1]), m[2].toUpperCase()]))
    const missing = key.quests.filter(q => !rating.has(q.n)).map(q => q.n)
    if (missing.length) console.log(`${code}: no rating for ${missing.join(', ')}; counted as N`)
    const grade = (n: number) => rating.get(n) ?? 'N'
    const liked = key.quests.filter(q => grade(q.n) !== 'N').length
    // As in the synthetic eval: liked quests in the top 10, out of at most 10 or however many they liked.
    const side = (by: 'keyword' | 'ai'): Side => {
      const top = key.quests.filter(q => q[by]).sort((a, b) => a[by]! - b[by]!)
      return {
        good3: Number(top.slice(0, 3).some(q => grade(q.n) === 'G')),
        great3: top.slice(0, 3).filter(q => grade(q.n) === 'G').length,
        liked: top.slice(0, 10).filter(q => grade(q.n) !== 'N').length / Math.max(1, Math.min(10, liked)),
      }
    }
    rows.push({ code, keyword: side('keyword'), ai: side('ai') })
    console.log(`${code.padEnd(8)} keyword ${rows.at(-1)!.keyword.liked.toFixed(2)}   free AI ${rows.at(-1)!.ai.liked.toFixed(2)}   (liked quests in the top 10)`)
  }
  if (rows.length) {
    const n = rows.length
    const mean = (by: 'keyword' | 'ai', k: keyof Side) => rows.reduce((a, r) => a + r[by][k], 0) / n
    for (const [label, by] of [['Keyword ranking', 'keyword'], ['Free AI ranking', 'ai']] as const) {
      console.log(`\n${label}, ${n} testers`)
      console.log(`good quest in the top 3:    ${rows.filter(r => r[by].good3).length}/${n}`)
      console.log(`good quests in the top 3:   ${mean(by, 'great3').toFixed(1)} on average  (bar 2)`)
      console.log(`liked quests in the top 10: ${mean(by, 'liked').toFixed(2)}`)
    }
    const gain = mean('ai', 'liked') - mean('keyword', 'liked')
    console.log(`\nE22: the free AI ships switched on only at +0.10 liked quests on keyword; here ${gain >= 0 ? '+' : ''}${gain.toFixed(2)}, so it ships ${gain >= 0.1 ? 'on' : 'off'}${n < 15 ? ` (only ${n} of the planned 15 testers so far)` : ''}.`)
    console.log('Once every tester is scored, delete their profiles from testers/: scoring needs only the .key.json and .ratings.txt files.')
  }
} else {
  console.error('Usage: node scripts/testers.ts sheets, then node scripts/testers.ts score (see eval/TESTERS.md)')
  process.exit(1)
}
