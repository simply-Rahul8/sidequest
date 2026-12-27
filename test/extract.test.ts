import { describe, it, expect } from 'vitest'
import { layout } from '../src/extract.ts'

// Positions and sizes copied from a real LinkedIn PDF (612 pt wide page); the text is made up.
const item = (str: string, x: number, y: number, size = 10.5) => ({ str, x, y, size })

describe('layout (E1)', () => {
  it('reads the main column first, keeps the skills and drops the contact block and footers', () => {
    const pages = [
      {
        width: 612,
        items: [
          item('Contact', 21.6, 737.6, 13), item('Pune', 21.6, 718.2), item('+910000000000', 21.6, 705.6), item(' ', 97.8, 705.6), item('(Mobile)', 100.7, 705.6),
          item('www.linkedin.com/in/', 21.6, 656, 11), item('asha-example', 21.6, 641.6, 11),
          item('Top Skills', 21.6, 580.2, 13), item('Tally', 21.6, 560.7), item('GST', 21.6, 543.1),
          item('Asha Example', 223.6, 726.5, 26), item('Tax consultant | GST | Tally', 223.6, 705.3, 12),
          item('Summary', 223.6, 637.9, 15.8), item('I file GST returns for 40 clients and', 223.6, 612.4, 12), item('match GSTR-2B every month.', 223.6, 594.4, 12),
          item('Page 1 of 2', 290, 30),
        ],
      },
      { width: 612, items: [item('Experience', 223.6, 737, 15.8), item('Example & Co', 223.6, 712, 12), item('Page 2 of 2', 290, 30)] },
    ]
    expect(layout(pages)).toBe([
      'Asha Example', 'Tax consultant | GST | Tally', '',
      'Summary', 'I file GST returns for 40 clients and', 'match GSTR-2B every month.', '',
      'Experience', 'Example & Co', '',
      'Top Skills', 'Tally', 'GST',
    ].join('\n'))
  })

  it('keeps a sidebar with no contact block, and handles a page with no sidebar', () => {
    const pages = [{ width: 612, items: [item('Top Skills', 21.6, 580, 13), item('Excel', 21.6, 560), item('Asha Example', 223.6, 726, 26)] }]
    expect(layout(pages)).toBe('Asha Example\n\nTop Skills\nExcel')
    expect(layout([{ width: 612, items: [item('Asha Example', 223.6, 726, 26)] }])).toBe('Asha Example')
  })

  it('joins a hyphenated word the PDF wrapped, keeping its hyphen, but not a line that starts a new name', () => {
    const lines = ['I build full-', 'stack tools for CA firms and', 'clinics. Ask me about GST-', 'Tally sync.']
    const pages = [{ width: 612, items: lines.map((s, i) => item(s, 223.6, 612 - i * 18, 12)) }]
    expect(layout(pages)).toBe('I build full-stack tools for CA firms and\nclinics. Ask me about GST-\nTally sync.')
  })
})
