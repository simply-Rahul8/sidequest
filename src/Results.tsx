// Your 10: settings and the text we read on one side, the quests on the other, re-ranked as either changes (U9, E13-E15, E71).
// "Personalize with AI" re-ranks the shortlist on the free pool and adds reasons quoted from the profile.
import { useMemo, useState } from 'react'
import { guessLevel, guessRegion, pick, rank, type Chips, type Match } from './match.ts'
import type { Quest } from './quest.ts'
import { nonLatinShare } from './format.ts'
import { personalize, type AiError } from './ai.ts'
import { check, type AiPick } from './check.ts'
import type { Me } from './account.tsx'
import { Excerpt, QuestCard } from './QuestCard.tsx'
import { Icon, Questions, Segmented, narrow } from './ui.tsx'

export type Profile = { text: string; source: 'pdf' | 'export' | 'paste' | 'ask' }

const LEVEL = { 1: 'No-code', 2: 'Automations', 3: 'Code' }
const SOURCE = { pdf: 'From your PDF', export: 'From your data export', paste: 'Pasted text', ask: 'Your answers' }
// A profile that doesn't name a place still gets Indian prices first when the browser is set to Indian time.
const IST = ['Asia/Kolkata', 'Asia/Calcutta'].includes(Intl.DateTimeFormat().resolvedOptions().timeZone)
const RELAXED: Record<string, (c: Chips) => string> = {
  hours: c => `fit ${c.hours} hours a week`,
  budget: c => `start under $${c.budget_usd}`,
  region: () => 'sell outside India',
  keep_job: () => 'can start while you keep your job',
}

type Personal = { key: string; who: string; picks: AiPick[]; model: string; removed: number }

