import { useState } from 'react'
import { HABITS } from '../lib/habits'
import { lastDates, keyOf } from '../lib/dates'
import type { HabitsState } from '../lib/storage'
import { useCountUp } from '../hooks/useCountUp'
import { Icon } from '../icons/Icon'

const W = 260
const H = 140
const CX = 130
const CY = 128
const R = 92

function buildTicks() {
  const ticks: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let i = 0; i <= 36; i++) {
    const a = (-180 + i * (180 / 36)) * (Math.PI / 180)
    const inner = R - 10
    ticks.push({
      x1: CX + inner * Math.cos(a),
      y1: CY + inner * Math.sin(a),
      x2: CX + R * Math.cos(a),
      y2: CY + R * Math.sin(a),
    })
  }
  return ticks
}

const LABELS: { t: string; a: number; anchor: 'start' | 'middle' | 'end' }[] = [
  { t: 'Слабо', a: -170, anchor: 'start' },
  { t: 'Так себе', a: -90, anchor: 'middle' },
  { t: 'Хорошо', a: -10, anchor: 'end' },
]

export function GaugeCard({ weekRatio, days, today }: { weekRatio: number; days: HabitsState; today: Date }) {
  const [open, setOpen] = useState(false)
  const animatedRatio = useCountUp(weekRatio)
  const pct = Math.round(animatedRatio * 100)
  const valAngle = (-180 + pct * (180 / 100)) * (Math.PI / 180)
  const startAngle = -180 * (Math.PI / 180)
  const wedgeX = CX + (R - 5) * Math.cos(valAngle)
  const wedgeY = CY + (R - 5) * Math.sin(valAngle)
  const startX = CX + (R - 5) * Math.cos(startAngle)
  const startY = CY + (R - 5) * Math.sin(startAngle)

  const tier = pct < 25 ? 'слабо' : pct < 50 ? 'так себе' : pct < 75 ? 'хорошо' : 'отлично'
  const trend = pct >= 70 ? 'В ритме' : pct >= 40 ? 'Набираешь ход' : 'Начало пути'

  const week = lastDates(7, today)

  return (
    <div className="glass-card p-5.5 text-center sm:col-span-2">
      <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card2)] px-3 py-1.5 text-xs text-[var(--mute)]">
        <Icon name="trendingUp" className="h-3.5 w-3.5 text-[var(--acc2)]" /> <span>{trend}</span> · Цель: 70%+
      </div>

      <div className="relative mx-auto mt-2 max-w-[320px]">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {buildTicks().map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="var(--line)" strokeWidth={2} />
          ))}
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--acc)" />
              <stop offset="50%" stopColor="#f5c84c" />
              <stop offset="100%" stopColor="var(--acc2)" />
            </linearGradient>
          </defs>
          <path d={`M ${CX} ${CY} L ${startX} ${startY} A ${R - 5} ${R - 5} 0 0 1 ${wedgeX} ${wedgeY} Z`} fill="url(#gaugeGrad)" opacity={0.28} />
          {LABELS.map((l) => {
            const rad = (l.a * Math.PI) / 180
            const lx = CX + (R + 14) * Math.cos(rad)
            const ly = CY + (R + 14) * Math.sin(rad)
            return (
              <text key={l.t} x={lx} y={ly} fill="var(--faint)" fontSize={10.5} textAnchor={l.anchor} fontFamily="Onest">
                {l.t}
              </text>
            )
          })}
        </svg>
        <div className="font-numeric glow-text-violet absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[30px]">
          {pct}%
        </div>
      </div>

      <div className="mt-0.5 text-[12.5px] text-[var(--mute)]">среднее выполнение за 7 дней · {tier}</div>
      <button
        className="mt-2.5 cursor-pointer bg-transparent font-[inherit] text-xs text-[var(--faint)] underline"
        onClick={() => setOpen((v) => !v)}
      >
        Точные цифры
      </button>

      {open && (
        <div className="mt-3 flex flex-col gap-1.5 text-left">
          {HABITS.map((h) => {
            const count = week.filter((d) => !!days[h.id]?.[keyOf(d)]).length
            return (
              <div key={h.id} className="flex justify-between border-t border-[var(--line)] pt-1.5 text-[12.5px] text-[var(--mute)]">
                <span>{h.name}</span>
                <span>{count} / 7</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
