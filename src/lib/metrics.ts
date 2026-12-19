import { keyOf, lastDates } from './dates'
import { bestStreak, currentStreak, type DayMap } from './streaks'

export type HabitsDays = Record<string, DayMap>

export function todayCompletion(habitIds: string[], allDays: HabitsDays, today: Date = new Date()) {
  const key = keyOf(today)
  const done = habitIds.filter((id) => !!allDays[id]?.[key]).length
  return { done, total: habitIds.length }
}

/** Average fraction of habits completed per day, over the last 7 days. */
export function weekAverageRatio(habitIds: string[], allDays: HabitsDays, today: Date = new Date()): number {
  if (habitIds.length === 0) return 0
  const dates = lastDates(7, today)
  const sum = dates.reduce((acc, d) => {
    const key = keyOf(d)
    const done = habitIds.filter((id) => !!allDays[id]?.[key]).length
    return acc + done / habitIds.length
  }, 0)
  return sum / dates.length
}

/** How close current streaks are to each habit's own best (capped at 100%). */
export function formRatio(habitIds: string[], allDays: HabitsDays, today: Date = new Date()): number {
  let curSum = 0
  let bestSum = 0
  for (const id of habitIds) {
    const d = allDays[id] ?? {}
    curSum += currentStreak(d, today)
    bestSum += Math.max(bestStreak(d), 1)
  }
  return bestSum === 0 ? 0 : Math.min(1, curSum / bestSum)
}

export function maxCurrentStreak(habitIds: string[], allDays: HabitsDays, today: Date = new Date()): number {
  return habitIds.reduce((max, id) => Math.max(max, currentStreak(allDays[id] ?? {}, today)), 0)
}

export function perfectDaysThisWeek(habitIds: string[], allDays: HabitsDays, today: Date = new Date()): number {
  const dates = lastDates(7, today)
  return dates.filter((d) => {
    const key = keyOf(d)
    return habitIds.every((id) => !!allDays[id]?.[key])
  }).length
}

export function isAtPersonalPeak(days: DayMap, today: Date = new Date()): boolean {
  const best = bestStreak(days)
  return best > 0 && currentStreak(days, today) === best
}
