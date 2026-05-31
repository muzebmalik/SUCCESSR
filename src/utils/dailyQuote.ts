import { DAILY_QUOTES, type DailyQuote } from '../data/quotes'

/** Stable numeric seed from a date string (yyyy-MM-dd). */
function dateSeed(dateKey: string): number {
  let hash = 0
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash << 5) - hash + dateKey.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export function getDailyQuote(reference = new Date()): DailyQuote {
  const key = reference.toISOString().slice(0, 10)
  const index = dateSeed(key) % DAILY_QUOTES.length
  return DAILY_QUOTES[index]
}
