// Share and hand-off links (E41, E43). They carry quest ids only, plus a first name if the member adds one, never
// profile text or AI reasons, so a link anyone can craft shows nothing but real quests from the catalog.
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

// A first name: letters, spaces, hyphens and apostrophes, 30 characters at most.
export const cleanName = (s: string) => s.replace(/[^\p{L}\p{M} '’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30)

export const shareLink = (origin: string, ids: string[], by = '') =>
  `${origin}/#ten=${ids.slice(0, 10).join(',')}${cleanName(by) ? `&by=${encodeURIComponent(cleanName(by))}` : ''}`

export function sharedIds(hash: string): string[] | null {
  const m = /^#ten=([^&]*)/.exec(hash)
  if (!m) return null
  const ids = [...new Set(decodeURIComponent(m[1]).split(',').filter(id => ID.test(id)))].slice(0, 10)
  return ids.length ? ids : null
}

export function sharedBy(hash: string): string {
  try {
    return cleanName(decodeURIComponent(/[#&]by=([^&]*)/.exec(hash)?.[1] ?? ''))
  } catch {
    return ''
  }
}

// Words onto at most `maxLines` lines of `width`, the last one cut with an ellipsis if the text runs over (E42).
export function wrap(measure: (s: string) => number, text: string, width: number, maxLines: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word
    if (!line || measure(next) <= width) line = next
    else { lines.push(line); line = word }
  }
  if (line) lines.push(line)
  if (lines.length <= maxLines) return lines
  let last = lines.slice(maxLines - 1).join(' ')
  while (last && measure(`${last}…`) > width) last = last.slice(0, -1).trimEnd()
  return [...lines.slice(0, maxLines - 1), `${last}…`]
}

// The card (E42): 1200 × 630, the size LinkedIn and WhatsApp previews use, in the app's light palette. It uses system
// fonts only, so there's nothing to download first; document.fonts.ready covers any that are still loading.
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif'
const SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif'
export async function cardBlob(titles: string[], by: string, host: string): Promise<Blob | null> {
  await document.fonts?.ready
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 630
  const c = canvas.getContext('2d')
  if (!c) return null
  c.fillStyle = '#f7f4ee'
  c.fillRect(0, 0, 1200, 630)
  c.fillStyle = '#1e5a50'
  c.fillRect(64, 56, 12, 28)
  c.fillStyle = '#1f1b16'
  c.font = `600 26px ${SANS}`
  c.fillText('SideQuest', 88, 80)
  c.font = `400 50px ${SERIF}`
  c.fillText(wrap(s => c.measureText(s).width, by ? `${by}'s 10 side quests` : 'My 10 side quests', 1072, 1)[0], 64, 152)
  titles.slice(0, 10).forEach((title, i) => {
    const x = 64 + (i >= 5 ? 552 : 0)
    const y = 222 + (i % 5) * 76
    c.font = `600 22px ${SANS}`
    c.fillStyle = '#1e5a50'
    c.textAlign = 'right' // 1 to 10 in one tidy column
    c.fillText(String(i + 1), x + 28, y)
    c.textAlign = 'left'
    c.font = `400 22px ${SANS}`
    c.fillStyle = '#1f1b16'
    wrap(s => c.measureText(s).width, title, 470, 2).forEach((line, j) => c.fillText(line, x + 44, y + j * 29))
  })
  c.fillStyle = '#6f665b'
  c.font = `400 21px ${SANS}`
  c.fillText(`Find yours at ${host}`, 64, 598)
  return new Promise(done => canvas.toBlob(done, 'image/png'))
}
