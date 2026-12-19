import { DotRing } from './DotRing'
import { useCountUp } from '../hooks/useCountUp'

const ACC = 'var(--acc)'
const ACC2 = 'var(--acc2)'
const YEL = '#f5c84c'

interface RingLegendRow {
  color: string
  label: string
  sub: string
  pct: number
}

export function RingsCard({ today, week, form }: { today: { done: number; total: number }; week: number; form: number }) {
  const todayFraction = today.total ? today.done / today.total : 0
  const animatedToday = useCountUp(todayFraction)
  const animatedWeek = useCountUp(week)
  const animatedForm = useCountUp(form)

  const rows: RingLegendRow[] = [
    { color: ACC, label: 'Сегодня', sub: `${today.done} из ${today.total} привычек`, pct: Math.round(animatedToday * 100) },
    { color: ACC2, label: 'Неделя', sub: 'среднее выполнение за 7 дней', pct: Math.round(animatedWeek * 100) },
    { color: YEL, label: 'Форма', sub: 'текущие серии к лучшим', pct: Math.round(animatedForm * 100) },
  ]

  return (
    <div className="glass-card flex flex-col gap-6 p-5.5 sm:col-span-2 sm:flex-row sm:items-center">
      <div className="shrink-0 text-center sm:text-left">
        <div className="mb-3.5 text-[11px] font-semibold tracking-[0.12em] text-[var(--faint)] uppercase">Кольца дня</div>
        <div className="relative mx-auto h-[170px] w-[170px]">
          <DotRing cx={85} cy={85} radius={78} dotSize={6} fraction={animatedToday} totalDots={34} color={ACC} />
          <DotRing cx={85} cy={85} radius={56} dotSize={6} fraction={animatedWeek} totalDots={26} color={ACC2} />
          <DotRing cx={85} cy={85} radius={34} dotSize={6} fraction={animatedForm} totalDots={16} color={YEL} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline gap-2.5">
            <div className="mb-0.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: row.color, boxShadow: `0 0 8px ${row.color}` }} />
            <div>
              <span className="text-sm font-medium">{row.label}</span>
              <span className="mt-0.5 block text-[11.5px] text-[var(--faint)]">{row.sub}</span>
            </div>
            <div className="font-numeric ml-auto text-sm text-[var(--mute)]">{row.pct}%</div>
          </div>
        ))}
      </div>
    </div>
  )
}
