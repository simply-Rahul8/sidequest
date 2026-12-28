// A quest's launch kit, at the end of its playbook (roadmap step 6). It's a long answer, so it runs on the member's own
// AI or any chatbot, never the free pool, and streams (E37). A finished kit stays in this tab, per quest, until Start over.
import { Fragment, useState } from 'react'
import { prepare } from './ai.ts'
import { money, PER, type Market } from './format.ts'
import { KIT_SCHEMA, checkKit, kitMarkdown, kitPasteable, kitPrompt, kitTag, readKit, tiers, type Kit } from './kit.ts'
import { OwnAi, withinPaste, type AiTask, type OwnMode } from './OwnAi.tsx'
import type { Quest } from './quest.ts'
import { CopyButton } from './ui.tsx'

export const SAVED_KIT = 'sq_kit'
type Saved = { market: Market; kit: Kit; model: string; via: OwnMode }
const savedKits = (): Record<string, Saved> => {
  try { return JSON.parse(sessionStorage.getItem(SAVED_KIT) ?? '{}') ?? {} } catch { return {} }
}

function kitTask(q: Quest, market: Market, text: string): AiTask<Kit> {
  const { sent } = prepare(text)
  const messages = kitPrompt(sent, q, market)
  const prices = tiers(q, market)
  return {
    messages,
    pasted: withinPaste(sent, s => kitPasteable(s, q, market)),
    schema: KIT_SCHEMA,
    name: 'launch_kit',
    out: 6000,
    stream: true,
    run: ['Write my launch kit', 'Writing…'],
    shape: '{"tag": …, "plan": […], "messages": […], "landing": {…}, "pricing": […]}',
    stale: "That answer is for another quest or market. Copy this quest's prompt again.",
    read: (raw, pasted) => (pasted ? readKit(raw, kitTag(q, market), messages[1].content, prices) : checkKit(raw, messages[1].content, prices)),
  }
}

export function LaunchKit({ q, market, text }: { q: Quest; market: Market; text: string }) {
  // Checked when read back, like the saved ranking (E80): only this page writes it, but a tab can outlive an update.
  const [made, setMade] = useState<Saved | null>(() => {
    const s = savedKits()[q.id]
    const k = s?.kit
    return [k?.plan, k?.messages, k?.pricing, k?.unchecked, k?.landing?.benefits, k?.landing?.steps, k?.landing?.faq].every(Array.isArray) ? s : null
  })
  const [mode, setMode] = useState<OwnMode | null>(null)
  const kit = made?.market === market ? made : null
  function done(k: Kit, model: string, via: OwnMode) {
    const s = { market, kit: k, model, via }
    setMade(s)
    setMode(null)
    try { sessionStorage.setItem(SAVED_KIT, JSON.stringify({ ...savedKits(), [q.id]: s })) } catch { /* private mode */ }
  }
  const open = (m: OwnMode, label: string) => <button type="button" className="textlink" onClick={() => setMode(m)}>{label}</button>

  return (
    <section className="kit">
      <h3>Launch kit</h3>
      {!kit && (
        <p>
          A 30-day plan, five first messages, landing-page words and price tiers for this quest, written from your profile. It's a
          long answer, so it runs on {open('key', 'your own key')} or {open('paste', 'any chatbot')}, not on the free AI pool.
        </p>
      )}
      {mode && <OwnAi mode={mode} onMode={setMode} task={kitTask(q, market, text)} onDone={done} />}
      {kit && <KitView q={q} market={market} s={kit} onAgain={() => setMode('key')} />}
    </section>
  )
}

function KitView({ q, market, s, onAgain }: { q: Quest; market: Market; s: Saved; onAgain: () => void }) {
  const { plan, messages, landing: l, pricing, unchecked } = s.kit
  const per = PER[q.price[market]!.unit]
  return (
    <div className="kit-body">
      <div className="kit-meta">
        <p className="small">
          {s.via === 'paste' ? "Written from your chatbot's answer." : `Written by ${s.model} with your key.`} The prices are the quest's. Read
          each message before you send it.
        </p>
        <span className="kit-actions">
          <CopyButton text={kitMarkdown(q, market, s.kit)} label="Copy the whole kit" />
          <button type="button" className="textlink" onClick={onAgain}>Write it again</button>
        </span>
      </div>
      {unchecked.length > 0 && (
        <p className="note">Check these figures before you use them. They aren't in the quest or your profile: {unchecked.join(', ')}.</p>
      )}

      <p className="label">30-day plan</p>
      <ol className="kit-weeks">
        {plan.map(w => (
          <li key={w.week}>
            <span>Week {w.week}</span>
            <strong>{w.goal}</strong>
            <ul>{w.tasks.map(t => <li key={t}>{t}</li>)}</ul>
          </li>
        ))}
      </ol>

      <p className="label">First messages</p>
      {messages.map((m, i) => (
        <div className="message" key={i}>
          {(m.to || m.channel) && <p className="label">{[m.to, m.channel].filter(Boolean).join(' · ')}</p>}
          <p className="kit-text">{m.text}</p>
          <CopyButton text={m.text} />
        </div>
      ))}

      <p className="label">Landing page</p>
      <div className="kit-landing">
        {l.headline && <p className="kit-headline">{l.headline}</p>}
        {l.subhead && <p>{l.subhead}</p>}
        {l.benefits.length > 0 && <ul>{l.benefits.map(b => <li key={b}>{b}</li>)}</ul>}
        {l.steps.length > 0 && <ol>{l.steps.map(x => <li key={x}>{x}</li>)}</ol>}
        {l.offer && <p><strong>Offer: </strong>{l.offer}</p>}
        {l.cta && <p><strong>Button: </strong>{l.cta}</p>}
        {l.faq.length > 0 && <dl>{l.faq.map(f => <Fragment key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></Fragment>)}</dl>}
      </div>

      <p className="label">Pricing</p>
      <div className="kit-tiers">
        {pricing.map((t, i) => (
          <div key={i}>
            <p className="kit-tier">{t.name}<span>{money(market, t.price)} {per}</span></p>
            {t.for && <p className="small">{t.for}</p>}
            {t.includes.length > 0 && <ul>{t.includes.map(x => <li key={x}>{x}</li>)}</ul>}
          </div>
        ))}
      </div>
    </div>
  )
}
