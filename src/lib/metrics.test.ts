import { describe, expect, it } from 'vitest'
import { maxCurrentStreak, perfectDaysThisWeek, todayCompletion, weekAverageRatio } from './metrics'
import type { HabitsDays } from './metrics'

const SUNDAY = new Date(2026, 11, 20)
const ids = ['gym', 'sleep']

function days(...keys: string[]) {
  return Object.fromEntries(keys.map((k) => [k, true as const]))
}

describe('todayCompletion', () => {
  it('counts only habits marked for the given date', () => {
    const all: HabitsDays = { gym: days('2026-12-20'), sleep: {} }
    expect(todayCompletion(ids, all, SUNDAY)).toEqual({ done: 1, total: 2 })
  })
})

describe('weekAverageRatio', () => {
  it('is 0 when nothing is marked', () => {
    expect(weekAverageRatio(ids, {}, SUNDAY)).toBe(0)
  })

  it('is 1 when every habit is done every day of the week', () => {
    const full = days('2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20')
    const all: HabitsDays = { gym: full, sleep: full }
    expect(weekAverageRatio(ids, all, SUNDAY)).toBe(1)
  })
})

describe('maxCurrentStreak', () => {
  it('takes the best current streak across habits', () => {
    const all: HabitsDays = {
      gym: days('2026-12-19', '2026-12-20'),
      sleep: days('2026-12-20'),
    }
    expect(maxCurrentStreak(ids, all, SUNDAY)).toBe(2)
  })
})

describe('perfectDaysThisWeek', () => {
  it('counts days where every habit was done', () => {
    const all: HabitsDays = {
      gym: days('2026-12-20', '2026-12-19'),
      sleep: days('2026-12-20'),
    }
    expect(perfectDaysThisWeek(ids, all, SUNDAY)).toBe(1)
  })
})
