// The first screen: a profile in, by PDF or export ZIP, pasted text, a link (which only shows how to get the PDF) or three questions.
import { useState } from 'react'
import { EXPORT_PAGE, profileUrl } from './linkedin.ts'
import { rank } from './match.ts'
import type { Quest } from './quest.ts'
import { readProfileFile } from './read.ts'
import { Excerpt, Summary } from './QuestCard.tsx'
import type { Profile } from './Results.tsx'
import { Icon, Questions, narrow } from './ui.tsx'

type Mode = 'pdf' | 'paste' | 'link' | 'ask'
const TABS: [Mode, string][] = [['pdf', 'LinkedIn PDF'], ['paste', 'Paste text'], ['link', 'Profile link']]

const SAMPLE = `Mathematics Teacher · Pune, Maharashtra, India
Teacher at a private CBSE school since 2020: classes 6 to 10, question paper setting for unit tests and term exams, parent communication on WhatsApp.
Skills: lesson planning, Google Forms, Excel`

export function Intake({ quests, onProfile }: { quests: Quest[] | null; onProfile: (p: Profile) => void }) {
  // E3: phones can't make LinkedIn's PDF, so they start on paste.
  const [mode, setMode] = useState<Mode>(() => (narrow() ? 'paste' : 'pdf'))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [over, setOver] = useState(false)
  const [paste, setPaste] = useState('')
  const [link, setLink] = useState('')
  const [guide, setGuide] = useState<string | null>(null)
  const [answers, setAnswers] = useState(['', '', ''])
  const go = (m: Mode) => { setMode(m); setError('') }

  async function read(file?: File) {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onProfile(await readProfileFile(file))
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }

  const sample = quests && rank(SAMPLE, quests)[0]

  return (
    <div className="intro">
      <div className="intro-copy">
        <h1>Ten side quests from your LinkedIn profile</h1>
        <p className="lede">
          Drop it in and get ten small businesses you're already qualified to start. Each one shows who pays,
          the public evidence, what it costs to start and the math.
        </p>

        <div className="intake">
          <div className="tabs">
            {TABS.map(([m, label]) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => go(m)}>{label}</button>
            ))}
          </div>

          <div className="pane">
            {mode === 'pdf' && (
              <label className={over ? 'drop over' : 'drop'}
                onDragOver={e => { e.preventDefault(); setOver(true) }}
                onDragLeave={() => setOver(false)}
                onDrop={e => { e.preventDefault(); setOver(false); void read(e.dataTransfer.files[0]) }}>
                <input type="file" accept=".pdf,.zip,application/pdf,application/zip" disabled={busy}
                  onChange={e => { void read(e.target.files?.[0]); e.target.value = '' }} />
                <Icon name="upload" />
                <span className="drop-title">{busy ? 'Reading your profile…' : 'Drop your LinkedIn PDF here, or choose a file'}</span>
                <span className="drop-hint">On LinkedIn, open your profile, click More, then Save to PDF. Your LinkedIn data-export ZIP works too.</span>
              </label>
            )}

            {mode === 'paste' && (
              <form onSubmit={e => { e.preventDefault(); onProfile({ text: paste, source: 'paste' }) }}>
                <textarea className="field" rows={8} value={paste} onChange={e => setPaste(e.target.value)} aria-label="Your profile text"
                  placeholder="Paste your LinkedIn headline, About, Experience and Skills, or your CV" />
                <button className="primary" disabled={paste.trim().length < 40}>Show my side quests</button>
              </form>
            )}

            {mode === 'link' && (
              <form onSubmit={e => {
                e.preventDefault()
                const url = profileUrl(link)
                setGuide(url)
                setError(url ? '' : 'That isn’t a LinkedIn profile link. They look like linkedin.com/in/your-name.')
              }}>
                <div className="row">
                  <input className="field" inputMode="url" value={link} onChange={e => setLink(e.target.value)}
                    placeholder="linkedin.com/in/your-name" aria-label="Your LinkedIn profile link" />
                  <button className="primary" disabled={!link.trim()}>Continue</button>
                </div>
                {guide && (
                  <div className="guide">
                    <p>We don't read profiles from links: LinkedIn doesn't allow it, and it would let anyone look up anyone. Getting your own takes a minute:</p>
                    <ol>
                      <li><a href={guide} target="_blank" rel="noopener noreferrer">Open your profile</a> on a computer, click More, then Save to PDF.</li>
                      <li><button type="button" className="textlink" onClick={() => go('pdf')}>Drop the PDF here</button>.</li>
                    </ol>
                    <p>
                      Or <a href={EXPORT_PAGE} target="_blank" rel="noopener noreferrer">request your LinkedIn data export</a> and drop the ZIP
                      here when LinkedIn emails it to you.
                    </p>
                  </div>
                )}
              </form>
            )}

            {mode === 'ask' && (
              <form onSubmit={e => { e.preventDefault(); onProfile({ text: answers.slice(0, 2).filter(Boolean).join('\n'), source: 'ask', reach: answers[2] }) }}>
                <Questions values={answers} onChange={setAnswers} />
                <button className="primary" disabled={!answers.some(a => a.trim())}>Show my side quests</button>
              </form>
            )}

            {error && <p className="error" role="alert">{error}</p>}
          </div>
        </div>

        <p className="fineprint">
          Your profile is read in this browser. It goes nowhere unless you choose a free AI run, and contact details are removed first.{' '}
          {mode !== 'ask' && <button type="button" className="textlink" onClick={() => go('ask')}>No LinkedIn profile? Answer three questions</button>}
        </p>
      </div>

      {sample && (
        <figure className="sample">
          <div className="sheet">
            <p className="sheet-label">Example profile</p>
            <Excerpt text={SAMPLE} terms={sample.matched} />
          </div>
          <div className="sample-card"><Summary m={sample} n={1} region="IN" text={SAMPLE} /></div>
          <figcaption>A maths teacher's profile and the first of their ten quests. {quests.length} quests in the library so far.</figcaption>
        </figure>
      )}
    </div>
  )
}
