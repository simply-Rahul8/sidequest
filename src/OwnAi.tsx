// Your own AI (E32-E39): a Claude, OpenAI or Gemini key used from this tab, or the prompt pasted into any chatbot. The
// panel runs a task, either personalizing the 10 or one quest's launch kit (src/LaunchKit.tsx), and each task brings its check.
import { useEffect, useId, useRef, useState } from 'react'
import { prepare, trim } from './ai.ts'
import { check, readReply, type Checked } from './check.ts'
import { SCHEMA, pasteable, prompt, type Brief } from './prompt.ts'
import { PROVIDERS, RUN_LIMIT_MS, cost, detect, keyOf, runWithKey, type KeyError } from './providers.ts'
import { CopyButton, Segmented } from './ui.tsx'

export type OwnMode = 'key' | 'paste'
export type Via = 'free' | OwnMode
export type AiTask<T> = {
  messages: { role: string; content: string }[]
  pasted: string
  schema: object
  name: string
  out: number // answer tokens to expect, for the price (E36)
  stream?: boolean // long answers stream and show progress (E37)
  run: [idle: string, busy: string]
  shape: string // a hint in the reply box
  stale: string // said when a pasted answer belongs to another prompt
  read: (raw: string, pasted: boolean) => T | 'stale' | null
}

