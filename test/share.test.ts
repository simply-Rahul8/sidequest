import { describe, it, expect } from 'vitest'
import { cleanName, shareLink, sharedBy, sharedIds, wrap } from '../src/share.ts'

describe('share and hand-off links (E41, E43)', () => {
  it('carries quest ids only, at most 10', () => {
    const ids = Array.from({ length: 12 }, (_, i) => `quest-${i}`)
    expect(shareLink('https://app.example', ids)).toBe(`https://app.example/#ten=${ids.slice(0, 10).join(',')}`)
  })

  it('reads back only well-formed ids, once each, and ignores other links', () => {
    expect(sharedIds('#ten=gst-desk,reels-studio,gst-desk')).toEqual(['gst-desk', 'reels-studio'])
    expect(sharedIds('#ten=gst-desk,<script>,Bad_Id,%20spaces,clinic-desk')).toEqual(['gst-desk', 'clinic-desk'])
    expect(sharedIds(`#ten=${Array.from({ length: 15 }, (_, i) => `q${i}`).join(',')}`)).toHaveLength(10)
    expect(sharedIds('#ten=')).toBeNull()
    expect(sharedIds('')).toBeNull()
    expect(sharedIds('#signin=failed')).toBeNull()
  })

  it('adds a first name only when given, and reads back nothing but letters', () => {
    expect(shareLink('https://app.example', ['gst-desk'], ' Priyá ')).toBe('https://app.example/#ten=gst-desk&by=Priy%C3%A1')
    expect(shareLink('https://app.example', ['gst-desk'], '1234 <>!')).toBe('https://app.example/#ten=gst-desk')
    expect(sharedBy('#ten=gst-desk&by=Priy%C3%A1')).toBe('Priyá')
    expect(sharedBy('#ten=gst-desk&by=%3Cscript%3Ealert(1)%3C%2Fscript%3E')).toBe('scriptalertscript')
    expect(sharedBy('#ten=gst-desk&by=%E0%A4')).toBe('')
    expect(cleanName("Anne-Marie O’Neil the very long name that keeps going")).toHaveLength(30)
  })
})

describe('card text (E42)', () => {
  const measure = (s: string) => s.length * 10 // 10 px a character

  it('wraps titles onto at most two lines and ends an overflow with an ellipsis', () => {
    expect(wrap(measure, 'GST reconciliation autopilot', 200, 2)).toEqual(['GST reconciliation', 'autopilot'])
    const out = wrap(measure, 'Weekly practice tests and parent reports for small private schools', 200, 2)
    expect(out).toHaveLength(2)
    expect(out[1].endsWith('…')).toBe(true)
    expect(Math.max(...out.map(measure))).toBeLessThanOrEqual(200)
  })
})
