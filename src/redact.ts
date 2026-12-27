// E6: contact details never go to an AI. Emails, links and phone numbers are replaced before any AI path, and counted.
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g
const LINK = /\b(?:https?:\/\/|www\.)\S+|\b(?:linkedin|github)\.com\/\S+/gi
// Runs of digits with spaces, dots, dashes or brackets. Only ten or more digits count as a phone, so "2019 - 2023" stays.
const DIGITS = /\+?\d[\d\s().-]{7,}\d/g

export function redact(text: string): { text: string; removed: number } {
  let removed = 0
  const out = text
    .replace(EMAIL, () => (removed++, '[email]'))
    .replace(LINK, () => (removed++, '[link]'))
    .replace(DIGITS, s => (s.replace(/\D/g, '').length >= 10 ? (removed++, '[phone]') : s))
  return { text: out, removed }
}
