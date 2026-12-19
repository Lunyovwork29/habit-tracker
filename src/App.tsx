import { useMemo } from 'react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { RingsCard } from './components/RingsCard'
import { StreakBanner } from './components/StreakBanner'
import { GaugeCard } from './components/GaugeCard'
import { HabitCard } from './components/HabitCard'
import { MedalsCard } from './components/MedalsCard'
import { useHabitTracker } from './hooks/useHabitTracker'
import { HABITS, HABIT_IDS } from './lib/habits'
import { bestStreak, currentStreak, type DayMap } from './lib/streaks'
import {
  isAtPersonalPeak,
  maxCurrentStreak,
  perfectDaysThisWeek,
  todayCompletion,
  weekAverageRatio,
  formRatio,
} from './lib/metrics'

function App() {
  const { state, toggleDay, syncEnabled } = useHabitTracker()
  const today = useMemo(() => new Date(), [])

  const todayStats = todayCompletion(HABIT_IDS, state, today)
  const week = weekAverageRatio(HABIT_IDS, state, today)
  const form = formRatio(HABIT_IDS, state, today)
  const bestOverall = maxCurrentStreak(HABIT_IDS, state, today)
  const perfectDays = perfectDaysThisWeek(HABIT_IDS, state, today)
  const atPeak = HABITS.some((h) => isAtPersonalPeak(state[h.id] ?? ({} as DayMap), today))

  const medals = [
    { icon: '🔥', label: 'Серия 3+ дня', earned: bestOverall >= 3 },
    { icon: '🏆', label: 'На пике формы', earned: atPeak },
    { icon: '💯', label: 'Идеальный день', earned: perfectDays >= 1 },
    { icon: '📈', label: 'Активная неделя', earned: week >= 0.5 },
  ]

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />

      <main className="max-w-[920px] flex-1 px-4 py-5.5 pb-16 md:px-9 md:py-8.5">
        <div className="flex items-center justify-between gap-3">
          <Header today={today} />
          {!syncEnabled && (
            <span className="shrink-0 rounded-full border border-[var(--card-border)] bg-[var(--chip-bg)] px-2.5 py-1 text-[10.5px] text-[var(--text-faint)]">
              только локально
            </span>
          )}
        </div>

        <div className="mt-6.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <RingsCard today={todayStats} week={week} form={form} />
          <StreakBanner streak={bestOverall} />
          <GaugeCard weekRatio={week} days={state} today={today} />

          {HABITS.map((h) => {
            const days = state[h.id] ?? {}
            return (
              <HabitCard
                key={h.id}
                habit={h}
                days={days}
                currentStreak={currentStreak(days, today)}
                best={bestStreak(days)}
                today={today}
                onToggleDay={(dateKey) => toggleDay(h.id, dateKey)}
              />
            )
          })}

          <MedalsCard medals={medals} />
        </div>

        <footer className="mt-7 text-center text-[11.5px] text-[var(--text-faint)]">
          {syncEnabled ? 'Синхронизируется между устройствами' : 'Данные хранятся локально, в этом браузере'}
        </footer>
      </main>
    </div>
  )
}

export default App
