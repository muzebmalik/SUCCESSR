import { format, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns'

export function todayKey(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function formatDisplayDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d, yyyy')
}

export function getWeekDays(reference = new Date()): { key: string; label: string; date: Date }[] {
  const start = startOfWeek(reference, { weekStartsOn: 1 })
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(start, i)
    return {
      key: format(date, 'yyyy-MM-dd'),
      label: format(date, 'EEE'),
      date,
    }
  })
}

export function isToday(dateStr: string): boolean {
  return isSameDay(parseISO(dateStr), new Date())
}

export function dayOfWeek(): number {
  return new Date().getDay()
}
