// The Claude Code skill's pipeline (E43), the same as the web app's: read the profile, shortlist 20 quests, hand the
// prompt to the member's own Claude, then check its answer like the app does and write my10/my-10.md. A launch kit for
// one quest goes the same way and lands in my10/kit-<quest id>.md.
//   node scripts/my10.ts prompt <Profile.pdf | export.zip | profile.txt> [--level 1|2|3] [--region IN|global] [--hours N] [--budget N] [--keep-job]
//   node scripts/my10.ts finish <answer.json>
//   node scripts/my10.ts kit <quest id>, then node scripts/my10.ts kit-finish <kit-answer.json>
// Everything stays in my10/ (gitignored); the link it prints carries quest ids only.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { prepare } from '../src/ai.ts'
import { readReply, type AiPick } from '../src/check.ts'
import { extractText } from '../src/extract.ts'
import { IST, marketFor, money, priceText } from '../src/format.ts'
import { kitMarkdown, kitPasteable, kitPrompt, kitTag, readKit, tiers } from '../src/kit.ts'
import { exportText } from '../src/linkedin.ts'
import { guessLevel, guessRegion, pick, rank, type Chips } from '../src/match.ts'
import { pasteable } from '../src/prompt.ts'
import type { Quest } from '../src/quest.ts'
import { shareLink } from '../src/share.ts'

const root = join(import.meta.dirname, '..')
const dir = join(root, 'my10')
const APP = 'https://app.sidequest10.workers.dev'
const REPO = 'https://github.com/simply-Rahul8/sidequest'
const FIT = { strong: 'Strong fit', good: 'Good fit', stretch: 'Stretch' }
type Saved = { sent: string; removed: number; region: 'IN' | 'global'; candidates: string[]; keyword: { id: string; matched: string[] }[] }

const [cmd, file, ...rest] = process.argv.slice(2)
const flag = (name: string) => (rest.includes(`--${name}`) ? rest[rest.indexOf(`--${name}`) + 1] : undefined)
function fail(why: string): never {
  console.error(why)
  process.exit(1)
}
const catalog = (): Quest[] => {
  try {
    return JSON.parse(readFileSync(join(root, 'public', 'catalog.json'), 'utf8'))
  } catch {
    return fail('Build the quest catalog first: node scripts/build-catalog.ts')
  }
}
const savedShortlist = (): Saved => {
  try {
    return JSON.parse(readFileSync(join(dir, 'shortlist.json'), 'utf8'))
  } catch {
    return fail('Run "node scripts/my10.ts prompt <profile>" first.')
  }
}

async function read(path: string): Promise<string> {
  const data = readFileSync(path)
  if (/\.pdf$/i.test(path)) return extractText(await getDocument({ data: new Uint8Array(data) }).promise)
  if (/\.zip$/i.test(path)) return exportText(new Uint8Array(data))
  return data.toString('utf8')
}

