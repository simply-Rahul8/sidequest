// One-off: fetch the static embedding model at a pinned revision, check it, and write the int8 copy the app and the
// scripts read (public/embed/). Run again only to change models: node scripts/embed-model.ts
// Layout of the .bin: rows and dims as uint32, one float32 scale per row, then rows × dims int8 values.
import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const REPO = 'https://huggingface.co/minishlab/potion-base-4M/resolve/9b3cff412d30be9ae8603fe10224c224f3401869'
const SHA256 = '8a7140edd17ffab30ddcff1135eda127df57abfae856203dbd7b3d061295c31a'
const out = join(import.meta.dirname, '..', 'public', 'embed')

const get = async (file: string) => {
  const res = await fetch(`${REPO}/${file}`)
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}
const [weights, vocab, tokenizer] = await Promise.all([get('model.safetensors'), get('vocab.txt'), get('tokenizer.json')])
if (createHash('sha256').update(weights).digest('hex') !== SHA256) throw new Error('model.safetensors does not match the pinned checksum')

// The vocab file's line order must be the tokenizer's ids, since the app reads ids from it.
const lines = vocab.toString('utf8').replace(/\n$/, '').split('\n')
const ids: Record<string, number> = JSON.parse(tokenizer.toString('utf8')).model.vocab
if (lines.length !== Object.keys(ids).length || lines.some((t, i) => ids[t] !== i)) throw new Error('vocab.txt order differs from tokenizer.json')

// safetensors: an 8-byte header length, a JSON header, then the raw tensors.
const size = Number(weights.readBigUInt64LE(0))
const header = JSON.parse(weights.subarray(8, 8 + size).toString('utf8'))
const name = Object.keys(header).find(k => k !== '__metadata__')!
const { dtype, shape: [rows, dims], data_offsets: [start] } = header[name]
if (dtype !== 'F32' || rows !== lines.length) throw new Error(`unexpected tensor ${name}: ${dtype} ${rows}x${dims}`)
const base = 8 + size + start
const f32 = new Float32Array(rows * dims)
for (let i = 0; i < f32.length; i++) f32[i] = weights.readFloatLE(base + i * 4)

// Each row scaled to ±127 by its own largest value.
const bin = Buffer.alloc(8 + rows * 4 + rows * dims)
bin.writeUInt32LE(rows, 0)
bin.writeUInt32LE(dims, 4)
for (let r = 0; r < rows; r++) {
  const row = f32.subarray(r * dims, (r + 1) * dims)
  const scale = Math.max(...row.map(Math.abs)) / 127 || 1
  bin.writeFloatLE(scale, 8 + r * 4)
  for (let d = 0; d < dims; d++) bin.writeInt8(Math.round(row[d] / scale), 8 + rows * 4 + r * dims + d)
}
mkdirSync(out, { recursive: true })
writeFileSync(join(out, 'potion-base-4M.bin'), bin)
writeFileSync(join(out, 'vocab.txt'), lines.join('\n'))
console.log(`wrote ${rows} x ${dims} (${(bin.length / 1e6).toFixed(1)} MB) and ${lines.length} tokens to public/embed/`)
