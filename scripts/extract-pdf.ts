// Prints the text SideQuest reads from a LinkedIn "Save to PDF" file, so you can check extraction (E1) on your own profile.
// Usage: node scripts/extract-pdf.ts Profile.pdf   (keep real profiles out of the repo)
import { readFileSync } from 'node:fs'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { extractText } from '../src/extract.ts'

const doc = await getDocument({ data: new Uint8Array(readFileSync(process.argv[2])) }).promise
console.log(await extractText(doc))