const SAYS: Record<KeyError, (provider: string, model: string) => string> = {
  key: p => `${p} didn't accept that key. Check that you copied all of it.`,
  credit: p => `Your ${p} account has no API credit left. Add some in its console, or use another provider.`,
  rate: p => `${p} is limiting requests on this key. Wait a minute, or use another provider.`,
  model: (_, m) => `This key can't use ${m}. Pick another model.`,
  busy: p => `${p} is busy. Try again in a minute, or use another provider.`,
  declined: (_, m) => `${m} declined this one. Try another model or provider.`,
  cut: () => 'The answer was cut off before it finished. Try again.',
  network: p => `Couldn't reach ${p}. Check your connection, or an extension that blocks requests.`,
  slow: p => `${p} hadn't answered after ${RUN_LIMIT_MS / 60_000} minutes, so the run was stopped. Try again, or another model.`,
  stopped: p => `Stopped. ${p} may still charge for this run.`,
  other: p => `${p} couldn't run this request.`,
}
const usd = (x: number) => (x < 0.01 ? 'under $0.01' : `about $${x.toFixed(2)}`)
const clock = (secs: number) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`
const SLOW_NOTE_SECS = 60
// E32: the key lives in this tab's memory only, shared by the panels until the tab closes; never stored, never sent to SideQuest.
let tabKey = ''
// E39: a pasted prompt stays within 15,000 characters, so a long profile gives up its middle first.
export const PASTE_MAX = 15000
export const withinPaste = (sent: string, build: (profile: string) => string) => build(trim(sent, Math.max(4000, PASTE_MAX - build('').length)))
export const pastePrompt = (sent: string, quests: Brief[]) => withinPaste(sent, s => pasteable(s, quests))

export function personalizeTask(text: string, quests: Brief[]): AiTask<Checked> & { removed: number } {
  const { sent, removed } = prepare(text)
  const ids = quests.map(q => q.id)
  return {
    messages: prompt(sent, quests),
    pasted: pastePrompt(sent, quests),
    schema: SCHEMA,
    name: 'side_quests',
    out: 3000,
    run: ['Personalize with my key', 'Personalizing…'],
    shape: '{"tag": …, "who": …, "picks": […]}',
    stale: 'That answer is for an earlier prompt, and your profile or settings have changed since. Copy the prompt again.',
    read: (raw, pasted) => {
      const c = pasted ? readReply(raw, ids, sent) : check(raw, ids, sent)
      return c === 'stale' || c?.picks.length ? c : null
    },
    removed,
  }
}

export function OwnAi<T>({ mode, onMode, task, onDone }: {
  mode: OwnMode
  onMode: (m: OwnMode | null) => void
  task: AiTask<T>
  onDone: (result: T, model: string, via: OwnMode) => void
}) {
  const [apiKey, setApiKey] = useState(tabKey)
  const [modelId, setModelId] = useState('')
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [chars, setChars] = useState(0)
  const [error, setError] = useState('')
  // The run's clock, from timestamps so a throttled background tab still shows the right time when it comes back.
  const [started, setStarted] = useState(0)
  const [now, setNow] = useState(0)
  const stop = useRef<AbortController | null>(null)
  useEffect(() => {
    if (!busy) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [busy])
  const secs = busy ? Math.max(0, Math.floor((now - started) / 1000)) : 0
  const id = useId() // a personalize panel and kit panels can be open together, each with its own radio group
  const key = keyOf(apiKey)
  const provider = detect(key)
  const name = provider ? PROVIDERS[provider].name : ''
  const models = provider ? PROVIDERS[provider].models : []
  const model = models.find(m => m.id === modelId) ?? models[0]
  const size = task.messages.reduce((n, m) => n + m.content.length, 0)

  async function run() {
    if (!provider || !model) return
    const t = Date.now()
    setStarted(t)
    setNow(t)
    setBusy(true)
    setError('')
    setChars(0)
    stop.current = new AbortController()
    const out = await runWithKey(provider, model.id, key, task.messages,
      { schema: task.schema, name: task.name, onProgress: task.stream ? setChars : undefined, signal: stop.current.signal })
    setBusy(false)
    if (!out.ok) return setError(SAYS[out.error](name, model.label) + (out.error === 'other' && out.detail ? ` It said: ${out.detail}` : ''))
    const r = task.read(out.result, false)
    if (!r || r === 'stale') return setError(`${model.label}'s answer couldn't be used. Try again, or another model.`)
    onDone(r, model.label, 'key')
  }

  function use() {
    const r = task.read(reply, true)
    if (r === 'stale') return setError(task.stale)
    if (!r) return setError("There's no usable answer in that. Paste the chatbot's whole reply.")
    onDone(r, '', 'paste')
  }

  return (
    <section className="own-ai" aria-label="Use your own AI">
      <div className="own-head">
        <Segmented<OwnMode> label="Use your own AI" name={`own-mode-${id}`} value={mode} onChange={m => { onMode(m); setError('') }}
          options={[['key', 'Your API key'], ['paste', 'Any chatbot']]} />
        <button type="button" className="textlink quiet" onClick={() => onMode(null)}>Close</button>
      </div>

      {mode === 'key' ? (
        <>
          <label className="own-field">
            <span>Claude, OpenAI or Gemini API key</span>
            <input className="field" type="password" autoComplete="off" spellCheck={false} value={apiKey} placeholder="sk-ant-…, sk-…, AIza… or AQ.…"
              onChange={e => { tabKey = e.target.value; setApiKey(e.target.value); setError('') }} />
            <small>
              {apiKey.trim() && !provider
                ? "That doesn't look like a Claude (sk-ant-), OpenAI (sk-) or Gemini (AIza or AQ.) key."
                : 'It stays in this tab until you close it and goes only to that provider, never to SideQuest.'}
            </small>
          </label>
          {model && (
            <label className="own-field">
              <span>{name} model</span>
              <select className="field" value={model.id} onChange={e => setModelId(e.target.value)}>
                {models.map(m => <option key={m.id} value={m.id}>{m.label}, {usd(cost(m, size, task.out))} a run</option>)}
              </select>
            </label>
          )}
          {provider === 'google' && (
            <p className="small">On Gemini's free tier, Google may use what you send to improve its products, so leave out anything sensitive or use a paid key.</p>
          )}
          <div className="own-actions">
            <button type="button" className="secondary" onClick={run} disabled={!model || busy}>
              {busy ? `${chars ? `${task.run[1]} about ${Math.round(chars / 6).toLocaleString('en-IN')} words so far` : task.run[1]} ${clock(secs)}` : task.run[0]}
            </button>
            {busy && <button type="button" className="textlink" onClick={() => stop.current?.abort()}>Stop</button>}
            <p className="small" role="status">
              {busy && secs >= SLOW_NOTE_SECS
                ? `Busy providers can take several minutes. Wait, or stop and try another model. It gives up after ${RUN_LIMIT_MS / 60_000} minutes.`
                : `Your profile goes to ${name || 'the provider'} too, with contact details removed.`}
            </p>
          </div>
        </>
      ) : (
        <>
          <ol className="own-steps">
            <li>
              <span>Copy the prompt into ChatGPT, Claude, Gemini or any chatbot.</span>
              <CopyButton text={task.pasted} label="Copy the prompt" />
              <details className="own-prompt">
                <summary>Show the prompt</summary>
                <textarea className="field" rows={6} readOnly value={task.pasted} aria-label="The prompt" onFocus={e => e.currentTarget.select()} />
              </details>
            </li>
            <li>
              <span>Paste its whole reply here.</span>
              <textarea className="field" rows={5} value={reply} aria-label="The chatbot's reply" placeholder={task.shape}
                onChange={e => { setReply(e.target.value); setError('') }} />
            </li>
          </ol>
          <div className="own-actions">
            <button type="button" className="secondary" onClick={use} disabled={!reply.trim()}>Use this answer</button>
            <p className="small">Nothing is sent from this page. Contact details are already removed from the prompt.</p>
          </div>
        </>
      )}
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  )
}
