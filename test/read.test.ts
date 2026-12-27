import { describe, it, expect } from 'vitest'
import { readProfileFile } from '../src/read.ts'

describe('readProfileFile (E2, E66)', () => {
  it('turns oversized, unknown and broken files into plain messages', async () => {
    await expect(readProfileFile(new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'big.pdf'))).rejects.toThrow('over 5 MB')
    await expect(readProfileFile(new File(['hello'], 'notes.txt'))).rejects.toThrow('LinkedIn profile PDF')
    await expect(readProfileFile(new File(['PK\x03\x04broken'], 'export.zip'))).rejects.toThrow("We couldn't read this ZIP: not a zip file")
  })
})
