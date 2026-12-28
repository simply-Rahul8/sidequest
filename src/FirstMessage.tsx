// A quest's first message, and "Rewrite it for me" (roadmap step 7): the second free AI task, or the member's own AI.
// A rewrite stays in this tab per quest until Start over, like the launch kit.
import { useState, type ReactNode } from 'react'
import { prepare, rewrite, type AiError } from './ai.ts'
import type { Me } from './account.tsx'
import { MESSAGE_SCHEMA, checkMessage, messageBrief, messagePasteable, messagePrompt, messageTag, readMessage, type Rewrite } from './message.ts'
import { OwnAi, withinPaste, type AiTask, type OwnMode, type Via } from './OwnAi.tsx'
import type { Quest } from './quest.ts'
import { SAVED_MESSAGE, loadSaved, save } from './saved.ts'
import { CopyButton } from './ui.tsx'

type Saved = Rewrite & { model: string; via: Via }

function messageTask(q: Quest, text: string): AiTask<Rewrite> {
  const { sent } = prepare(text)
  const b = messageBrief(q)
  const messages = messagePrompt(sent, b)
  return {
    messages,
    pasted: withinPaste(sent, s => messagePasteable(s, b)),
    schema: MESSAGE_SCHEMA,
    name: 'first_message',
    out: 1000,
    run: ['Rewrite with my key', 'Rewriting…'],
    shape: '{"tag": …, "message": "…"}',
    stale: "That answer is for another quest's message. Copy this quest's prompt again.",
    read: (raw, pasted) => (pasted ? readMessage(raw, messageTag(b), messages[1].content) : checkMessage(raw, messages[1].content)),
  }
}

export function FirstMessage({ q, text, me, onMe }: { q: Quest; text: string; me?: Me | null; onMe?: (me: Me) => void }) {
  const [made, setMade] = useState(() => loadSaved<Saved>(SAVED_MESSAGE, q.id, s => typeof s?.message === 'string' && Array.isArray(s.unchecked)))
  const [state, setState] = useState<'' | 'running' | AiError>('')
  const [mode, setMode] = useState<OwnMode | null>(null)
  const free = !!me?.ai && (me.signedIn || me.signInEnabled)
  const refill = me?.signedIn ? new Date(me.refillsAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '5:30 AM'
  const estimate = Math.round(((Math.min(text.length, 8000) + 900) / 3 + 300) / 100) * 100

  function done(r: Rewrite, model: string, via: Via) {
    const s = { ...r, model, via }
    setMade(s)
    setMode(null)
    setState('')
    save(SAVED_MESSAGE, q.id, s)
  }
  async function runFree() {
    if (!me?.signedIn) return setState('signin')
    setState('running')
    const out = await rewrite(text, q.id)
    if (!out.ok) return setState(out.error)
    onMe?.({ ...me, tokensLeft: out.tokensLeft })
    const r = checkMessage(out.result, messagePrompt(out.sent, messageBrief(q))[1].content)
    if (!r) return setState('failed')
    done(r, out.model.split('/').pop() ?? out.model, 'free')
  }
  const own = (m: OwnMode, label: string) => <button type="button" className="textlink" onClick={() => { setMode(m); setState('') }}>{label}</button>
  const alternatives = <>use {own('key', 'your own key')} or {own('paste', 'any chatbot')}</>
  const NOTES: Record<AiError, ReactNode> = {
    signin: <>Sign in with GitHub for a free rewrite, or {alternatives}. <a href="/auth/github">Sign in with GitHub</a></>,
    allowance: <>You don't have enough free AI tokens left today. They refill at {refill}; until then, {alternatives}.</>,
    pool: <>Today's shared free AI pool is used up. It refills at {refill}; until then, {alternatives}.</>,
    failed: <>The free AI didn't return a usable message this time. Try again in a minute, or {alternatives}.</>,
  }
  const running = state === 'running'
  const start = (label: string) => (
    <button type="button" className="textlink" onClick={free ? runFree : () => setMode('key')} disabled={running}>{running ? 'Rewriting…' : label}</button>
  )

  return (
    <>
      <div className="message">
        <p className="label">First message</p>
        <p>{q.opening_line}</p>
        <CopyButton text={q.opening_line} />
      </div>
      {/* A shared 10 has no profile behind it, so nothing to rewrite from. */}
      {text.trim() && !made && !mode && (
        <p className="small">
          {start('Rewrite it for me')} from your profile:{' '}
          {free ? <>free with GitHub sign-in, about {estimate.toLocaleString('en-IN')} of your daily tokens. Or {alternatives}.</> : <>{alternatives}.</>}
        </p>
      )}
      {state && !running && <p className="note" role="status">{NOTES[state]}</p>}
      {mode && <OwnAi mode={mode} onMode={setMode} task={messageTask(q, text)} onDone={done} />}
      {made && (
        <div className="message">
          <p className="label">Your version</p>
          <p className="kit-text">{made.message}</p>
          {made.unchecked.length > 0 && (
            <p className="note">Check these figures before you send it. They aren't in the quest or your profile: {made.unchecked.join(', ')}.</p>
          )}
          <span className="message-actions">
            <CopyButton text={made.message} />
            {start('Rewrite again')}
          </span>
          <p className="small">
            {made.via === 'free' ? `Rewritten by ${made.model} on the free AI pool` : made.via === 'key' ? `Rewritten by ${made.model} with your key` : "Rewritten from your chatbot's answer"}.
            Read it before you send it.
          </p>
        </div>
      )}
    </>
  )
}
