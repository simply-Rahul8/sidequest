// Small controls shared by the intake and the results.
import { useState } from 'react'

const PATHS = {
  chevron: 'M6 9l6 6 6-6',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  check: 'M5 12l5 5L20 7',
  upload: 'M12 15V4M7 9l5-5 5 5M5 20h14',
  external: 'M14 5h5v5M19 5l-8 8M10 5H5v14h14v-5',
}
export const Icon = ({ name, className }: { name: keyof typeof PATHS; className?: string }) => (
  <svg className={`icon ${className ?? ''}`} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
    strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>
)

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  const copy = () => navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500) }, () => {})
  return <button type="button" className="copy" onClick={copy}><Icon name={done ? 'check' : 'copy'} />{done ? 'Copied' : label}</button>
}

// Radio inputs under the hood, so arrow keys and screen readers work without extra code.
export function Segmented<T>({ label, name, value, options, onChange }: {
  label: string; name: string; value: T; options: [T, string][]; onChange: (v: T) => void
}) {
  return (
    <fieldset className="seg">
      <legend>{label}</legend>
      <div>
        {options.map(([v, text]) => (
          <label key={String(v)}>
            <input type="radio" name={name} checked={v === value} onChange={() => onChange(v)} />
            <span>{text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

// E4: for thin or missing profiles. The first two answers are matched like profile text; the third names the buyers a
// member knows (U8).
const QUESTIONS = [
  ['What do you do, or what are you studying?', 'e.g. B.Com final year, or accounts executive at a trading firm'],
  ['Which tools or skills do you use?', 'e.g. Tally, Excel, Canva, Python'],
  ['Which kinds of businesses do you know people in?', 'e.g. clinics, schools, CA firms, local shops'],
]
export function Questions({ values, onChange }: { values: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="questions">
      {QUESTIONS.map(([q, hint], i) => (
        <label key={q}>
          <span>{q}</span>
          <input className="field" value={values[i]} placeholder={hint} onChange={e => onChange(values.map((v, j) => (j === i ? e.target.value : v)))} />
        </label>
      ))}
    </div>
  )
}

// Matches the single-column breakpoint in app.css.
export const narrow = () => typeof matchMedia === 'function' && matchMedia('(max-width: 960px)').matches
