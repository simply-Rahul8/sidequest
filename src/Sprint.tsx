// U11: a quest's 30-day sprint (#sprint=<id>): its own keep-going and stop rules, four weeks of tasks from its playbook,
// each time-boxed and closed with the same review, and day 30 to decide. Ticks stay on this device.
import { addDays, sprintWeeks, timeBox, today, useProgress, type ProgressState, type Task } from './plan.ts'
import type { Quest } from './quest.ts'

const DAY = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', timeZone: 'UTC' })
const when = (iso: string) => DAY.format(new Date(`${iso}T00:00:00Z`))
const REVIEW = [
  'What did you send, build or sell this week?',
  'What did buyers say, in their own words?',
  'Against the keep-going rule, are you ahead, on track or behind? Change one thing for next week.',
]

function hours(h: number, build: boolean) {
  const t = timeBox(h, build)
  const parts = [t.buyers && `${t.buyers} with buyers`, t.build && `${t.build} building`, t.review && `${t.review} for the review`]
  return `${h} hours: ${parts.filter(Boolean).join(', ')}`
}

export function Checklist({ tasks, progress }: { tasks: Task[]; progress: ProgressState }) {
  return (
    <ol className="checklist">
      {tasks.map(t => (
        <li key={t.key}>
          <label>
            <input type="checkbox" checked={progress.done.includes(t.key)} onChange={() => progress.toggle(t.key)} />
            <span>{t.label && <span className="task-label">{t.label}</span>}{t.text}</span>
          </label>
        </li>
      ))}
    </ol>
  )
}

export function Sprint({ q, onBack }: { q: Quest; onBack: () => void }) {
  const progress = useProgress(q.id)
  const weeks = sprintWeeks(q)
  const { start } = progress
  const keys = weeks.flatMap(w => w.tasks.map(t => t.key))
  const done = keys.filter(k => progress.done.includes(k)).length
  return (
    <section className="sprint" aria-labelledby="sprint-title">
      <button type="button" className="textlink back" onClick={onBack}>Back to the quests</button>
      <header className="list-head">
        <p className="label">30-day sprint</p>
        <h1 id="sprint-title">{q.title}</h1>
        <p>{q.one_liner}</p>
      </header>

      <div className="sprint-start">
        <label>
          Start date
          <input type="date" className="field" value={start ?? ''} onChange={e => e.target.value && progress.begin(e.target.value)} />
        </label>
        {start
          ? <p className="small">Decide on {when(addDays(start, 29))}. {done} of {keys.length} tasks done. Ticks stay on this device.</p>
          : <button type="button" className="secondary" onClick={() => progress.begin(today())}>Start today</button>}
      </div>

      <section>
        <h2>The rules</h2>
        <dl>
          <dt>Keep going if</dt><dd>{q.proceed_if.replace(/^keep going if\s+/i, '')}</dd>
          <dt>Stop if</dt><dd>{q.kill_criteria}</dd>
        </dl>
      </section>

      <section>
        <h2>Every week</h2>
        <p>Block the hours in your calendar before the week starts, and end it with the same three questions:</p>
        <ol>{REVIEW.map(r => <li key={r}>{r}</li>)}</ol>
      </section>

      {weeks.map((w, i) => (
        <section className="sprint-week" key={w.title}>
          <h2>Week {i + 1} · {w.title}</h2>
          <p className="small">
            {start && `${when(addDays(start, i * 7))} to ${when(addDays(start, i * 7 + 6))}, review on the last day. `}
            {hours(q.hours_min, w.build)}.
          </p>
          {w.note && <p>{w.note}</p>}
          <Checklist tasks={w.tasks} progress={progress} />
        </section>
      ))}

      <section>
        <h2>Day 30 · Decide</h2>
        <p>Met the keep-going rule? Keep going, and plan the next 30 days around your first 10 customers: {q.scale.first_10}</p>
        <p>Hit the stop rule? Stop, and write down what you learned. Your next quest starts faster for it.</p>
        <p>Neither? Change one thing, the buyer, the channel or the price, and run another 30 days.</p>
      </section>
    </section>
  )
}
