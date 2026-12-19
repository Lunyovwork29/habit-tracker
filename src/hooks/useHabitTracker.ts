import { useEffect, useRef, useState } from 'react'
import { HABIT_IDS } from '../lib/habits'
import { loadState, saveState, type HabitsState } from '../lib/storage'
import { pullAll, pushToggle, subscribeRemoteChanges, syncEnabled } from '../sync/sync'

export function useHabitTracker() {
  const [state, setState] = useState<HabitsState>(() => loadState())
  const hydrated = useRef(false)

  // Persist locally on every change.
  useEffect(() => {
    saveState(state)
  }, [state])

  // One-time pull + merge from Supabase, and live updates from other devices.
  useEffect(() => {
    if (!syncEnabled) return

    let cancelled = false

    pullAll().then((remote) => {
      if (cancelled || !remote) return
      setState((local) => {
        const merged: HabitsState = {}
        for (const id of HABIT_IDS) {
          merged[id] = { ...remote[id], ...local[id] } // union: never lose a local-only mark
        }
        return merged
      })
      hydrated.current = true
    })

    const unsubscribe = subscribeRemoteChanges(({ habitId, day, done }) => {
      setState((prev) => {
        const habitDays = { ...prev[habitId] }
        if (done) habitDays[day] = true
        else delete habitDays[day]
        return { ...prev, [habitId]: habitDays }
      })
    })

    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [])

  function toggleDay(habitId: string, dateKey: string) {
    setState((prev) => {
      const habitDays = { ...prev[habitId] }
      const willBeDone = !habitDays[dateKey]
      if (willBeDone) habitDays[dateKey] = true
      else delete habitDays[dateKey]

      void pushToggle(habitId, dateKey, willBeDone)

      return { ...prev, [habitId]: habitDays }
    })
  }

  return { state, toggleDay, syncEnabled }
}
