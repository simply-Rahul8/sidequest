// Share your 10 (E41, E42): a link with quest ids only, plus a first name if you add one, and a PNG card for LinkedIn
// and WhatsApp. Neither holds anything from the profile.
import { useEffect, useState } from 'react'
import { cardBlob, cleanName, shareLink } from './share.ts'
import { CopyButton } from './ui.tsx'

const FILE = 'my-10-side-quests.png'
// Phones that can hand an image to the share sheet get a Share button; everyone can download or long-press the preview.
const canShareFiles = () => {
  try {
    return !!navigator.canShare?.({ files: [new File([], FILE, { type: 'image/png' })] })
  } catch {
    return false
  }
}

export function ShareTen({ ids, titles, onClose }: { ids: string[]; titles: string[]; onClose: () => void }) {
  const [name, setName] = useState('')
  const [card, setCard] = useState<{ blob: Blob; url: string } | null>(null)
  const by = cleanName(name)
  const link = shareLink(location.origin, ids, by)
  const key = `${titles.join('\n')}|${by}`
  useEffect(() => {
    let url = ''
    let live = true
    cardBlob(titles, by, location.host).then(blob => {
      if (!live || !blob) return
      url = URL.createObjectURL(blob)
      setCard({ blob, url })
    })
    return () => { live = false; if (url) URL.revokeObjectURL(url) }
  }, [key]) // titles and by, as one value

  const download = () => {
    if (!card) return
    const a = document.createElement('a')
    a.href = card.url
    a.download = FILE
    a.click()
  }
  const share = async () => {
    if (!card) return
    try {
      await navigator.share({ files: [new File([card.blob], FILE, { type: 'image/png' })], title: 'My 10 side quests', text: link })
    } catch { /* closed the share sheet */ }
  }

  return (
    <section className="own-ai" aria-label="Share your 10">
      <div className="own-head">
        <h2 className="panel-title">Share your 10</h2>
        <button type="button" className="textlink quiet" onClick={onClose}>Close</button>
      </div>
      <label className="own-field">
        <span>Your first name on the card (optional)</span>
        <input className="field" value={name} maxLength={30} autoComplete="given-name" onChange={e => setName(e.target.value)} />
      </label>
      {card && <img className="share-card" src={card.url} alt={`Card listing ${titles.length} side quests`} />}
      <div className="share-link">
        <input className="field" readOnly value={link} aria-label="Link to your 10" onFocus={e => e.currentTarget.select()} />
        <CopyButton text={link} label="Copy link" />
      </div>
      <div className="own-actions">
        <button type="button" className="secondary" onClick={download} disabled={!card}>Download the card</button>
        {canShareFiles() && <button type="button" className="secondary" onClick={share} disabled={!card}>Share…</button>}
        <p className="small">The link and the card show the quests{by ? ' and your first name' : ''}, never your profile.</p>
      </div>
    </section>
  )
}
