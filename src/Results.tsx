// Your 10: settings and the text we read on one side, the quests on the other, re-ranked as either changes (U9, E13-E15, E71).
// "Personalize with AI" re-ranks the shortlist on the free pool and adds reasons quoted from the profile.
import { Fragment, useEffect, useMemo, useState } from 'react'
import { guessLevel, guessRegion, kinds, marks, pick, rank, reach, shortlist as ordered, variants, type Buyer, type Chips, type Kind, type Match } from './match.ts'
import { fetchModel, questVectors, similarities, type Model } from './embed.ts'
import { BUYER_TAGS, type Quest } from './quest.ts'
import { BUYER_WORDS } from './synonyms.ts'
import { IST, nonLatinShare } from './format.ts'
import { personalize, type AiError } from './ai.ts'
import { check, type AiPick, type Checked } from './check.ts'
import { OwnAi, personalizeTask, type OwnMode, type Via } from './OwnAi.tsx'
import { ShareTen } from './ShareTen.tsx'
import type { Me } from './account.tsx'
import { Excerpt, QuestCard, REPO } from './QuestCard.tsx'
import { readView, saveView } from './saved.ts'
import { Icon, Questions, Segmented, narrow } from './ui.tsx'

// `reach` is the answer to "Which kinds of businesses do you know people in?", kept apart for buyer matching (U8).
export type Profile = { text: string; source: 'pdf' | 'export' | 'paste' | 'ask'; reach?: string }

const LEVEL = { 1: 'No-code', 2: 'Automations', 3: 'Code' }
const KIND: Record<Kind, string> = { industries: 'Industries', roles: 'Roles', skills: 'Skills and tools' }
const flip = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter(y => y !== x) : [...list, x])
const SOURCE = { pdf: 'From your PDF', export: 'From your data export', paste: 'Pasted text', ask: 'Your answers' }
const RELAXED: Record<string, (c: Chips) => string> = {
  hours: c => `fit ${c.hours} hours a week`,
  budget: c => `start under $${c.budget_usd}`,
  region: () => 'sell outside India',
  keep_job: () => 'can start while you keep your job',
  sell_to: c => (c.sell_to === 'people' ? 'sell to people' : 'sell to businesses'),
  offer: c => (c.offer === 'product' ? 'are products' : 'are services'),
}

type Personal = { key: string; who: string; picks: AiPick[]; model: string; removed: number; via?: Via }
// E40: a paid AI ranking stays in this tab, so a reload or a look at the keyword ranking doesn't cost another run.
export const SAVED_AI = 'sq_ai'
const savedAi = (): Personal | null => {
  try {
    const p = JSON.parse(sessionStorage.getItem(SAVED_AI) ?? 'null')
    return Array.isArray(p?.picks) && p.picks.every((x: AiPick) => typeof x?.id === 'string' && Array.isArray(x.why)) ? p : null
  } catch { return null }
}