export function Results({ quests, profile, onReset, me, onMe }: {
  quests: Quest[]; profile: Profile; onReset: () => void; me: Me | null; onMe: (me: Me) => void
}) {
  const [own, setOwn] = useState(profile.text)
  const [editing, setEditing] = useState(false)
  const [extra, setExtra] = useState(['', '', ''])
  const [chosen, setChosen] = useState<Chips>({})
  const text = [own, ...extra].filter(s => s.trim()).join('\n')
  // Guesses follow the text until the member picks a value themselves.
  const chips: Chips = { level: guessLevel(text), region: guessRegion(text) === 'IN' || IST ? 'IN' : 'global', ...chosen }
  const region = chips.region ?? 'IN'
  const ranked = useMemo(() => rank(text, quests), [text, quests])
  const { picks, relaxed, pool } = pick(ranked, chips)
  const matched = picks.filter(m => m.score > 0)
  const explore = picks.filter(m => m.score === 0)
  const terms = [...new Set(matched.flatMap(m => m.matched))]
  const thin = matched.length < 3
  // On phones the panel folds to one line so the quests come first; on wider screens it stays open.
  const [sideOpen, setSideOpen] = useState(() => !narrow())
  const [askOpen, setAskOpen] = useState(thin)
  const [openRead] = useState(() => !narrow())
  const set = (c: Chips) => setChosen(s => ({ ...s, ...c }))
  const addDetails = () => {
    setSideOpen(true)
    setAskOpen(true)
    setTimeout(() => document.querySelector<HTMLInputElement>('.side .questions input')?.focus())
  }
  const card = (m: Match, n: number, ai?: AiPick) => <QuestCard key={m.quest.id} m={m} n={n} region={region} text={text} ai={ai} />

  // A personalized list belongs to the text and settings it was made from; change either and the keyword list returns.
  const [personal, setPersonal] = useState<Personal | null>(null)
  const [aiState, setAiState] = useState<'' | 'running' | AiError>('')
  const key = JSON.stringify([text, chips])
  const ai = personal?.key === key ? personal : null
  const canAi = !!me && (me.signedIn || me.signInEnabled)
  const refill = me?.signedIn ? new Date(me.refillsAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '5:30 AM'
  const estimate = Math.round(((Math.min(text.length, 8000) + 20 * 220 + 900) / 3 + 1200) / 100) * 100

  async function runAi() {
    if (!me?.signedIn) return setAiState('signin')
    setAiState('running')
    const shortlist = [...new Set([...picks, ...pool].map(m => m.quest.id))].slice(0, 20)
    const out = await personalize(text, shortlist)
    if (!out.ok) return setAiState(out.error)
    onMe({ ...me, tokensLeft: out.tokensLeft })
    const checked = check(out.result, out.candidates, out.sent)
    if (!checked?.picks.length) return setAiState('failed')
    setPersonal({ key, who: checked.who, picks: checked.picks, model: out.model.split('/').pop() ?? out.model, removed: out.removed })
    setAiState('')
  }

  const byId = new Map(ranked.map(m => [m.quest.id, m]))
  const aiList = ai ? ai.picks.map(p => ({ ...byId.get(p.id)!, stretch: byId.get(p.id)!.quest.level > (chips.level ?? 1) })) : []
  const fill = ai ? picks.filter(m => !ai.picks.some(p => p.id === m.quest.id)).slice(0, Math.max(0, 10 - aiList.length)) : []

  return (
    <div className="results">
      <aside className="side" aria-label="Your profile and settings">
        <details className="side-fold" open={sideOpen} onToggle={e => setSideOpen(e.currentTarget.open)}>
          <summary className="side-head" onClick={e => { if (!narrow()) e.preventDefault() }}>
            <h2>Your profile</h2>
            <span className="meta">{LEVEL[chips.level ?? 1]} · {region === 'IN' ? 'India' : 'Global'}</span>
            <Icon name="chevron" className="chev" />
          </summary>

          <div className="side-body">
            <div className="settings">
              <Segmented<Chips['level']> label="What you can build" name="level" value={chips.level} onChange={level => set({ level })}
                options={[[1, 'No-code'], [2, 'Automations'], [3, 'Code']]} />
              <Segmented<'IN' | 'global'> label="Market" name="region" value={region} onChange={r => set({ region: r })}
                options={[['IN', 'India'], ['global', 'Global']]} />
              <Segmented label="Hours you have a week" name="hours" value={chips.hours} onChange={hours => set({ hours })}
                options={[[undefined, 'Any'], [5, '5'], [10, '10'], [20, '20']]} />
              <Segmented label="Budget to start" name="budget" value={chips.budget_usd} onChange={b => set({ budget_usd: b })}
                options={[[undefined, 'Any'], [100, '$100'], [300, '$300'], [500, '$500']]} />
              <label className="check">
                <input type="checkbox" checked={!!chips.keep_job} onChange={e => set({ keep_job: e.target.checked })} />
                <span>Keep my job<small>Only quests you can start alongside it</small></span>
              </label>
            </div>

            <details className="fold" open={askOpen} onToggle={e => setAskOpen(e.currentTarget.open)}>
              <summary>Add details</summary>
              <div className="fold-body"><Questions values={extra} onChange={setExtra} /></div>
            </details>

            <details className="fold" open={openRead}>
              <summary>What we read <span className="meta">{SOURCE[profile.source]}</span></summary>
              <div className="fold-body">
                <button type="button" className="textlink" onClick={() => setEditing(!editing)}>{editing ? 'Done' : 'Edit the text'}</button>
                {editing
                  ? <textarea className="field" rows={14} value={own} onChange={e => setOwn(e.target.value)} aria-label="Profile text" />
                  : <div className="sheet"><Excerpt text={own || 'Nothing yet. Add details above.'} terms={terms} /></div>}
              </div>
            </details>
          </div>
        </details>
      </aside>

      <section className="list" aria-labelledby="list-title">
        <header className="list-head">
          <div className="title-row">
            <h1 id="list-title">Your 10 side quests</h1>
            <button type="button" className="textlink" onClick={onReset}>Start over</button>
          </div>
          <p>Ranked by the roles, industries and skills your profile shares with each quest. Open one for its evidence, costs and first week.</p>
        </header>
        {nonLatinShare(text) > 0.3 && (
          <p className="note">Free matching reads English best, so phrases in other languages can be missed. Adding a few details in English helps.</p>
        )}
        {relaxed.length > 0 && (
          <p className="note" role="status">
            Fewer than 10 quests {relaxed.map(r => RELAXED[r](chips)).join(' and ')}, so the list also has some that don't.
          </p>
        )}
        {thin && (
          <p className="note">
            {matched.length ? 'Only a few quests' : 'No quests'} matched your profile so far.{' '}
            <button type="button" className="textlink" onClick={addDetails}>Answer three short questions</button> to sharpen the list.
          </p>
        )}

        {canAi && !ai && (
          <div className="ai-bar">
            <button type="button" className="secondary" onClick={runAi} disabled={aiState === 'running'}>
              {aiState === 'running' ? 'Personalizing…' : 'Personalize with AI'}
            </button>
            <p className="small">
              Re-ranks your shortlist with reasons quoted from your profile. Free with GitHub sign-in; a run uses about{' '}
              {estimate.toLocaleString('en-IN')} of your daily tokens. Contact details are removed before anything is sent.
            </p>
          </div>
        )}
        {aiState === 'signin' && (
          <p className="note" role="status">Sign in with GitHub for a free AI run; your keyword matches stay as they are. <a href="/auth/github">Sign in with GitHub</a></p>
        )}
        {aiState === 'allowance' && (
          <p className="note" role="status">
            {me?.signedIn && me.tokensLeft > 0
              ? `You have ${me.tokensLeft.toLocaleString('en-IN')} free AI tokens left today, not enough for another run.`
              : "You've used today's free AI tokens."}{' '}
            They refill at {refill}.
          </p>
        )}
        {aiState === 'pool' && <p className="note" role="status">Today's shared free AI pool is used up. It refills at {refill}.</p>}
        {aiState === 'failed' && (
          <p className="note" role="status">The free AI didn't return a usable answer this time. Your keyword matches are unchanged; try again in a minute.</p>
        )}

        {ai ? (
          <>
            <div className="ai-done" role="status">
              {ai.who && <p className="who">{ai.who}</p>}
              <p className="small">
                Ranked by {ai.model} on the free AI pool{ai.removed > 0 && `, after removing ${ai.removed} contact detail${ai.removed > 1 ? 's' : ''}`}.
                Every reason quotes your profile; reasons whose quote we couldn't find there were left out.{' '}
                <button type="button" className="textlink" onClick={() => setPersonal(null)}>Show the keyword ranking</button>
              </p>
            </div>
            <ol className="quests">{aiList.map((m, i) => card(m, i + 1, ai.picks[i]))}</ol>
            {fill.length > 0 && (
              <>
                <div className="divider">
                  <h2>Also matching your profile</h2>
                  <p>Keyword matches the AI didn't rank.</p>
                </div>
                <ol className="quests">{fill.map((m, i) => card(m, aiList.length + i + 1))}</ol>
              </>
            )}
          </>
        ) : (
          <>
            <ol className="quests">{matched.map((m, i) => card(m, i + 1))}</ol>
            {explore.length > 0 && (
              <>
                <div className="divider">
                  <h2>Explore more</h2>
                  <p>These fit your settings but share no terms with your profile.</p>
                </div>
                <ol className="quests">{explore.map((m, i) => card(m, matched.length + i + 1))}</ol>
              </>
            )}
          </>
        )}
      </section>
    </div>
  )
}
