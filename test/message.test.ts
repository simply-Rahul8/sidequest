import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkMessage, messageBrief, messagePasteable, messagePrompt, messageTag, readMessage } from '../src/message.ts'
import { PASTE_MAX, withinPaste } from '../src/OwnAi.tsx'
import { parseQuestFile, type Quest } from '../src/quest.ts'

const template = parseQuestFile(readFileSync(join(import.meta.dirname, '..', 'quests', '_template.md'), 'utf8')).data as Quest
const q = messageBrief({ ...template, id: 'clinic-desk', title: 'Clinic desk', opening_line: 'Doctor, can I answer your patients on WhatsApp, free for two weeks?' })
const PROFILE = 'Front office executive at a dental clinic since 2021. Handles 60 appointments a day.'
const inputs = messagePrompt(PROFILE, q)[1].content

describe('rewrite my first message: the prompt (roadmap step 7)', () => {
  it('sends the profile, who the message goes to, and the original message', () => {
    const [system, user] = messagePrompt(PROFILE, q)
    expect(system.content).toMatch(/Never invent clients, results, prices/)
    expect(user.content).toContain(`"""\n${PROFILE}\n"""`)
    expect(user.content).toContain('Business: Clinic desk')
    expect(user.content).toContain(`The message goes to: ${template.buyer}`)
    expect(user.content).toContain('Original message: Doctor, can I answer your patients on WhatsApp, free for two weeks?')
  })

  it('keeps the pasted prompt under 15,000 characters with the quest tag', () => {
    const pasted = withinPaste(`HEAD${'a'.repeat(7990)}TAIL`, s => messagePasteable(s, q))
    expect(pasted.length).toBeLessThanOrEqual(PASTE_MAX)
    expect(pasted).toContain('HEAD')
    expect(pasted).toContain(`"tag": "${messageTag(q)}"`)
  })
})

describe('rewrite my first message: the check', () => {
  it('keeps the message, removes links, caps the length and lists figures the prompt lacks', () => {
    expect(checkMessage({ message: '  Doctor,\n\n\n\nI handle 60 appointments a day. Try it free for two weeks? https://x.example  ' }, inputs))
      .toEqual({ message: 'Doctor,\n\nI handle 60 appointments a day. Try it free for two weeks?', unchecked: [] })
    expect(checkMessage({ message: 'Clinics save ₹50,000 and 40% of calls, and I have 10 years in this.' }, inputs)!.unchecked).toEqual(['₹50,000', '40%', '10 years'])
    expect(checkMessage({ message: 'a'.repeat(2000) }, inputs)!.message).toHaveLength(900)
    expect(checkMessage({ message: '   ' }, inputs)).toBeNull()
    expect(checkMessage({ picks: [] }, inputs)).toBeNull()
  })

  it("reads a chatbot's reply, and catches one for another quest", () => {
    const reply = (tag: string) => `Sure! Here it is:\n\`\`\`json\n{"tag": "${tag}", "message": "Doctor, I run a clinic front desk."}\n\`\`\``
    expect(readMessage(reply(messageTag(q)), messageTag(q), inputs)).toEqual({ message: 'Doctor, I run a clinic front desk.', unchecked: [] })
    expect(readMessage(reply(messageTag({ ...q, id: 'other' })), messageTag(q), inputs)).toBe('stale')
    expect(readMessage('I cannot help with that.', messageTag(q), inputs)).toBeNull()
  })
})
