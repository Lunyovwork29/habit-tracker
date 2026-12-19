import { useMemo, useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { RingsCard } from './components/RingsCard'
import { StreakBanner } from './components/StreakBanner'
import { GaugeCard } from './components/GaugeCard'
import { HabitCard } from './components/HabitCard'
import { MedalsCard } from './components/MedalsCard'
import { Reveal } from './components/Reveal'
import { Toast } from './components/Toast'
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
  const [activeNav, setActiveNav] = useState('Сегодня')
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null)

  const handleNavSelect = (label: string) => {
    setActiveNav(label)
    if (label !== 'Сегодня') {
      const key = Date.now()
      setToast({ text: `«${label}» — скоро`, key })
      setTimeout(() => setToast((t) => (t?.key === key ? null : t)), 1500)
    }
  }

  const todayStats = todayCompletion(HABIT_IDS, state, today)
  const week = weekAverageRatio(HABIT_IDS, state, today)
  const form = formRatio(HABIT_IDS, state, today)
  const bestOverall = maxCurrentStreak(HABIT_IDS, state, today)
  const perfectDays = perfectDaysThisWeek(HABIT_IDS, state, today)
  const atPeak = HABITS.some((h) => isAtPersonalPeak(state[h.id] ?? ({} as DayMap), today))

  const medals = [
    { icon: 'flame' as const, label: 'Серия 3+ дня', earned: bestOverall >= 3 },
    { icon: 'trophy' as const, label: 'На пике формы', earned: atPeak },
    { icon: 'percent' as const, label: 'Идеальный день', earned: perfectDays >= 1 },
    { icon: 'trendingUp' as const, label: 'Активная неделя', earned: week >= 0.5 },
  ]

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar active={activeNav} onSelect={handleNavSelect} />

      <main className="max-w-[920px] flex-1 px-4 py-5.5 pb-16 md:px-9 md:py-8.5">
        <div className="flex items-center justify-between gap-3">
          <Header today={today} />
          {!syncEnabled && (
            <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[10.5px] text-[var(--faint)]">
              только локально
            </span>
          )}
        </div>

        <div className="mt-6.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Reveal delay={0} className="sm:col-span-2">
            <RingsCard today={todayStats} week={week} form={form} />
          </Reveal>
          <Reveal delay={80} className="sm:col-span-2">
            <StreakBanner streak={bestOverall} />
          </Reveal>
          <Reveal delay={160} className="sm:col-span-2">
            <GaugeCard weekRatio={week} days={state} today={today} />
          </Reveal>

          {HABITS.map((h, i) => {
            const days = state[h.id] ?? {}
            return (
              <Reveal key={h.id} delay={240 + i * 60}>
                <HabitCard
                  habit={h}
                  days={days}
                  currentStreak={currentStreak(days, today)}
                  best={bestStreak(days)}
                  today={today}
                  onToggleDay={(dateKey) => toggleDay(h.id, dateKey)}
                />
              </Reveal>
            )
          })}

          <Reveal delay={240 + HABITS.length * 60} className="sm:col-span-2">
            <MedalsCard medals={medals} />
          </Reveal>
        </div>

        <footer className="mt-7 text-center text-[11.5px] text-[var(--faint)]">
          {syncEnabled ? 'Синхронизируется между устройствами' : 'Данные хранятся локально, в этом браузере'}
        </footer>
      </main>

      <Toast key={toast?.key} message={toast?.text ?? null} />
    </div>
  )
}

export default App
