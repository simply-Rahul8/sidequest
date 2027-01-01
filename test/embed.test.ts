import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { embed, load, similarities, tokenize } from '../src/embed.ts'

const dir = join(import.meta.dirname, '..', 'public', 'embed')
const model = load(readFileSync(join(dir, 'potion-base-4M.bin')), readFileSync(join(dir, 'vocab.txt'), 'utf8'))
const tokens = [...model.vocab.keys()]
const words = (text: string) => tokenize(text, model.vocab).map(id => tokens[id])

describe('tokenize', () => {
  // Checked against Hugging Face's tokenizers on the model's tokenizer.json.
  it('lowercases, strips accents and splits punctuation like BERT', () => {
    expect(words('Front-end at Café, C++!')).toEqual(['front', '-', 'end', 'at', 'cafe', ',', 'c', '+', '+', '!'])
  })

  it('reads a vocab file with CRLF line endings the same way', () => {
    const crlf = load(readFileSync(join(dir, 'potion-base-4M.bin')), tokens.join('\r\n'))
    expect(tokenize('Front-end at Café', crlf.vocab)).toEqual(tokenize('Front-end at Café', model.vocab))
  })

  it('splits unknown words into word pieces and drops words it cannot spell', () => {
    const pieces = words('solidworks')
    expect(pieces.length).toBeGreaterThan(1)
    expect(pieces.map((p, i) => (i ? p.replace(/^##/, '') : p)).join('')).toBe('solidworks')
    expect(words('a'.repeat(101))).toEqual([])
  })
})

describe('embed', () => {
  it('gives unit vectors, and zeros when no token is known', () => {
    expect(Math.hypot(...embed(model, 'Staff nurse in a hospital ICU'))).toBeCloseTo(1, 5)
    expect([...embed(model, '​')].every(x => x === 0)).toBe(true)
  })

  it('puts related backgrounds closer than unrelated ones', () => {
    const quests = new Map([
      ['gst', embed(model, 'GST returns and reconciliation for CA firms. accountant, tally, bookkeeping')],
      ['nursing', embed(model, 'Home nursing coordination for families. staff nurse, patient care')],
    ])
    const s = similarities(model, 'Accounts executive at a trading company: GST filing, Tally, bank reconciliation', quests)
    expect(s.get('gst')!).toBeGreaterThan(s.get('nursing')!)
  })
})
