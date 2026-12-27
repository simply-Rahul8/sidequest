// Your own AI (E32-E39): a Claude, OpenAI or Gemini key used from this tab, or the prompt pasted into any chatbot.
// Either way the answer goes through the same check as the free run.
import { useState } from 'react'
import { prepare, trim } from './ai.ts'
import { check, readReply, type Checked } from './check.ts'
import { pasteable, prompt, type Brief } from './prompt.ts'
import { PROVIDERS, cost, detect, runWithKey, type KeyError } from './providers.ts'
import { CopyButton, Segmented } from './ui.tsx'

export type OwnMode = 'key' | 'paste'
export type Via = 'free' | OwnMode

const SAYS: Record<KeyError, (provider: string, model: string) => string> = {
  key: p => `${p} didn't accept that key. Check that you copied all of it.`,
  credit: p => `Your ${p} account has no API credit left. Add some in its console, or use another provider.`,
  rate: p => `${p} is limiting requests on this key. Wait a minute, or use another provider.`,
  model: (_, m) => `This key can't use ${m}. Pick another model.`,
  busy: p => `${p} is busy. Try again in a minute, or use another provider.`,
  declined: (_, m) => `${m} declined this one. Try another model or provider.`,
  cut: () => 'The answer was cut off before it finished. Try again.',
  network: p => `Couldn't reach ${p}. Check your connection, or an extension that blocks requests.`,
  other: p => `${p} couldn't run this request.`,
}
const usd = (x: number) => (x < 0.01 ? 'under $0.01' : `about $${x.toFixed(2)}`)
// E39: the pasted prompt stays within 15,000 characters, so a long profile gives up its middle first.
export const PASTE_MAX = 15000
export const pastePrompt = (sent: string, quests: Brief[]) =>
  pasteable(trim(sent, Math.max(4000, PASTE_MAX - pasteable('', quests).length)), quests)

export function OwnAi({ mode, onMode, text, quests, onDone }: {
  mode: OwnMode
  onMode: (m: OwnMode | null) => void
  text: string
  quests: Brief[]
  onDone: (c: Checked, model: string, via: Via, removed: number) => void
}) {
  const [apiKey, setApiKey] = useState('') // E32: this tab's memory only; never stored, never sent to SideQuest
  const [modelId, setModelId] = useState('')
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const { sent, removed } = prepare(text)
  const ids = quests.map(q => q.id)
  const provider = detect(apiKey.trim())
  const name = provider ? PROVIDERS[provider].name : ''
  const models = provider ? PROVIDERS[provider].models : []
  const model = models.find(m => m.id === modelId) ?? models[0]
  const messages = prompt(sent, quests)
  const chars = messages.reduce((n, m) => n + m.content.length, 0)
  const pasted = pastePrompt(sent, quests)

  async function run() {
    if (!provider || !model) return
    setBusy(true)
    setError('')
    const out = await runWithKey(provider, model.id, apiKey.trim(), messages)
    setBusy(false)
    if (!out.ok) return setError(SAYS[out.error](name, model.label) + (out.error === 'other' && out.detail ? ` It said: ${out.detail}` : ''))
    const c = check(out.result, ids, sent)
    if (!c?.picks.length) return setError(`${model.label}'s answer couldn't be used. Try again, or another model.`)
    onDone(c, model.label, 'key', removed)
  }

  function use() {
    const c = readReply(reply, ids, sent)
    if (c === 'stale') return setError('That answer is for an earlier prompt, and your profile or settings have changed since. Copy the prompt again.')
    if (!c) return setError("There's no usable answer in that. Paste the chatbot's whole reply.")
    onDone(c, '', 'paste', removed)
  }

  return (
    <section className="own-ai" aria-label="Use your own AI">
      <div className="own-head">
        <Segmented<OwnMode> label="Use your own AI" name="own-mode" value={mode} onChange={m => { onMode(m); setError('') }}
          options={[['key', 'Your API key'], ['paste', 'Any chatbot']]} />
        <button type="button" className="textlink quiet" onClick={() => onMode(null)}>Close</button>
      </div>

      {mode === 'key' ? (
        <>
          <label className="own-field">
            <span>Claude, OpenAI or Gemini API key</span>
            <input className="field" type="password" autoComplete="off" spellCheck={false} value={apiKey} placeholder="sk-ant-…, sk-… or AIza…"
              onChange={e => { setApiKey(e.target.value); setError('') }} />
            <small>
              {apiKey.trim() && !provider
                ? "That doesn't look like a Claude (sk-ant-), OpenAI (sk-) or Gemini (AIza) key."
                : 'It stays in this tab until you close it and goes only to that provider, never to SideQuest.'}
            </small>
          </label>
          {model && (
            <label className="own-field">
              <span>{name} model</span>
              <select className="field" value={model.id} onChange={e => setModelId(e.target.value)}>
                {models.map(m => <option key={m.id} value={m.id}>{m.label}, {usd(cost(m, chars))} a run</option>)}
              </select>
            </label>
          )}
          {provider === 'google' && (
            <p className="small">On Gemini's free tier, Google may use what you send to improve its products, so leave out anything sensitive or use a paid key.</p>
          )}
          <div className="own-actions">
            <button type="button" className="secondary" onClick={run} disabled={!model || busy}>{busy ? 'Personalizing…' : 'Personalize with my key'}</button>
            <p className="small">Your profile goes to {name || 'the provider'} too, with contact details removed.</p>
          </div>
        </>
      ) : (
        <>
          <ol className="own-steps">
            <li>
              <span>Copy the prompt into ChatGPT, Claude, Gemini or any chatbot.</span>
              <CopyButton text={pasted} label="Copy the prompt" />
              <details className="own-prompt">
                <summary>Show the prompt</summary>
                <textarea className="field" rows={6} readOnly value={pasted} aria-label="The prompt" onFocus={e => e.currentTarget.select()} />
              </details>
            </li>
            <li>
              <span>Paste its whole reply here.</span>
              <textarea className="field" rows={5} value={reply} aria-label="The chatbot's reply" placeholder='{"tag": …, "who": …, "picks": […]}'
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
