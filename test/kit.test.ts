import { describe, it, expect, vi, afterEach } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { KIT_SCHEMA, checkKit, kitMarkdown, kitPasteable, kitPrompt, kitTag, readKit, tiers } from '../src/kit.ts'
import { PASTE_MAX, withinPaste } from '../src/OwnAi.tsx'
import { PROVIDERS, cost, runWithKey } from '../src/providers.ts'
import { parseQuestFile, type Quest } from '../src/quest.ts'

const template = parseQuestFile(readFileSync(join(import.meta.dirname, '..', 'quests', '_template.md'), 'utf8')).data as Quest
const q: Quest = { ...template, id: 'clinic-desk', title: 'Clinic desk' } // ₹15,000–40,000 or $300–800 a month
const PROFILE = 'Front office executive at a dental clinic in Guntur since 2021. Handles 60 appointments a day.'
const messages = kitPrompt(PROFILE, q, 'in')
const inputs = messages[1].content
const prices = tiers(q, 'in')

const answer = (over: Record<string, unknown> = {}) => JSON.stringify({
  plan: [1, 2, 3, 4].map(w => ({ week: w, goal: `Goal ${w}`, tasks: [`Task ${w}a`, `Task ${w}b`] })),
  messages: Array.from({ length: 5 }, (_, i) => ({ to: `Clinic owner ${i + 1}`, channel: 'WhatsApp', text: `Hello ${i + 1},\nI run front desks.` })),
  landing: { headline: 'Never miss a patient', subhead: 'A front desk on WhatsApp.', benefits: ['A', 'B', 'C'], steps: ['One', 'Two', 'Three'], offer: 'A free week', cta: 'Book a call', faq: [{ q: 'Is it safe?', a: 'Yes.' }] },
  pricing: [{ name: 'Starter', for: 'One doctor', includes: ['Replies'] }, { name: 'Standard', for: 'Two doctors', includes: ['Replies', 'Reminders'] }, { name: 'Full', for: 'Clinics', includes: ['Everything'] }],
  ...over,
})

describe('launch kit: the prompt (roadmap step 6)', () => {
  it('prices three tiers across the range, the middle at two significant figures, and one tier for a single price', () => {
    expect(tiers(q, 'in')).toEqual([15000, 28000, 40000])
    expect(tiers(q, 'global')).toEqual([300, 550, 800])
    expect(tiers({ ...q, price: { in: { amount: 5000, unit: 'project', source: 'estimate' } } }, 'in')).toEqual([5000])
  })

  it('sends the profile and the quest facts, with the tier prices it must describe', () => {
    expect(messages[0].content).toMatch(/Never invent clients, results, earnings/)
    expect(inputs).toContain(`"""\n${PROFILE}\n"""`)
    expect(inputs).toContain('Price tiers to describe, in order: 1) ₹15,000 a month; 2) ₹28,000 a month; 3) ₹40,000 a month')
    expect(inputs).toContain(`First message: ${q.opening_line}`)
  })

  it('keeps the pasted prompt under 15,000 characters with the quest tag', () => {
    const pasted = withinPaste(`HEAD${'a'.repeat(7990)}TAIL`, s => kitPasteable(s, q, 'in'))
    expect(pasted.length).toBeLessThanOrEqual(PASTE_MAX)
    expect(pasted).toContain('HEAD')
    expect(pasted).toContain('TAIL')
    expect(pasted).toContain(`"tag": "${kitTag(q, 'in')}"`)
    expect(kitTag(q, 'in')).not.toBe(kitTag(q, 'global'))
  })
})

describe('launch kit: the check', () => {
  it('keeps complete sections, numbers the weeks, removes links and repeats, and sets the prices itself', () => {
    const kit = checkKit(answer({
      plan: [{ week: 7, goal: '', tasks: [] }, { week: 9, goal: 'Validate', tasks: ['See https://evil.example now', 'See www.evil.example now'] }],
      pricing: [{ name: 'Starter', for: 'One doctor', includes: ['Replies'], price: 1 }],
    }), inputs, prices)!
    expect(kit.plan).toEqual([{ week: 1, goal: 'Validate', tasks: ['See now'] }])
    expect(kit.messages).toHaveLength(5)
    expect(kit.messages[0].text).toBe('Hello 1,\nI run front desks.')
    expect(kit.pricing.map(t => [t.name, t.price])).toEqual([['Starter', 15000], ['Tier 2', 28000], ['Tier 3', 40000]])
    expect(kit.unchecked).toEqual([])
  })

  it("lists amounts, percentages, multiples and years that neither the quest nor the profile has", () => {
    const kit = checkKit(answer({
      messages: [{ to: 'Owner', channel: 'Email', text: 'Clinics like yours earn ₹50,000 more, a 40% lift, 3x the bookings, from my 10 years. From ₹15k a month, or ₹28,000.' }],
    }), inputs, prices)!
    expect(kit.unchecked).toEqual(['₹50,000', '40%', '3x', '10 years'])
  })

  it('reads a reply wrapped in prose, and catches one for another quest', () => {
    const reply = (tag: string) => `Here is your kit:\n\`\`\`json\n${answer({ tag })}\n\`\`\``
    expect(readKit(reply(kitTag(q, 'in')), kitTag(q, 'in'), inputs, prices)).toMatchObject({ plan: [{ week: 1 }, {}, {}, {}] })
    expect(readKit(answer(), kitTag(q, 'in'), inputs, prices)).not.toBeNull()
    expect(readKit(reply(kitTag(q, 'global')), kitTag(q, 'in'), inputs, prices)).toBe('stale')
    expect(readKit('Sorry, I cannot help with that.', kitTag(q, 'in'), inputs, prices)).toBeNull()
    expect(checkKit(answer({ messages: [] }), inputs, prices)).toBeNull()
  })

  it('writes the whole kit as Markdown with the prices and the figures to check', () => {
    const kit = checkKit(answer({ landing: { headline: 'Never miss a patient', subhead: '', benefits: [], steps: [], offer: '', cta: '', faq: [] } }), inputs, prices)!
    const md = kitMarkdown(q, 'in', { ...kit, unchecked: ['40%'] })
    expect(md).toContain('# Launch kit: Clinic desk')
    expect(md).toContain('### Week 4: Goal 4')
    expect(md).toContain('### 2. Clinic owner 2, WhatsApp')
    expect(md).toContain('### Standard: ₹28,000 a month')
    expect(md).toContain("aren't in the quest or your profile: 40%.")
    expect(md).not.toContain('Offer:')
  })
})

