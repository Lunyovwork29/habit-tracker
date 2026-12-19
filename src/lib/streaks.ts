import { addDays, keyOf, parseKey } from './dates'

export type DayMap = Record<string, true>

/**
 * Consecutive marked days ending today, or ending yesterday if today
 * isn't marked yet. This is the "active streak right now" number.
 */
export function currentStreak(days: DayMap, today: Date = new Date()): number {
  let cursor = today
  let streak = 0
  if (!days[keyOf(cursor)]) cursor = addDays(cursor, -1)
  while (days[keyOf(cursor)]) {
    streak++
    cursor = addDays(cursor, -1)
  }
  return streak
}

/**
 * Longest run of consecutive marked days across the ENTIRE recorded
 * history — not just the run ending today. This must be derived fresh
 * from the marks every time: a streak anchored to "today" cannot see a
 * run that happened earlier and was later broken (e.g. marking Tue/Wed/Thu
 * of a past week while today and the days since are unmarked). Deriving
 * it, rather than caching an incrementally-updated "best" field, also
 * means toggling any past day can never leave a stale number behind.
 */
export function bestStreak(days: DayMap): number {
  const keys = Object.keys(days).sort()
  if (keys.length === 0) return 0
  let longest = 1
  let run = 1
  for (let i = 1; i < keys.length; i++) {
    const diff = Math.round((parseKey(keys[i]).getTime() - parseKey(keys[i - 1]).getTime()) / 86_400_000)
    run = diff === 1 ? run + 1 : 1
    if (run > longest) longest = run
  }
  return longest
}
