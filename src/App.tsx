// The flow: a profile in, then your 10. Matching runs in the browser; signing in only unlocks the free AI allowance.
import { useEffect, useRef, useState } from 'react'
import type { Quest } from './quest.ts'
import { Intake } from './Intake.tsx'
import { Results, SAVED_AI, type Profile } from './Results.tsx'
import { SAVED_KIT, SAVED_MESSAGE, SAVED_VIEW } from './saved.ts'
import { REPO } from './QuestCard.tsx'
import { Account, useMe, useSignInNotice } from './account.tsx'
import { sharedBy, sharedIds } from './share.ts'
import { Shared } from './Shared.tsx'
import { Sprint } from './Sprint.tsx'

const sprintOf = (hash: string) => /^#sprint=([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(hash)?.[1] ?? null

// E37: the profile survives the sign-in round trip and a reload, in this tab only; it never leaves the device.
const SAVED = 'sq_profile'
const saved = (): Profile | null => {
  try { return JSON.parse(sessionStorage.getItem(SAVED) ?? 'null') } catch { return null }
}

export default function App() {
  const [quests, setQuests] = useState<Quest[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(saved)
  const [shared, setShared] = useState(() => sharedIds(location.hash))
  const [sprint, setSprint] = useState(() => sprintOf(location.hash))
  // Back from a sprint returns to the same place in the list, which stays mounted underneath it.
  const onSprint = useRef(sprint)
  const listY = useRef(0)
  const own = () => {
    history.replaceState(null, '', location.pathname)
    onSprint.current = null
    listY.current = 0
    setShared(null)
    setSprint(null)
    scrollTo(0, 0)
  }
  useEffect(() => {
    if (!sprint && listY.current) scrollTo(0, listY.current)
  }, [sprint])
  // Opening another shared link, or a quest's sprint, in this tab changes only the hash.
  useEffect(() => {
    const read = () => {
      const ids = sharedIds(location.hash)
      const s = sprintOf(location.hash)
      if (s && !onSprint.current) listY.current = scrollY
      onSprint.current = s
      setShared(ids)
      setSprint(s)
      if (ids || s) scrollTo(0, 0)
    }
    addEventListener('hashchange', read)
    return () => removeEventListener('hashchange', read)
  }, [])
  useEffect(() => {
    try {
      if (profile) sessionStorage.setItem(SAVED, JSON.stringify(profile))
      else for (const k of [SAVED, SAVED_AI, SAVED_KIT, SAVED_MESSAGE, SAVED_VIEW]) sessionStorage.removeItem(k) // Start over forgets the AI answers too
    } catch { /* private mode */ }
  }, [profile])
  const [me, setMe] = useMe()
  const notice = useSignInNotice()
  // shortcut: one catalog.json with every field (~9 KB a quest); split into a match index and per-quest files past ~1 MB
  useEffect(() => {
    fetch('/catalog.json').then(r => (r.ok ? r.json() : Promise.reject(r.status))).then(setQuests, () => setFailed(true))
  }, [])
  const reset = () => { setProfile(null); own() }
  const sprintQuest = sprint ? quests?.find(q => q.id === sprint) : undefined

  return (
    <>
      <header className="top">
        <a className="brand" href="/" onClick={e => { e.preventDefault(); reset() }}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="1" y="1" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" /><rect x="4" y="8" width="10" height="4" rx="1" className="brand-mark" /></svg>
          SideQuest
        </a>
        <nav className="nav">
          <a href={`${REPO}/tree/main/quests`}>Quest library</a>
          <a className="repo" href={REPO}>Source</a>
          <Account me={me} onChange={setMe} />
        </nav>
      </header>

      <main>
        {notice && <p className="note page-note" role="status">{notice}</p>}
        {failed && <p className="note page-note" role="alert">The quest library didn't load. Reload the page to try again.</p>}
        {sprint && !quests && !failed && <p className="note page-note">Loading the quest library…</p>}
        {sprint && quests && (sprintQuest
          ? <Sprint q={sprintQuest} onBack={() => (history.length > 1 ? history.back() : own())} />
          : <p className="note page-note">That quest isn't in the library any more. <button type="button" className="textlink" onClick={own}>See your quests</button></p>)}
        <div hidden={!!sprint}>
          {shared && quests && <Shared quests={shared.flatMap(id => quests.find(q => q.id === id) ?? [])} by={sharedBy(location.hash)} onOwn={own} />}
          {!shared && !profile && <Intake quests={quests} onProfile={p => { setProfile(p); scrollTo(0, 0) }} />}
          {!shared && profile && (quests
            ? <Results quests={quests} profile={profile} onReset={reset} me={me} onMe={setMe} />
            : <p className="note page-note">Loading the quest library…</p>)}
        </div>
      </main>

      <footer className="foot">
        <p>Inspired by an idea discussed on Figuring Out (FO602). Not affiliated with Outskill, GrowthSchool or Find My 10.</p>
        <p>Prices are estimates and the evidence is dated. This is not financial advice, so check the figures before you spend money.</p>
        <p>Quests: <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Code: MIT · <a href={REPO}>Source on GitHub</a> · <a href={`${REPO}/blob/main/PRIVACY.md`}>Privacy</a></p>
      </footer>
    </>
  )
}
