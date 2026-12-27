import { describe, it, expect } from 'vitest'
import { crc32, deflateRawSync } from 'node:zlib'
import { exportText, profileUrl } from '../src/linkedin.ts'

describe('profileUrl (E63)', () => {
  it('normalises the forms people paste', () => {
    const canonical = 'https://www.linkedin.com/in/asha-example/'
    for (const input of [
      'https://www.linkedin.com/in/asha-example/',
      'linkedin.com/in/asha-example',
      ' https://in.linkedin.com/in/asha-example?originalSubdomain=in ',
      'http://m.linkedin.com/in/Asha-Example/details/experience/',
      'www.linkedin.com/in/asha-example?trk=public_profile',
    ]) expect(profileUrl(input), input).toBe(canonical)
    expect(profileUrl('https://www.linkedin.com/in/%E0%B0%85%E0%B0%B6')).toBe('https://www.linkedin.com/in/%E0%B0%85%E0%B0%B6/')
  })

  it('rejects anything that is not a personal profile', () => {
    for (const input of [
      'https://www.linkedin.com/company/acme/',
      'https://www.linkedin.com/posts/asha-example_activity-1',
      'https://lnkd.in/abc123',
      'https://linkedin.com.evil.example/in/asha',
      'https://evil.example/in/asha',
      'https://www.linkedin.com/in/',
      'https://www.linkedin.com/in/%E0%A4',
      'not a url',
    ]) expect(profileUrl(input), input).toBeNull()
  })
})

// A minimal zip writer, so the fixture stays readable: deflated entries unless stored is asked for.
function zip(files: Record<string, string>, stored: string[] = []): Uint8Array {
  const locals: Buffer[] = []
  const centrals: Buffer[] = []
  let offset = 0
  for (const [name, text] of Object.entries(files)) {
    const raw = Buffer.from(text)
    const method = stored.includes(name) ? 0 : 8
    const data = method ? deflateRawSync(raw) : raw
    const n = Buffer.from(name)
    const local = Buffer.alloc(30)
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(method, 8); local.writeUInt32LE(crc32(raw), 14)
    local.writeUInt32LE(data.length, 18); local.writeUInt32LE(raw.length, 22); local.writeUInt16LE(n.length, 26)
    const central = Buffer.alloc(46)
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(method, 10); central.writeUInt32LE(crc32(raw), 16)
    central.writeUInt32LE(data.length, 20); central.writeUInt32LE(raw.length, 24); central.writeUInt16LE(n.length, 28)
    central.writeUInt32LE(offset, 42)
    locals.push(local, n, data)
    centrals.push(central, n)
    offset += 30 + n.length + data.length
  }
  const dir = Buffer.concat(centrals)
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(centrals.length / 2, 8); end.writeUInt16LE(centrals.length / 2, 10)
  end.writeUInt32LE(dir.length, 12); end.writeUInt32LE(offset, 16)
  return new Uint8Array(Buffer.concat([...locals, dir, end]))
}

// Made-up member; the column names follow LinkedIn's export files.
const exportFiles = {
  'Profile.csv': '﻿First Name,Last Name,Maiden Name,Address,Birth Date,Headline,Summary,Industry,Zip Code,Geo Location,Twitter Handles,Websites,Instant Messengers\r\n'
    + 'Asha,Example,,"12 Secret Lane, Pune",1 Jan 1990,Tax consultant | GST,"I file GST returns for 40 clients.\nI also run ""month-end"" checks.",Accounting,411001,"Pune, Maharashtra, India",,https://asha.example,\r\n',
  'Positions.csv': 'Company Name,Title,Description,Location,Started On,Finished On\n'
    + 'Example & Co,GST Executive,"Reconciled ITC with GSTR-2B, every month",Pune,Jan 2024,\n'
    + 'Old Firm,Article Assistant,,Mumbai,Jun 2021,Dec 2023\n',
  'Education.csv': 'School Name,Start Date,End Date,Notes,Degree Name,Activities\nICAI,2019,2023,,CA Inter,\n',
  'Skills.csv': 'Name\nGST\nTally\n',
  'Languages.csv': 'Name,Proficiency\nTelugu,Native or bilingual proficiency\n',
  'messages.csv': 'FROM,TO,CONTENT\nSomeone,Asha,private message text\n',
  'PhoneNumbers.csv': 'Extension,Number,Type\n,+910000000000,Mobile\n',
}

describe('exportText (E64-E66)', () => {
  it('builds the same sections as the PDF text and reads nothing private', async () => {
    const text = await exportText(zip(exportFiles, ['Skills.csv']))
    expect(text).toBe([
      'Asha Example', 'Tax consultant | GST', 'Pune, Maharashtra, India', 'Accounting',
      '', 'Summary', 'I file GST returns for 40 clients.\nI also run "month-end" checks.',
      '', 'Experience', 'GST Executive · Example & Co', 'Jan 2024 - Present · Pune', 'Reconciled ITC with GSTR-2B, every month',
      'Article Assistant · Old Firm', 'Jun 2021 - Dec 2023 · Mumbai',
      '', 'Education', 'ICAI', 'CA Inter · 2019 - 2023',
      '', 'Skills', 'GST', 'Tally',
      '', 'Languages', 'Telugu · Native or bilingual proficiency',
    ].join('\n'))
    for (const secret of ['Secret Lane', '1990', '411001', 'asha.example', 'private message', '+91']) expect(text).not.toContain(secret)
  })

  it('reads files inside a folder and refuses archives that are not an export', async () => {
    expect(await exportText(zip({ 'Basic/Skills.csv': 'Name\nExcel\n', 'Basic/Positions.csv': 'Company Name,Title\nAcme,Clerk\n' }))).toBe('Experience\nClerk · Acme\n\nSkills\nExcel')
    await expect(exportText(zip({ 'notes.txt': 'hello' }))).rejects.toThrow('not a LinkedIn data export')
    await expect(exportText(new Uint8Array(100))).rejects.toThrow('not a zip file')
  })
})
