// One quest: the summary people scan, and the whole playbook when it's opened (plan: "What each card shows").
import { Fragment } from 'react'
import { marks, type Match } from './match.ts'
import type { Evidence, Quest } from './quest.ts'
import { BUYER_WORDS } from './synonyms.ts'
import { amountText, dateText, host, marketFor, money, num, paragraphs, priceText, stale, type Market } from './format.ts'
import { CopyButton, Icon } from './ui.tsx'
import type { AiPick } from './check.ts'
import { LaunchKit } from './LaunchKit.tsx'
import { FirstMessage } from './FirstMessage.tsx'
import { Checklist } from './Sprint.tsx'
import { tasks, useProgress } from './plan.ts'
import type { Me } from './account.tsx'

export const REPO = 'https://github.com/simply-Rahul8/sidequest'
const FIELD: Record<Quest['field'], string> = {
  healthcare: 'Healthcare', finance: 'Finance', legal: 'Legal', 'real-estate': 'Real estate', education: 'Education', hr: 'HR',
  marketing: 'Marketing', sales: 'Sales', ecommerce: 'E-commerce', manufacturing: 'Manufacturing', hospitality: 'Hospitality',
  software: 'Software', 'agri-msme': 'Agri and MSME', any: 'Any field',
}
const OFFER: Record<Quest['offer_type'], string> = {
  'setup-consulting': 'Setup service', automation: 'Automation service', 'content-creative': 'Content service',
  'agent-service': 'AI agent service', 'app-saas': 'App', 'info-community': 'Course or community',
}
const KIND: Record<Evidence['kind'], string> = {
  ads: 'Ads', price: 'Prices', search: 'Searches', jobs: 'Job post', reviews: 'Reviews', community: 'Community', news: 'Report',
}
const WORKFLOW = { product: 'In the product', growth: 'For growth', support: 'For support' } as const
const EACH = { month: 'Per customer, per month', year: 'Per customer, per year', project: 'Per project', 'one-time': 'Per customer, one-time' }
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export function Excerpt({ text, terms }: { text: string; terms: string[] }) {
  return <p className="excerpt">{marks(text, terms).map((r, i) => (r.hit ? <mark key={i}>{r.text}</mark> : r.text))}</p>
}

// Matched terms as the profile wrote them: "CBSE", not the quest's "cbse".
const asWritten = (text: string, terms: string[]) => [...new Set(terms.map(t => marks(text, [t]).find(r => r.hit)?.text ?? t))]

type Props = { m: Match; n: number; region: 'IN' | 'global'; text: string; ai?: AiPick; me?: Me | null; onMe?: (me: Me) => void }
const FIT = { strong: 'Strong fit', good: 'Good fit', stretch: 'Stretch' }

export function Summary({ m, n, region, text, ai }: Props) {
  const q = m.quest
  const market = marketFor(q, region)
  const found = asWritten(text, m.matched)
  return (
    <>
      <span className="q-num">{String(n).padStart(2, '0')}</span>
      <span className="q-head">
        <span className="q-title">{q.title}</span>
        <span className="q-pitch">{q.one_liner}</span>
        <span className="q-meta">{FIELD[q.field]} · {OFFER[q.offer_type]} · Level {q.level}</span>
        <span className="q-figs">
          <span>{priceText(market, q.price[market]!)}</span>
          <span>{money('global', q.start_cost_usd)} to start</span>
          <span>{q.hours_min} h a week</span>
        </span>
        {ai && (
          <span className="q-ai">
            <span className="q-fit">{FIT[ai.fit]}</span>
            {ai.why.map(r => <span className="q-reason" key={r.quote}>{r.point}: <q><mark>{r.quote}</mark></q></span>)}
            {ai.tradeoff && <span className="q-watch">Watch out: {ai.tradeoff}</span>}
          </span>
        )}
        {!ai?.why.length && found.length > 0 && (
          <span className="q-why">
            Matched in your profile: {found.map((t, i) => <Fragment key={t}>{i > 0 && ', '}<mark>{t}</mark></Fragment>)}
          </span>
        )}
        {!ai?.why.length && !!m.reach?.length && (
          <span className="q-why">Buyers you know: {m.reach.map(t => BUYER_WORDS[t][0]).join(', ')}</span>
        )}
        {m.stretch && <span className="q-stretch">Stretch quest, one level up. Learn first: {q.learn_first}</span>}
      </span>
    </>
  )
}

export function QuestCard(props: Props) {
  return (
    <li>
      <details className="quest">
        <summary><Summary {...props} /><Icon name="chevron" className="chev" /></summary>
        <Playbook q={props.m.quest} market={marketFor(props.m.quest, props.region)} text={props.text} me={props.me} onMe={props.onMe} />
      </details>
    </li>
  )
}

