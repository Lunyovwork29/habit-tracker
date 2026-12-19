import { describe, expect, it } from 'vitest'
import { bestStreak, currentStreak, type DayMap } from './streaks'

const SUNDAY = new Date(2026, 11, 20) // 2026-12-20, a Sunday

function days(...keys: string[]): DayMap {
  return Object.fromEntries(keys.map((k) => [k, true])) as DayMap
}

describe('currentStreak', () => {
  it('is 0 with no marks', () => {
    expect(currentStreak({}, SUNDAY)).toBe(0)
  })

  it('counts back from today when today is marked', () => {
    const d = days('2026-12-18', '2026-12-19', '2026-12-20')
    expect(currentStreak(d, SUNDAY)).toBe(3)
  })

  it('counts back from yesterday when today is not marked yet', () => {
    const d = days('2026-12-18', '2026-12-19')
    expect(currentStreak(d, SUNDAY)).toBe(2)
  })

  it('a past run disconnected from today does not count as current', () => {
    // Tue/Wed/Thu marked, but Fri/Sat/Sun (today) are empty — the active
    // chain is broken, so the current streak must read 0.
    const d = days('2026-12-15', '2026-12-16', '2026-12-17')
    expect(currentStreak(d, SUNDAY)).toBe(0)
  })
})

describe('bestStreak', () => {
  it('is 0 with no marks', () => {
    expect(bestStreak({})).toBe(0)
  })

  it('finds a 3-day run even when it is disconnected from today', () => {
    // This is exactly the bug a real user hit: marking Tue/Wed/Thu of a
    // past week, with nothing marked since, must still show "best: 3",
    // not "best: 0".
    const d = days('2026-12-15', '2026-12-16', '2026-12-17')
    expect(bestStreak(d)).toBe(3)
  })

  it('picks the longest of several runs', () => {
    const d = days(
      '2026-12-01',
      '2026-12-02',
      // gap
      '2026-12-10',
      '2026-12-11',
      '2026-12-12',
      '2026-12-13',
      // gap
      '2026-12-20',
    )
    expect(bestStreak(d)).toBe(4)
  })

  it('updates live as days are toggled, regardless of order toggled', () => {
    const d: DayMap = {}
    d['2026-12-17'] = true
    expect(bestStreak(d)).toBe(1)
    d['2026-12-15'] = true
    expect(bestStreak(d)).toBe(1)
    d['2026-12-16'] = true
    expect(bestStreak(d)).toBe(3)
  })
})
