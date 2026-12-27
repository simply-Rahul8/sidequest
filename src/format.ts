// How quest figures, dates, sources and bodies read on a card. Prices stay in each market's own currency (E47).
import type { Evidence, Price, Quest } from './quest.ts'

export type Market = 'in' | 'global'
// A profile that doesn't name a place still gets Indian prices first when the browser is set to Indian time.
export const IST = ['Asia/Kolkata', 'Asia/Calcutta'].includes(Intl.DateTimeFormat().resolvedOptions().timeZone)

const INR = new Intl.NumberFormat('en-IN')
const USD = new Intl.NumberFormat('en-US')
export const num = (m: Market, n: number) => (m === 'in' ? INR : USD).format(n)
export const money = (m: Market, n: number) => `${m === 'in' ? '₹' : '$'}${num(m, n)}`

export const PER = { month: 'a month', year: 'a year', project: 'a project', 'one-time': 'one-time' } as const
export const amountText = (m: Market, p: Price) => (Array.isArray(p.amount) ? `${money(m, p.amount[0])}–${num(m, p.amount[1])}` : money(m, p.amount))
export const priceText = (m: Market, p: Price) => `${amountText(m, p)} ${PER[p.unit]}`

// The market a quest is shown in: the member's own when the quest sells there, otherwise the one it has.
export function marketFor(q: Quest, region: 'IN' | 'global'): Market {
  if (region === 'IN') return q.price.in ? 'in' : 'global'
  return q.price.global ? 'global' : 'in'
}

const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const dateText = (iso: string) => DAY.format(new Date(`${iso}T00:00:00Z`))
// E46: evidence older than 180 days is flagged for a re-check.
export const stale = (e: Evidence, today = new Date()) => (+today - +new Date(`${e.checked}T00:00:00Z`)) / 864e5 > 180
export const host = (url: string) => new URL(url).hostname.replace(/^(www|to|m)\./, '')

// Quest bodies are paragraphs that open with a bold lead-in. They render as text, never as HTML (E32, E45).
export function paragraphs(body: string): { lead: string; text: string }[] {
  return body.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
    const m = /^\*\*(.+?)\*\*\s*([\s\S]*)$/.exec(p)
    return { lead: m ? m[1] : '', text: (m ? m[2] : p).replaceAll('**', '') }
  })
}

// E5: the share of letters outside the Latin script. Above 0.3 the free matcher warns that it reads English best.
export function nonLatinShare(text: string): number {
  const letters = text.match(/\p{L}/gu)?.length ?? 0
  return letters ? 1 - (text.match(/\p{Script=Latin}/gu)?.length ?? 0) / letters : 0
}
