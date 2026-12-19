import type { Habit } from '../lib/habits'
import { keyOf, lastDates, weekdayLabel } from '../lib/dates'
import { Icon } from '../icons/Icon'
import type { DayMap } from '../lib/streaks'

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

  return (
    <div className="glass-card flex flex-col gap-3.5 p-5.5">
      <div className="flex items-center gap-3">
        <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-xl border border-[var(--card-border)] bg-[var(--chip-bg)] text-[var(--pink)]">
          <Icon name={habit.icon} className="h-[18px] w-[18px]" />
        </div>
        <div className="flex-1 text-[15.5px] font-semibold">{habit.name}</div>
        <div
          className={
            'flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1.5 text-[12.5px] font-semibold ' +
            (currentStreak > 0 ? 'border-[rgba(244,114,182,0.4)] text-[var(--pink)]' : 'border-[var(--card-border)] text-[var(--text-dim)]')
          }
        >
          {currentStreak > 0 ? '🔥 ' : ''}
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
              <div className="text-[10px] font-medium text-[var(--text-faint)]">{weekdayLabel(d)}</div>
              <button
                aria-label={`Отметить ${habit.name} за ${dk}`}
                onClick={() => onToggleDay(dk)}
                className={
                  'h-[30px] w-[30px] cursor-pointer rounded-full border-[1.5px] transition-transform active:scale-90 ' +
                  (filled ? 'bg-[var(--pink)] shadow-[0_0_10px_rgba(244,114,182,0.45)]' : 'bg-[#11152c]') +
                  ' ' +
                  (filled ? 'border-[var(--pink)]' : 'border-[var(--card-border)]') +
                  (isToday ? (filled ? ' !border-white' : ' !border-[var(--text-dim)]') : '')
                }
              />
            </div>
          )
        })}
      </div>

      <div className="text-center text-[11px] text-[var(--text-faint)]">
        лучшая серия — {best} дн · нажми на день, чтобы отметить
      </div>
    </div>
  )
}
