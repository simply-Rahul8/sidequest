// Prints the text SideQuest reads from your LinkedIn data, so you can check it on your own profile (E1, E63-E66).
// Usage: node scripts/read-profile.ts Profile.pdf | Basic_LinkedInDataExport.zip | https://www.linkedin.com/in/you
// Keep real profiles out of the repo.
import { readFileSync } from 'node:fs'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { extractText } from '../src/extract.ts'
import { EXPORT_PAGE, exportText, profileUrl } from '../src/linkedin.ts'

const arg = process.argv[2] ?? ''
if (/\.pdf$/i.test(arg)) console.log(await extractText(await getDocument({ data: new Uint8Array(readFileSync(arg)) }).promise))
else if (/\.zip$/i.test(arg)) console.log(await exportText(new Uint8Array(readFileSync(arg))))
else {
  const url = profileUrl(arg)
  console.log(url
    ? `LinkedIn doesn't let apps read profiles, so get your own data from it:\n1. Open ${url} and choose More > Save to PDF, then run this on the PDF.\n2. Or request your data export at ${EXPORT_PAGE} (Profile, Positions, Education, Skills) and run this on the ZIP.`
    : 'Give a LinkedIn PDF, a LinkedIn data-export ZIP or a linkedin.com/in/ profile link.')
}