if (cmd === 'prompt' && file) {
  const text = (await read(file)).trim()
  if (!text) fail("That file has no text SideQuest can read. Paste the profile into a .txt file instead.")
  const level = Number(flag('level') ?? guessLevel(text))
  const chips: Chips = {
    level: (level >= 1 && level <= 3 ? level : 1) as Chips['level'],
    region: flag('region') === 'global' || flag('region') === 'IN' ? (flag('region') as Chips['region']) : guessRegion(text) === 'IN' || IST ? 'IN' : 'global',
    ...(flag('hours') && { hours: Number(flag('hours')) }),
    ...(flag('budget') && { budget_usd: Number(flag('budget')) }),
    ...(rest.includes('--keep-job') && { keep_job: true }),
  }
  const { picks, pool } = pick(rank(text, catalog()), chips)
  const shortlist = [...new Map([...picks, ...pool].map(m => [m.quest.id, m.quest])).values()].slice(0, 20)
  const { sent, removed } = prepare(text)
  const saved: Saved = { sent, removed, region: chips.region!, candidates: shortlist.map(q => q.id), keyword: picks.map(m => ({ id: m.quest.id, matched: m.matched })) }
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'shortlist.json'), JSON.stringify(saved, null, 2))
  console.log(pasteable(sent, shortlist))
} else if (cmd === 'finish' && file) {
  const saved = savedShortlist()
  const checked = readReply(readFileSync(file, 'utf8'), saved.candidates, saved.sent)
  if (checked === 'stale') fail('That answer is for an earlier shortlist. Run the prompt step again and answer the new prompt.')
  if (!checked) fail('No usable answer: it needs JSON with picks numbered from the list. Answer the prompt again.')
  const byId = new Map(catalog().map(q => [q.id, q]))
  const ai = new Map<string, AiPick>(checked.picks.map(p => [p.id, p]))
  const ids = [...checked.picks.map(p => p.id), ...saved.keyword.map(k => k.id).filter(id => !ai.has(id))].slice(0, 10)

  const entry = (id: string, n: number) => {
    const q = byId.get(id)!
    const market = marketFor(q, saved.region)
    const p = ai.get(id)
    const why = p?.why.length
      ? p.why.map(r => `${r.point} ("${r.quote}")`).join('; ')
      : `matched on ${saved.keyword.find(k => k.id === id)?.matched.join(', ') || 'your settings'}`
    return [
      `## ${n}. ${q.title}${p ? ` · ${FIT[p.fit]}` : ''}`,
      '',
      q.one_liner,
      '',
      `- **Why you:** ${why}`,
      ...(p?.tradeoff ? [`- **Watch out:** ${p.tradeoff}`] : []),
      `- **Price:** ${priceText(market, q.price[market]!)} · start for ${money('global', q.start_cost_usd)} · ${q.hours_min}+ hours a week`,
      `- **First step:** ${q.week_one[0]}`,
      `- **Full playbook:** ${REPO}/blob/main/quests/${q.field}/${q.id}.md`,
    ].join('\n')
  }
  const link = shareLink(APP, ids)
  const md = [
    '# My 10 side quests',
    '',
    ...(checked.who ? [checked.who, ''] : []),
    `Made with SideQuest on ${new Date().toISOString().slice(0, 10)}. Open them in the app: ${link}`,
    '',
    ...ids.map((id, i) => entry(id, i + 1)).flatMap(e => [e, '']),
    `Every reason quotes your profile. ${checked.dropped ? `${checked.dropped} reason${checked.dropped > 1 ? 's' : ''} whose quote wasn't in the profile ${checked.dropped > 1 ? 'were' : 'was'} left out. ` : ''}` +
      `Picks after the AI's come from keyword matching. The link carries quest ids only.`,
  ].join('\n')
  writeFileSync(join(dir, 'my-10.md'), `${md}\n`)
  console.log(`Wrote my10/my-10.md (${checked.picks.length} AI picks, ${ids.length - checked.picks.length} keyword picks).\n${link}`)
} else if (cmd === 'kit' && file) {
  const saved = savedShortlist()
  const q = catalog().find(x => x.id === file) ?? fail(`There's no quest "${file}". Use an id from the playbook links in my10/my-10.md.`)
  writeFileSync(join(dir, 'kit.json'), JSON.stringify({ id: q.id, market: marketFor(q, saved.region) }))
  console.log(kitPasteable(saved.sent, q, marketFor(q, saved.region)))
} else if (cmd === 'kit-finish' && file) {
  const saved = savedShortlist()
  let id = ''
  try {
    id = JSON.parse(readFileSync(join(dir, 'kit.json'), 'utf8')).id
  } catch {
    fail('Run "node scripts/my10.ts kit <quest id>" first.')
  }
  const q = catalog().find(x => x.id === id) ?? fail(`The quest "${id}" is no longer in the catalog.`)
  const market = marketFor(q, saved.region)
  const kit = readKit(readFileSync(file, 'utf8'), kitTag(q, market), kitPrompt(saved.sent, q, market)[1].content, tiers(q, market))
  if (kit === 'stale') fail('That answer is for another quest. Run the kit step again and answer the new prompt.')
  if (!kit) fail('No usable kit: it needs JSON with a plan and messages. Answer the prompt again.')
  writeFileSync(join(dir, `kit-${q.id}.md`), `${kitMarkdown(q, market, kit)}\n`)
  console.log(`Wrote my10/kit-${q.id}.md.${kit.unchecked.length ? ` Check these figures, which aren't in the quest or the profile: ${kit.unchecked.join(', ')}.` : ''}`)
} else {
  fail('Usage: node scripts/my10.ts prompt <profile file> [options], then node scripts/my10.ts finish <answer.json>; for a launch kit, kit <quest id>, then kit-finish <kit-answer.json>')
}
