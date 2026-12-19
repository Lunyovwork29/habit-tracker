export function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export function keyOf(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(date: Date, n: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + n)
  return next
}

/** Last `count` calendar days ending today (inclusive), oldest first. */
export function lastDates(count: number, today: Date = new Date()): Date[] {
  const out: Date[] = []
  for (let i = count - 1; i >= 0; i--) out.push(addDays(today, -i))
  return out
}

export const WEEKDAY_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

export function weekdayLabel(date: Date): string {
  const idx = date.getDay() === 0 ? 6 : date.getDay() - 1
  return WEEKDAY_LABELS[idx]
}
