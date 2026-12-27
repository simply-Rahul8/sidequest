// A dropped LinkedIn PDF or data-export ZIP, read into profile text in the browser; nothing is uploaded (E1, E2, E64-E66).
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { extractText } from './extract.ts'
import { exportText } from './linkedin.ts'

const MAX_BYTES = 5 * 1024 * 1024

export async function readProfileFile(file: File): Promise<{ text: string; source: 'pdf' | 'export' }> {
  if (file.size > MAX_BYTES) throw new Error('This file is over 5 MB. A LinkedIn profile PDF is much smaller, so check that you picked the right file.')
  const bytes = new Uint8Array(await file.arrayBuffer())
  const magic = String.fromCharCode(...bytes.subarray(0, 4))
  if (magic === '%PDF') return { text: await readPdf(bytes), source: 'pdf' }
  if (magic === 'PK\x03\x04') {
    try {
      return { text: await exportText(bytes), source: 'export' }
    } catch (e) {
      throw new Error(`We couldn't read this ZIP: ${(e as Error).message}. Try your profile PDF instead.`)
    }
  }
  throw new Error('Choose your LinkedIn profile PDF or your LinkedIn data-export ZIP.')
}

async function readPdf(bytes: Uint8Array): Promise<string> {
  const pdfjs = await import('pdfjs-dist')
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl
  const task = pdfjs.getDocument({ data: bytes })
  try {
    const doc = await task.promise.catch((e: Error) => {
      throw new Error(e.name === 'PasswordException'
        ? 'This PDF is password-protected. Paste your profile text instead.'
        : 'This PDF looks damaged. Save it from LinkedIn again, or paste your profile text.')
    })
    const text = await extractText(doc)
    if (text.replace(/\s/g, '').length < 100) throw new Error('We found almost no text in this PDF, so it may be a scan. Paste your profile text instead.')
    return text
  } finally {
    void task.destroy()
  }
}