describe('launch kit: streaming on your own key (E37)', () => {
  const sse = (events: unknown[]) => events.map(e => `data: ${typeof e === 'string' ? e : JSON.stringify(e)}\r\n\r\n`).join('')
  function serve(body: string) {
    const f = vi.fn(async (_url: string | URL | Request, _init?: RequestInit) => new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream' } }))
    vi.stubGlobal('fetch', f)
    return f
  }
  const KIT = answer()
  const halves = [KIT.slice(0, 200), KIT.slice(200)]
  const task = (seen: number[]) => ({ schema: KIT_SCHEMA, name: 'launch_kit', onProgress: (n: number) => seen.push(n) })
  afterEach(() => vi.unstubAllGlobals())

  it('prices a kit run at 6,000 answer tokens', () => {
    expect(cost(PROVIDERS.openai.models[1], 9000, 6000)).toBeCloseTo((3000 * 0.1 + 6000 * 0.5) / 1e6)
  })

  it('OpenAI: asks for a stream in the kit schema and assembles the deltas', async () => {
    const f = serve(sse([...halves.map(content => ({ choices: [{ delta: { content }, finish_reason: null }] })), { choices: [{ delta: {}, finish_reason: 'stop' }] }, '[DONE]']))
    const seen: number[] = []
    expect(await runWithKey('openai', 'gpt-6-luna', 'sk-test', messages, task(seen))).toEqual({ ok: true, result: KIT })
    expect(JSON.parse(String(f.mock.calls[0][1]?.body))).toMatchObject({ stream: true, response_format: { json_schema: { name: 'launch_kit', schema: KIT_SCHEMA, strict: true } } })
    expect(seen.at(-1)).toBe(KIT.length)
    serve(sse([{ choices: [{ delta: { content: '{"plan"' }, finish_reason: 'length' }] }]))
    expect(await runWithKey('openai', 'gpt-6-luna', 'sk-test', messages, task([]))).toEqual({ ok: false, error: 'cut' })
  })

  it('Gemini: streams from streamGenerateContent with the key in a header, skipping thought parts', async () => {
    const f = serve(sse([
      { candidates: [{ content: { parts: [{ text: 'Planning…', thought: true }, { text: halves[0] }] } }] },
      { candidates: [{ content: { parts: [{ text: halves[1] }] }, finishReason: 'STOP' }] },
    ]))
    expect(await runWithKey('google', 'gemini-3.8-flash', 'AIza-test', messages, task([]))).toEqual({ ok: true, result: KIT })
    expect(f.mock.calls[0][0]).toBe('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:streamGenerateContent?alt=sse')
    expect(new Headers(f.mock.calls[0][1]?.headers).get('x-goog-api-key')).toBe('AIza-test')
    expect(JSON.parse(String(f.mock.calls[0][1]?.body)).generationConfig.responseJsonSchema).toEqual(KIT_SCHEMA)
  })

  it('Claude: streams through the SDK and keeps the text after a hand-over', async () => {
    const ev = (type: string, rest: object) => `event: ${type}\ndata: ${JSON.stringify({ type, ...rest })}\n\n`
    const f = serve([
      ev('message_start', { message: { id: 'msg_test', type: 'message', role: 'assistant', model: 'claude-opus-5-5', content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } } }),
      ev('content_block_start', { index: 0, content_block: { type: 'text', text: '' } }),
      ...halves.map(text => ev('content_block_delta', { index: 0, delta: { type: 'text_delta', text } })),
      ev('content_block_stop', { index: 0 }),
      ev('message_delta', { delta: { stop_reason: 'end_turn', stop_sequence: null }, usage: { output_tokens: 900 } }),
      ev('message_stop', {}),
    ].join(''))
    const seen: number[] = []
    expect(await runWithKey('anthropic', 'claude-opus-5-5', 'sk-ant-test', messages, task(seen))).toEqual({ ok: true, result: KIT })
    const body = JSON.parse(String(f.mock.calls[0][1]?.body))
    expect(body).toMatchObject({ stream: true, fallbacks: 'default', output_config: { effort: 'medium', format: { type: 'json_schema', schema: KIT_SCHEMA } } })
    expect(seen).toEqual([200, KIT.length])
  })
})
