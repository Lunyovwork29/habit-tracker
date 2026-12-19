import { useEffect, useRef, useState } from 'react'
import type { Habit } from '../lib/habits'
import { keyOf, lastDates, weekdayLabel } from '../lib/dates'
import { Icon } from '../icons/Icon'
import type { DayMap } from '../lib/streaks'
import { ConfettiBurst } from './ConfettiBurst'

interface HabitCardProps {
  habit: Habit
  days: DayMap
  currentStreak: number
  best: number
  today: Date
  onToggleDay: (dateKey: string) => void
}

export function HabitCard({ habit, days, currentStreak, best, today, onToggleDay }: HabitCardProps) {
  const week = lastDates(7, today)
  const todayKey = keyOf(today)

  const prevBest = useRef(best)
  const [celebrate, setCelebrate] = useState(false)

  useEffect(() => {
    if (best > prevBest.current && best >= 3) {
      setCelebrate(true)
      const t = setTimeout(() => setCelebrate(false), 900)
      prevBest.current = best
      return () => clearTimeout(t)
    }
    prevBest.current = best
  }, [best])

  return (
    <div className="glass-card relative flex flex-col gap-3.5 overflow-hidden p-5.5">
      {celebrate && <ConfettiBurst />}

      <div className="flex items-center gap-3">
        <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card2)] text-[var(--acc)]">
          <Icon name={habit.icon} className="h-[18px] w-[18px]" />
        </div>
        <div className="flex-1 text-[15.5px] font-semibold">{habit.name}</div>
        <div
          className={
            'font-numeric flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1.5 text-[12.5px] ' +
            (currentStreak > 0 ? 'border-[rgba(124,92,255,0.4)] text-[var(--acc)]' : 'border-[var(--line)] text-[var(--mute)]')
          }
        >
          {currentStreak > 0 && <Icon name="flame" className="h-3 w-3" />}
          {currentStreak}д
        </div>
      </div>

      <div className="flex justify-between gap-1.5">
        {week.map((d) => {
          const dk = keyOf(d)
          const filled = !!days[dk]
          const isToday = dk === todayKey
          return (
            <div key={dk} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="text-[10px] font-medium text-[var(--faint)] uppercase">{weekdayLabel(d)}</div>
              <button
                aria-label={`Отметить ${habit.name} за ${dk}`}
                onClick={() => onToggleDay(dk)}
                className={
                  'h-[30px] w-[30px] cursor-pointer rounded-full border-[1.5px] transition-transform duration-300 active:scale-90 ' +
                  (filled ? 'bg-[var(--acc)] shadow-[0_0_10px_rgba(124,92,255,0.5)]' : 'bg-[var(--bg2)]') +
                  ' ' +
                  (filled ? 'border-[var(--acc)]' : 'border-[var(--line)]') +
                  (isToday ? (filled ? ' !border-white' : ' !border-[var(--mute)]') : '')
                }
              />
            </div>
          )
        })}
      </div>

      <div className="text-center text-[11px] text-[var(--faint)]">
        лучшая серия — {best} дн · нажми на день, чтобы отметить
      </div>
    </div>
  )
}