function Playbook({ q, market, text, me, onMe }: { q: Quest; market: Market; text: string; me?: Me | null; onMe?: (me: Me) => void }) {
  const price = q.price[market]!
  const math = q.math?.[market]
  const sold = price.unit === 'month' || price.unit === 'year' ? 'Customers' : 'Sales a year'
  const progress = useProgress(q.id)
  return (
    <div className="playbook">
      <div className="pb-main">
        <section>
          <h3>The problem</h3>
          <p className="problem">“{q.problem}”</p>
          <p className="buyer"><span>Who pays:</span> {q.buyer}</p>
        </section>

        <section>
          <h3>Evidence</h3>
          <ol className="evidence">
            {q.evidence.map(e => (
              <li key={e.url + e.claim}>
                <p>{e.claim}</p>
                <p className="src">
                  {KIND[e.kind]} · <a href={e.url} {...ext}>{host(e.url)}</a> · checked {dateText(e.checked)}{stale(e) && ' · due a re-check'}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h3>Why it works</h3>
          {paragraphs(q.body).map(p => <p key={p.lead + p.text}>{p.lead && <strong>{p.lead} </strong>}{p.text}</p>)}
          <p className="label">You're a strong fit if</p>
          <ul>{q.fit.strong_if.map(s => <li key={s}>{s}</li>)}</ul>
        </section>

        <section>
          <h3>Validate it this week</h3>
          <Checklist tasks={tasks('validate', q.validate)} progress={progress} />
          <dl>
            <dt>Keep going if</dt><dd>{q.proceed_if.replace(/^keep going if\s+/i, '')}</dd>
            <dt>Stop if</dt><dd>{q.kill_criteria}</dd>
          </dl>
        </section>

        <section>
          <h3>First customers</h3>
          <p>{q.first_customers}</p>
          <FirstMessage q={q} text={text} me={me} onMe={onMe} />
        </section>

        <section>
          <h3>Week one</h3>
          <ol className="days">{q.week_one.map((d, i) => <li key={d}><span>Day {i + 1}</span>{d}</li>)}</ol>
          <p><a href={`#sprint=${q.id}`}>Turn this into a 30-day sprint</a></p>
        </section>

        <section>
          <h3>How to build it</h3>
          <p className="label">Tools</p>
          <ul>{q.build_stack.map(s => <li key={s}>{s}</li>)}</ul>
          <p className="label">Steps, with the guardrails</p>
          <ol>{q.build_steps.map(s => <li key={s}>{s}</li>)}</ol>
          <p><strong>Learn first: </strong>{q.learn_first}</p>
        </section>

        <section>
          <h3>Launch and grow</h3>
          <p className="label">Where to find buyers</p>
          <ul>{q.launch_channels.map(s => <li key={s}>{s}</li>)}</ul>
          <p className="label">Content that sells it</p>
          <ul>{q.growth_angles.map(s => <li key={s}>{s}</li>)}</ul>
          {q.ad_test && (
            <p>
              <strong>Ad test: </strong>{money('global', q.ad_test.daily_usd)} a day for {q.ad_test.days} days on {q.ad_test.channel},
              aimed at {q.ad_test.audience}. {q.ad_test.decide}
            </p>
          )}
        </section>

        <section>
          <h3>AI workflows</h3>
          {(['product', 'growth', 'support'] as const).map(k => {
            const w = q.ai_workflows[k]
            return (
              <div className="workflow" key={k}>
                <p className="label">{WORKFLOW[k]}</p>
                <p>{w.action}</p>
                <dl>
                  <dt>Input</dt><dd>{w.input}</dd>
                  <dt>Human check</dt><dd>{w.human_review}</dd>
                </dl>
                <pre className="prompt">{w.prompt}</pre>
                <CopyButton text={w.prompt} label="Copy prompt" />
              </div>
            )
          })}
        </section>

        <section>
          <h3>Risks</h3>
          <ul>{q.risks.map(s => <li key={s}>{s}</li>)}</ul>
          <dl>
            <dt>First 10</dt><dd>{q.scale.first_10}</dd>
            <dt>At scale</dt><dd>{q.scale.at_target}</dd>
          </dl>
        </section>

        {/* A shared 10 has no profile behind it, so it has no kit. */}
        {text.trim() && <LaunchKit q={q} market={market} text={text} />}
      </div>

      <aside className="pb-aside">
        <section>
          <h3>The math</h3>
          <table className="ledger">
            <caption>{EACH[price.unit]}{price.source === 'estimate' && ', at our estimated price'}</caption>
            <tbody>
              <tr><th>Price</th><td>{amountText(market, price)}</td></tr>
              <tr><th>Cost to serve</th><td>{money(market, q.unit_cost[market]!)}</td></tr>
              {math && (
                <>
                  <tr><th>Margin at the mid price</th><td>{money(market, math.margin_per_unit)} · {math.margin_pct}%</td></tr>
                  <tr><th>{sold} for {math.target.replace(' ARR', ' a year')}</th><td>{num(market, math.customers)}</td></tr>
                  {math.reachable != null && <tr><th>Buyers you can reach</th><td>{num(market, math.reachable)}</td></tr>}
                  {math.share_pct != null && <tr><th>Share of them you need</th><td>{math.share_pct}%</td></tr>}
                </>
              )}
            </tbody>
          </table>
          <p className="small">Cost to serve: {q.unit_cost.covers}</p>
          {math?.reachable != null && (
            <p className="small">
              Reachable: {q.market.eligible_pct}% of {num(market, q.market.population)} {q.market.unit} (<a href={q.market.source} {...ext}>source</a>).
              To test that share: {q.market.how_to_test}
            </p>
          )}
        </section>

        <section>
          <h3>Start budget</h3>
          <table className="ledger">
            <tbody>
              {q.budget.map(b => <tr key={b.item}><th>{b.item}</th><td>{money('global', b.usd)}</td></tr>)}
              <tr className="total"><th>Total</th><td>{money('global', q.start_cost_usd)}</td></tr>
            </tbody>
          </table>
        </section>

        <a className="aside-link" href={`${REPO}/blob/main/quests/${q.field}/${q.id}.md`} {...ext}>
          View or improve this quest on GitHub <Icon name="external" />
        </a>
      </aside>
    </div>
  )
}
