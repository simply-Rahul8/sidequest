// LinkedIn doesn't let apps read profiles, so a pasted URL only leads the member to their own data:
// the profile's "Save to PDF" (read by extract.ts) or LinkedIn's official data export, read here in the browser.

// shortcut: path not checked in a logged-in browser yet; confirm it when the guide UI is built
export const EXPORT_PAGE = 'https://www.linkedin.com/mypreferences/d/download-my-data'

// Accepts what people paste (country or mobile subdomains, tracking params, trailing paths, no scheme)
// and returns the canonical profile URL, or null for anything that isn't a personal profile (E63).
export function profileUrl(input: string): string | null {
  const s = input.trim()
  let u: URL
  try { u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`) } catch { return null }
  if (!/(^|\.)linkedin\.com$/i.test(u.hostname)) return null
  const m = /^\/in\/([^/]+)/.exec(u.pathname)
  if (!m) return null
  let handle: string
  try { handle = decodeURIComponent(m[1]).toLowerCase() } catch { return null }
  return `https://www.linkedin.com/in/${encodeURIComponent(handle)}/`
}

// Only these files are ever opened; messages, connections, emails and phone numbers stay unread (E64).
const FILES = ['profile.csv', 'positions.csv', 'education.csv', 'skills.csv', 'certifications.csv', 'languages.csv', 'projects.csv']

const inflate = (data: Uint8Array) =>
  new Response(new Blob([data.slice()]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()

// Reads the named entries from the zip's central directory; zip64 and encrypted archives are refused (E66).
async function unzip(zip: Uint8Array, names: string[]): Promise<Map<string, string>> {
  const v = new DataView(zip.buffer, zip.byteOffset, zip.byteLength)
  let end = zip.length - 22
  while (end >= 0 && v.getUint32(end, true) !== 0x06054b50) end--
  if (end < 0) throw new Error('not a zip file')
  const out = new Map<string, string>()
  let p = v.getUint32(end + 16, true)
  for (let i = v.getUint16(end + 10, true); i > 0; i--) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error('the zip file is damaged')
    const flags = v.getUint16(p + 8, true), method = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true)
    const nameLen = v.getUint16(p + 28, true), local = v.getUint32(p + 42, true)
    const base = new TextDecoder().decode(zip.subarray(p + 46, p + 46 + nameLen)).split('/').pop()!.toLowerCase()
    p += 46 + nameLen + v.getUint16(p + 30, true) + v.getUint16(p + 32, true)
    if (!names.includes(base) || out.has(base)) continue
    if (flags & 1) throw new Error('the zip file is password-protected')
    if (size === 0xffffffff || local === 0xffffffff) throw new Error('the zip file is too large (zip64)')
    if (method !== 0 && method !== 8) throw new Error(`unsupported zip compression (${method})`)
    const start = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true)
    const data = zip.subarray(start, start + size)
    out.set(base, method === 8 ? await inflate(data) : new TextDecoder().decode(data))
  }
  return out
}

// RFC 4180: quoted fields may hold commas, quotes and line breaks, as LinkedIn's descriptions do (E65).
function csv(text: string): Record<string, string>[] {
  const rows: string[][] = [[]]
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++ }
      else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') { rows.at(-1)!.push(field); field = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      rows.at(-1)!.push(field); field = ''; rows.push([])
    } else field += c
  }
  rows.at(-1)!.push(field)
  const [head = [], ...body] = rows.filter(r => r.some(f => f.trim()))
  const keys = head.map(h => h.replace(/^﻿/, '').trim().toLowerCase())
  return body.map(r => Object.fromEntries(keys.map((k, j) => [k, (r[j] ?? '').trim()])))
}

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' · ')
const span = (from?: string, to?: string) => (from ? `${from} - ${to || 'Present'}` : '')
const section = (title: string, lines: (string | undefined)[]) => {
  const kept = lines.filter((l): l is string => !!l)
  return kept.length ? ['', title, ...kept] : []
}

// Same shape as the PDF text: who, summary, experience and education first, then skills and the rest.
export async function exportText(zip: Uint8Array): Promise<string> {
  const files = await unzip(zip, FILES)
  if (!files.has('profile.csv') && !files.has('positions.csv')) throw new Error('this is not a LinkedIn data export (no Profile.csv or Positions.csv)')
  const rows = (name: string) => csv(files.get(name) ?? '')
  const p = rows('profile.csv')[0] ?? {}
  return [
    `${p['first name'] ?? ''} ${p['last name'] ?? ''}`.trim(), p.headline, p['geo location'], p.industry,
    ...section('Summary', [p.summary]),
    ...section('Experience', rows('positions.csv').flatMap(r => [join(r.title, r['company name']), join(span(r['started on'], r['finished on']), r.location), r.description])),
    ...section('Education', rows('education.csv').flatMap(r => [r['school name'], join(r['degree name'], span(r['start date'], r['end date']))])),
    ...section('Skills', rows('skills.csv').map(r => r.name)),
    ...section('Certifications', rows('certifications.csv').map(r => join(r.name, r.authority))),
    ...section('Languages', rows('languages.csv').map(r => join(r.name, r.proficiency))),
    ...section('Projects', rows('projects.csv').flatMap(r => [r.title, r.description])),
  ].filter(l => l !== undefined).join('\n').trim()
}
