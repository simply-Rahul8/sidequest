// Profile-to-quest similarity with a static embedding model (Model2Vec's potion-base-4M, MIT): each token has a fixed
// vector, a text is the normalized mean of its tokens' vectors, so it runs in plain JS in the browser with no
// WebAssembly and nothing leaves the device. The tokenizer is BERT's uncased WordPiece, as in the model's tokenizer.json.
// public/embed/ holds the int8 copy written by scripts/embed-model.ts.
import type { Quest } from './quest.ts'

export type Model = { vocab: Map<string, number>; dims: number; scales: Float32Array; values: Int8Array }

export function load(bin: Uint8Array, vocabText: string): Model {
  const view = new DataView(bin.buffer, bin.byteOffset, bin.byteLength)
  const rows = view.getUint32(0, true)
  const dims = view.getUint32(4, true)
  // Read one by one: a Node Buffer's slice() is a view, not a copy, so a typed-array view here would start at byte 0.
  const scales = Float32Array.from({ length: rows }, (_, i) => view.getFloat32(8 + i * 4, true))
  const values = new Int8Array(bin.buffer, bin.byteOffset + 8 + rows * 4, rows * dims)
  // Either line ending: a Windows checkout with core.autocrlf writes CRLF, and every token would end in \r.
  const vocab = new Map(vocabText.split(/\r?\n/).map((t, i) => [t, i]))
  if (vocab.size !== rows) throw new Error(`embedding model: ${vocab.size} tokens for ${rows} rows`)
  return { vocab, dims, scales, values }
}

let fetched: Promise<Model> | undefined
// The browser's copy, fetched once per page from this origin.
export function fetchModel(base = '/embed/'): Promise<Model> {
  fetched ??= Promise.all([
    fetch(`${base}potion-base-4M.bin`).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`HTTP ${r.status}`)))),
    fetch(`${base}vocab.txt`).then(r => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`)))),
  ]).then(([bin, vocab]) => load(new Uint8Array(bin), vocab))
  fetched.catch(() => (fetched = undefined))
  return fetched
}

const CJK = /[\u{4E00}-\u{9FFF}\u{3400}-\u{4DBF}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B73F}\u{2B740}-\u{2B81F}\u{2B820}-\u{2CEAF}\u{F900}-\u{FAFF}\u{2F800}-\u{2FA1F}]/gu
// BERT splits off ASCII symbols too ($, +, ^, |), not only Unicode punctuation.
const PUNCT = /([\p{P}!-/:-@[-`{-~])/u

// Token ids for a text: BertNormalizer (clean, pad CJK, strip accents, lowercase), BertPreTokenizer, then greedy
// longest-match WordPiece. Unknown words are dropped, as Model2Vec drops [UNK].
export function tokenize(text: string, vocab: Map<string, number>): number[] {
  const clean = text
    .replace(/[\t\n\r]/g, ' ')
    .replace(/[\0�\p{C}]/gu, '')
    .replace(/\s/gu, ' ')
    .replace(CJK, c => ` ${c} `)
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase()
  const ids: number[] = []
  for (const word of clean.split(' ').flatMap(w => w.split(PUNCT)).filter(Boolean)) {
    const chars = Array.from(word)
    if (chars.length > 100) continue
    const pieces: number[] = []
    let start = 0
    while (start < chars.length) {
      let end = chars.length
      let id: number | undefined
      for (; end > start; end--) {
        id = vocab.get((start ? '##' : '') + chars.slice(start, end).join(''))
        if (id != null) break
      }
      if (id == null) break
      pieces.push(id)
      start = end
    }
    if (start === chars.length) ids.push(...pieces)
  }
  return ids
}

// The normalized mean of the tokens' vectors; all zeros when no token is known.
export function embed(model: Model, text: string): Float32Array {
  const { dims, scales, values } = model
  const out = new Float32Array(dims)
  const ids = tokenize(text, model.vocab)
  for (const id of ids) for (let d = 0; d < dims; d++) out[d] += values[id * dims + d] * scales[id]
  const norm = Math.hypot(...out)
  if (norm) for (let d = 0; d < dims; d++) out[d] /= norm
  return out
}

// What a quest asks of the person who runs it; its buyer is left out, so working in a field doesn't count as fitting it.
const questText = (q: Quest) =>
  [q.title, q.one_liner, ...q.fit.roles, ...q.fit.industries, ...q.fit.skills, ...(q.fit.synonyms ?? []), ...(q.fit.strong_if ?? [])].join('. ')

export const questVectors = (model: Model, quests: Quest[]) => new Map(quests.map(q => [q.id, embed(model, questText(q))]))

// Cosine similarity of the profile to each quest (both vectors are normalized).
export function similarities(model: Model, profile: string, vectors: Map<string, Float32Array>): Map<string, number> {
  const p = embed(model, profile)
  return new Map([...vectors].map(([id, v]) => [id, v.reduce((s, x, d) => s + x * p[d], 0)]))
}
