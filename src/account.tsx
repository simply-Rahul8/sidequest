// Sign-in and the free AI allowance, in the header. Everything else works signed out (E31).
import { Fragment, useEffect, useState } from 'react'
import { Icon } from './ui.tsx'
import { REPO } from './QuestCard.tsx'

type SignInWith = 'google' | 'github'
// signIn lists the sign-ins set up on this address; empty switches sign-in off.
export type Me = { ai: boolean; signIn: SignInWith[] } & (
  | { signedIn: false }
  | { signedIn: true; quota: number; tokensLeft: number; refillsAt: string }
)
const NAME: Record<SignInWith, string> = { google: 'Google', github: 'GitHub' }

const NOTICE: Record<string, string> = {
  cancelled: 'Sign-in was cancelled.',
  expired: 'That sign-in took too long or was opened twice. Try again.',
  failed: "The sign-in wasn't confirmed. Try again in a minute.",
  unavailable: "Sign-in isn't set up on this address.",
}

// null while loading, or when no Worker answers (plain `npm run dev`), so the header shows nothing.
export function useMe() {
  const [me, setMe] = useState<Me | null>(null)
  useEffect(() => {
    fetch('/api/me').then(r => (r.headers.get('Content-Type')?.includes('json') ? r.json() : null)).then(setMe, () => setMe(null))
  }, [])
  return [me, setMe] as const
}

// The ?signin= reason left by the Worker after a failed sign-in, read once and cleared from the address bar.
export function useSignInNotice(): string {
  const [notice] = useState(() => NOTICE[new URLSearchParams(location.search).get('signin') ?? ''] ?? '')
  useEffect(() => { if (location.search.includes('signin=')) history.replaceState(null, '', location.pathname) }, [])
  return notice
}

const tokens = (n: number) => n.toLocaleString('en-IN')

// "Sign in with Google or GitHub", each name a link, for the notes that offer a free run.
export const SignInLinks = ({ me }: { me?: Me | null }) =>
  (me?.signIn ?? []).map((p, i) => <Fragment key={p}>{i ? ' or ' : 'Sign in with '}<a href={`/auth/${p}`}>{NAME[p]}</a></Fragment>)

export function Account({ me, onChange }: { me: Me | null; onChange: (me: Me) => void }) {
  const [confirming, setConfirming] = useState(false)
  if (!me) return null
  // Sign-in only unlocks the free AI, so it is offered only while the free AI is on.
  const privacy = <p className="small">We keep a scrambled ID and today's token count, nothing else. <a href={`${REPO}/blob/main/PRIVACY.md`}>Privacy</a></p>
  if (!me.signedIn) {
    return me.signIn.length > 0 && me.ai ? (
      <>
        <button type="button" className="signin" popoverTarget="account-menu">Sign in</button>
        <div id="account-menu" className="account-menu" popover="auto">
          <p>Sign in for free AI runs every day.</p>
          {privacy}
          <div className="actions">{me.signIn.map(p => <a key={p} href={`/auth/${p}`}>Continue with {NAME[p]}</a>)}</div>
        </div>
      </>
    ) : null
  }
  const post = (path: string) =>
    fetch(path, { method: 'POST' }).then(r => r.ok && onChange({ signedIn: false, signIn: me.signIn, ai: me.ai }), () => {})
  const refill = new Date(me.refillsAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  return (
    <>
      <button type="button" className="account-btn" popoverTarget="account-menu">
        {tokens(me.tokensLeft)} free AI tokens <Icon name="chevron" />
      </button>
      <div id="account-menu" className="account-menu" popover="auto">
        <p>Signed in. {tokens(me.tokensLeft)} of {tokens(me.quota)} free AI tokens left today; they refill at {refill}.</p>
        {privacy}
        {confirming ? (
          <div className="actions">
            <p className="small">This deletes your token counts and signs you out.</p>
            <button type="button" className="danger" onClick={() => post('/api/me/delete')}>Delete</button>
            <button type="button" className="textlink" onClick={() => setConfirming(false)}>Keep</button>
          </div>
        ) : (
          <div className="actions">
            <button type="button" className="textlink" onClick={() => post('/auth/logout')}>Sign out</button>
            <button type="button" className="textlink quiet" onClick={() => setConfirming(true)}>Delete my data</button>
          </div>
        )}
      </div>
    </>
  )
}
