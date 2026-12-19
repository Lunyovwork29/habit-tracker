import type { DayMap } from './streaks'
import { HABIT_IDS } from './habits'

export type HabitsState = Record<string, DayMap>

const STORAGE_KEY = 'habit-tracker:v1'

export function loadState(): HabitsState {
  const fresh: HabitsState = {}
  for (const id of HABIT_IDS) fresh[id] = {}

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as HabitsState
      for (const id of HABIT_IDS) fresh[id] = parsed[id] ?? {}
      return fresh
    }
  } catch {
    // corrupt or inaccessible storage — fall through to a fresh state
  }
  return fresh
}

export function saveState(state: HabitsState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage full or unavailable (private browsing) — data just won't persist
  }
}
