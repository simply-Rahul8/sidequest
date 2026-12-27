// Plain text from a LinkedIn "Save to PDF" file: main column first, then the sidebar,
// with the sidebar's contact block and the page footers removed (E1, E2, E6).
import type { PDFDocumentProxy } from 'pdfjs-dist'

export type Item = { str: string; x: number; y: number; size: number }
export type Page = { width: number; items: Item[] }
type Line = { text: string; y: number; size: number }

const SIDEBAR = 0.35 // LinkedIn's sidebar ends near a third of the page; its main column starts at 36.5%
const MAX_PAGES = 5
const FOOTER = /^Page \d+ of \d+$/

// shortcut: joins a line's items as they come (LinkedIn PDFs emit explicit space items); add gap-based spaces if other PDFs glue words
function lines(items: Item[]): Line[] {
  const out: Line[] = []
  for (const it of items) {
    const last = out.at(-1)
    if (last && Math.abs(last.y - it.y) < it.size / 2) last.text += it.str
    else out.push({ text: it.str, y: it.y, size: it.size })
  }
  return out.map(l => ({ ...l, text: l.text.trim() })).filter(l => l.text && !FOOTER.test(l.text))
}

// shortcut: matches the English heading only; redact.ts still strips emails, phones and URLs from other languages
function dropContact(side: Line[]): Line[] {
  const start = side.findIndex(l => /^contact$/i.test(l.text))
  if (start < 0) return side
  const next = side.findIndex((l, i) => i > start && l.size >= side[start].size)
  return [...side.slice(0, start), ...(next < 0 ? [] : side.slice(next))]
}

// A blank line before headings (bigger text) and after wide gaps, so sections stay readable. A hyphenated word the
// PDF wrapped ("full-" then "stack") is joined back onto one line with its hyphen, so no letters are lost (E1).
function column(ls: Line[]): string[] {
  const out: string[] = []
  ls.forEach((l, i) => {
    const prev = ls[i - 1]
    if (prev && (prev.y - l.y > prev.size * 1.85 || l.size > prev.size)) out.push('', l.text)
    else if (prev && /[a-z]-$/i.test(out[out.length - 1]) && /^[a-z]/.test(l.text)) out[out.length - 1] += l.text
    else out.push(l.text)
  })
  return out
}

export function layout(pages: Page[]): string {
  const main: Line[] = []
  const side: Line[] = []
  for (const p of pages) {
    main.push(...lines(p.items.filter(it => it.x >= p.width * SIDEBAR)))
    side.push(...lines(p.items.filter(it => it.x < p.width * SIDEBAR)))
  }
  return [...column(main), '', ...column(dropContact(side))].join('\n').trim()
}

export async function extractText(doc: PDFDocumentProxy): Promise<string> {
  const pages: Page[] = []
  for (let n = 1; n <= Math.min(doc.numPages, MAX_PAGES); n++) {
    const page = await doc.getPage(n)
    const { items } = await page.getTextContent()
    pages.push({
      width: page.getViewport({ scale: 1 }).width,
      items: items.flatMap(it => ('str' in it && it.str ? [{ str: it.str, x: it.transform[4], y: it.transform[5], size: it.transform[0] }] : [])),
    })
  }
  return layout(pages)
}