export function Results({ quests, profile, onReset, me, onMe }: {
  quests: Quest[]; profile: Profile; onReset: () => void; me: Me | null; onMe: (me: Me) => void
}) {
  // The view comes back after a reload in this tab (E80), so an AI ranking made for it still matches.
  const [view] = useState(() => readView(profile.text))
  const [own, setOwn] = useState(view.own ?? profile.text)
  const [editing, setEditing] = useState(false)
  const [extra, setExtra] = useState(view.extra ?? ['', '', ''])
  const [chosen, setChosen] = useState<Chips>(view.chosen ?? {})
  // Review edits (U9): terms turned off or added, and buyers added or turned off.
  const [off, setOff] = useState<string[]>(view.off ?? [])
  const [added, setAdded] = useState<string[]>(view.added ?? [])
  const [buyerAdd, setBuyerAdd] = useState<Buyer[]>(view.buyerAdd ?? [])
  const [buyerOff, setBuyerOff] = useState<Buyer[]>(view.buyerOff ?? [])
  useEffect(() => saveView(profile.text, { own, extra, chosen, off, added, buyerAdd, buyerOff }), [profile.text, own, extra, chosen, off, added, buyerAdd, buyerOff])
  const [draft, setDraft] = useState('')
  const [miss, setMiss] = useState('')
  // The third answer names buyers, not the member's background, so it feeds `buyers` below instead of the text.
  const text = [own, extra[0], extra[1], ...added].filter(s => s.trim()).join('\n')
  // Guesses follow the text until the member picks a value themselves.
  const chips: Chips = { level: guessLevel(text), region: guessRegion(text) === 'IN' || IST ? 'IN' : 'global', ...chosen }
  const region = chips.region ?? 'IN'
  // Buyers come only from the answer about who they know and the chips, never from the profile at large (U8).
  const answered = useMemo(() => reach([profile.reach ?? '', extra[2]].join('\n')), [profile.reach, extra])
  const shownBuyers = useMemo(() => [...new Set([...answered, ...buyerAdd])], [answered, buyerAdd])
  const buyers = useMemo(() => shownBuyers.filter(t => !buyerOff.includes(t)), [shownBuyers, buyerOff])
  // Similarity breaks ties and orders the AI shortlist once the 4 MB model has loaded; until then, or if it fails, keywords alone.
  const [model, setModel] = useState<Model | null>(null)
  useEffect(() => { fetchModel().then(setModel, () => {}) }, [])
  const vectors = useMemo(() => (model ? questVectors(model, quests) : undefined), [model, quests])
  const sims = useMemo(() => (model && vectors ? similarities(model, text, vectors) : undefined), [model, vectors, text])
  const ranked = useMemo(() => rank(text, quests, { drop: off, buyers, sims }), [text, quests, off, buyers, sims])
  const { picks, relaxed, pool } = pick(ranked, chips)
  const matched = picks.filter(m => m.score > 0)
  const explore = picks.filter(m => m.score === 0)
  const terms = [...new Set(matched.flatMap(m => m.matched))]
  const kind = useMemo(() => kinds(quests), [quests])
  // Every phrase a member can add, mapped to the term it stands for.
  const vocab = useMemo(() => new Map([...kind.keys()].flatMap(t => variants(t).map(v => [v, t] as const))), [kind])
  const seen = [...new Set([...ranked.flatMap(m => m.matched), ...off])]
  // Chips show each term as the profile wrote it ("PF", not "provident fund"), like the marks in the excerpt.
  const written = new Map(seen.map(t => [t, marks(text, [t]).find(r => r.hit)?.text ?? t]))
  function addTerm() {
    const t = vocab.get(draft.trim().toLowerCase())
    if (!t) return setMiss(draft.trim())
    take(t)
  }
  function take(t: string) {
    setOff(o => o.filter(x => x !== t))
    if (!seen.includes(t)) setAdded(a => [...a, t])
    setDraft('')
    setMiss('')
  }
  // A word that's only part of some terms ("payroll") offers those terms, instead of saying no quest uses it.
  const near = miss.length >= 3 ? [...new Set([...vocab].filter(([v]) => v.includes(miss.toLowerCase())).map(([, t]) => t))].sort().slice(0, 4) : []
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
  const card = (m: Match, n: number, ai?: AiPick) => <QuestCard key={m.quest.id} m={m} n={n} region={region} text={text} ai={ai} me={me} onMe={onMe} />

  // A personalized list belongs to the text and settings it was made from; change either and the keyword list returns.
  const [personal, setPersonal] = useState<Personal | null>(savedAi)
  const [keywordView, setKeywordView] = useState(false)
  const [rerun, setRerun] = useState(false)
  const [ownAi, setOwnAi] = useState<OwnMode | null>(null)
  const [sharing, setSharing] = useState(false)
  const [aiState, setAiState] = useState<'' | 'running' | AiError>('')
  const key = JSON.stringify([text, chips, [...off].sort(), [...buyers].sort()]) // sorted: the same edits in another order match
  const made = personal?.key === key ? personal : null
  const ai = keywordView ? null : made
  const canAi = !!me?.ai && (me.signedIn || me.signInEnabled)
  const refill = me?.signedIn ? new Date(me.refillsAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '5:30 AM'
  const estimate = Math.round(((Math.min(text.length, 8000) + 20 * 220 + 900) / 3 + 1500) / 100) * 100

  // Every AI path re-ranks the same shortlist: the ten shown, then the next best by keywords and similarity, 20 at most.
  const shortlist = ordered(picks, pool).slice(0, 20)
  const ownTask = ownAi ? personalizeTask(text, shortlist) : null
  function finish(c: Checked, model: string, via: Via, removed: number) {
    const result = { key, who: c.who, picks: c.picks, model, removed, via }
    setPersonal(result)
    try { sessionStorage.setItem(SAVED_AI, JSON.stringify(result)) } catch { /* private mode */ }
    setKeywordView(false)
    setRerun(false)
    setOwnAi(null)
    setAiState('')
  }

  async function runAi() {
    if (!me?.signedIn) return setAiState('signin')
    setAiState('running')
    const out = await personalize(text, shortlist.map(q => q.id))
    if (!out.ok) return setAiState(out.error)
    onMe({ ...me, tokensLeft: out.tokensLeft })
    const checked = check(out.result, out.candidates, out.sent)
    if (!checked?.picks.length) return setAiState('failed')
    finish(checked, out.model.split('/').pop() ?? out.model, 'free', out.removed)
  }
  const yourKey = <button type="button" className="textlink" onClick={() => setOwnAi('key')}>your own key</button>
  const anyChatbot = <button type="button" className="textlink" onClick={() => setOwnAi('paste')}>any chatbot</button>

  const byId = new Map(ranked.map(m => [m.quest.id, m]))
  // A ranking saved before a catalog update can name a quest that is gone, so unknown ids are skipped.
  const aiList = (ai?.picks ?? []).flatMap(p => {
    const m = byId.get(p.id)
    return m ? [{ m: { ...m, stretch: m.quest.level > (chips.level ?? 1) }, p }] : []
  })
  const fill = ai ? picks.filter(m => !ai.picks.some(p => p.id === m.quest.id)).slice(0, Math.max(0, 10 - aiList.length)) : []
  // What's on screen, in order, is what gets shared.
  const shown = ai ? [...aiList.map(x => x.m.quest), ...fill.map(m => m.quest)] : picks.map(m => m.quest)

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
              <Segmented<Chips['sell_to']> label="Sell to" name="sell_to" value={chips.sell_to} onChange={sell_to => set({ sell_to })}
                options={[[undefined, 'Anyone'], ['business', 'Businesses'], ['people', 'People']]} />
              <Segmented<Chips['offer']> label="What you sell" name="offer" value={chips.offer} onChange={offer => set({ offer })}
                options={[[undefined, 'Either'], ['service', 'Services'], ['product', 'Products']]} />
              <Segmented label="Hours you have a week" name="hours" value={chips.hours} onChange={hours => set({ hours })}
                options={[[undefined, 'Any'], [5, '5'], [10, '10'], [20, '20']]} />
              <Segmented label="Budget to start" name="budget" value={chips.budget_usd} onChange={b => set({ budget_usd: b })}
                options={[[undefined, 'Any'], [100, '$100'], [300, '$300'], [500, '$500']]} />
              <label className="check">
                <input type="checkbox" checked={!!chips.keep_job} onChange={e => set({ keep_job: e.target.checked || undefined })} />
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
                <div className="read-as">
                  <p className="small">Turn off anything we read wrong, or add what's missing. The list re-ranks as you go.</p>
                  {(Object.keys(KIND) as Kind[]).map(k => {
                    const ts = seen.filter(t => kind.get(t) === k).sort((a, b) => written.get(a)!.localeCompare(written.get(b)!))
                    return ts.length > 0 && (
                      <div key={k}>
                        <p className="label">{KIND[k]}</p>
                        <div className="chips">
                          {ts.map(t => (
                            <button key={t} type="button" className="chip" aria-pressed={!off.includes(t)} onClick={() => setOff(o => flip(o, t))}>{written.get(t)}</button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                  <div>
                    <p className="label">Buyers you know</p>
                    <div className="chips">
                      {shownBuyers.map(t => (
                        <button key={t} type="button" className="chip" aria-pressed={!buyerOff.includes(t)} onClick={() => setBuyerOff(o => flip(o, t))}>
                          {BUYER_WORDS[t][0]}
                        </button>
                      ))}
                      <select className="chip-add" value="" aria-label="Add buyers you know" onChange={e => setBuyerAdd(a => [...a, e.target.value as Buyer])}>
                        <option value="">{shownBuyers.length ? 'Add more' : 'Add who you know'}</option>
                        {BUYER_TAGS.filter(t => !shownBuyers.includes(t)).map(t => <option key={t} value={t}>{BUYER_WORDS[t][0]}</option>)}
                      </select>
                    </div>
                  </div>
                  <form className="row" onSubmit={e => { e.preventDefault(); addTerm() }}>
                    <input className="field" list="sq-terms" value={draft} onChange={e => { setDraft(e.target.value); setMiss('') }}
                      placeholder="Add what we missed" aria-label="Add a role, industry or skill" />
                    <button className="secondary" disabled={!draft.trim()}>Add</button>
                  </form>
                  <datalist id="sq-terms">{[...kind.keys()].sort().map(t => <option key={t} value={t} />)}</datalist>
                  {miss && (
                    <p className="small" role="status">
                      {near.length ? (
                        <>
                          No quest lists “{miss}” on its own. Try{' '}
                          {near.map((t, i) => (
                            <Fragment key={t}>
                              {i > 0 && (i === near.length - 1 ? ' or ' : ', ')}
                              <button type="button" className="textlink" onClick={() => take(t)}>{t}</button>
                            </Fragment>
                          ))}
                          .
                        </>
                      ) : (
                        <>No quest uses “{miss}” yet. Try a nearby word, or edit the text below.</>
                      )}
                    </p>
                  )}
                </div>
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
            <span className="title-actions">
              <button type="button" className="textlink" onClick={() => setSharing(!sharing)} aria-expanded={sharing}>Share</button>
              <button type="button" className="textlink" onClick={onReset}>Start over</button>
            </span>
          </div>
          <p>Ranked by the roles, industries and skills your profile shares with each quest. Open one for its evidence, costs and first week.</p>
        </header>
        {sharing && <ShareTen ids={shown.map(q => q.id)} titles={shown.map(q => q.title)} onClose={() => setSharing(false)} />}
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

        {made && keywordView && !rerun && (
          <div className="ai-bar">
            <button type="button" className="secondary" onClick={() => setKeywordView(false)}>Show the AI ranking</button>
            <p className="small">You're looking at the keyword ranking. Your AI ranking stays in this tab until you close it.</p>
          </div>
        )}
        {(!made || rerun) && (
          <div className="ai-bar">
            {canAi ? (
              <>
                <button type="button" className="secondary" onClick={runAi} disabled={aiState === 'running'}>
                  {aiState === 'running' ? 'Personalizing…' : 'Personalize with AI'}
                </button>
                <p className="small">
                  Re-ranks your shortlist with reasons quoted from your profile. Free with GitHub sign-in; a run uses about{' '}
                  {estimate.toLocaleString('en-IN')} of your daily tokens. Or use {yourKey} or {anyChatbot}. Contact details are
                  removed before anything is sent.
                </p>
              </>
            ) : (
              <>
                <button type="button" className="secondary" onClick={() => setOwnAi('key')}>Personalize with your AI</button>
                <p className="small">
                  Re-ranks your shortlist with reasons quoted from your profile, using your own Claude, OpenAI or Gemini key, or{' '}
                  {anyChatbot}. Contact details are removed first.
                </p>
              </>
            )}
          </div>
        )}
        {aiState === 'signin' && (
          <p className="note" role="status">
            Sign in with GitHub for a free AI run, or use {yourKey} or {anyChatbot}. Your keyword matches stay as they are.{' '}
            <a href="/auth/github">Sign in with GitHub</a>
          </p>
        )}
        {aiState === 'allowance' && (
          <p className="note" role="status">
            {me?.signedIn && me.tokensLeft > 0
              ? `You have ${me.tokensLeft.toLocaleString('en-IN')} free AI tokens left today, not enough for another run.`
              : "You've used today's free AI tokens."}{' '}
            They refill at {refill}. Until then, use {yourKey} or {anyChatbot}.
          </p>
        )}
        {aiState === 'pool' && (
          <p className="note" role="status">Today's shared free AI pool is used up. It refills at {refill}. Until then, use {yourKey} or {anyChatbot}.</p>
        )}
        {aiState === 'failed' && (
          <p className="note" role="status">
            The free AI didn't return a usable answer this time. Your keyword matches are unchanged; try again in a minute, or use {yourKey} or{' '}
            {anyChatbot}.
          </p>
        )}
        {ownTask && ownAi && <OwnAi mode={ownAi} onMode={setOwnAi} task={ownTask} onDone={(c, model, via) => finish(c, model, via, ownTask.removed)} />}

        {ai ? (
          <>
            <div className="ai-done" role="status">
              {ai.who && <p className="who">{ai.who}</p>}
              <p className="small">
                {ai.via === 'paste' ? "Ranked from your chatbot's answer" : ai.via === 'key' ? `Ranked by ${ai.model} with your key` : `Ranked by ${ai.model} on the free AI pool`}
                {ai.removed > 0 && `, after removing ${ai.removed} contact detail${ai.removed > 1 ? 's' : ''}`}.
                Every reason quotes your profile; reasons whose quote we couldn't find there were left out.{' '}
                <button type="button" className="textlink" onClick={() => setKeywordView(true)}>Show the keyword ranking</button>
                {!rerun && (
                  <>
                    {' · '}
                    <button type="button" className="textlink" onClick={() => setRerun(true)}>Run again</button>
                  </>
                )}
              </p>
            </div>
            <ol className="quests">{aiList.map(({ m, p }, i) => card(m, i + 1, p))}</ol>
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
        {/* After the 10 is where people decide it was worth it, so the one ask for a star lives here (plan: Star strategy). */}
        <p className="star-note">SideQuest is free and open source. If your 10 helped, <a href={REPO}>a star on GitHub</a> helps other people find it.</p>
      </section>
    </div>
  )
}
