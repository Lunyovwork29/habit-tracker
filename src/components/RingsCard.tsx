import { DotRing } from './DotRing'

interface RingLegendRow {
  color: string
  label: string
  sub: string
  pct: number
}

export function RingsCard({ today, week, form }: { today: { done: number; total: number }; week: number; form: number }) {
  const rows: RingLegendRow[] = [
    { color: '#f472b6', label: 'Сегодня', sub: `${today.done} из ${today.total} привычек`, pct: Math.round((today.total ? today.done / today.total : 0) * 100) },
    { color: '#2dd4ee', label: 'Неделя', sub: 'среднее выполнение за 7 дней', pct: Math.round(week * 100) },
    { color: '#a78bfa', label: 'Форма', sub: 'текущие серии к лучшим', pct: Math.round(form * 100) },
  ]

  return (
    <div className="glass-card flex flex-col gap-6 p-5.5 sm:col-span-2 sm:flex-row sm:items-center">
      <div className="shrink-0 text-center sm:text-left">
        <div className="mb-3.5 text-[11px] font-semibold tracking-[0.12em] text-[var(--text-faint)] uppercase">Кольца дня</div>
        <div className="relative mx-auto h-[170px] w-[170px]">
          <DotRing cx={85} cy={85} radius={78} dotSize={6} fraction={today.total ? today.done / today.total : 0} totalDots={34} color="#f472b6" />
          <DotRing cx={85} cy={85} radius={56} dotSize={6} fraction={week} totalDots={26} color="#2dd4ee" />
          <DotRing cx={85} cy={85} radius={34} dotSize={6} fraction={form} totalDots={16} color="#a78bfa" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline gap-2.5">
            <div className="mb-0.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: row.color }} />
            <div>
              <span className="text-sm font-medium">{row.label}</span>
              <span className="mt-0.5 block text-[11.5px] text-[var(--text-faint)]">{row.sub}</span>
            </div>
            <div className="ml-auto text-sm font-medium text-[var(--text-dim)]">{row.pct}%</div>
          </div>
        ))}
      </div>
    </div>
  )
}
