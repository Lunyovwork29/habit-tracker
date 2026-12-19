import { useCountUp } from '../hooks/useCountUp'
import { Icon } from '../icons/Icon'

export function StreakBanner({ streak }: { streak: number }) {
  const animated = Math.round(useCountUp(streak))

  return (
    <div
      className="glass-card flex items-center justify-between p-5.5 sm:col-span-2"
      style={{ background: 'linear-gradient(90deg, rgba(124,92,255,0.18), rgba(34,211,166,0.1))', borderColor: 'rgba(124,92,255,0.28)' }}
    >
      <div>
        <div className="mb-1.5 text-[11px] font-semibold tracking-[0.12em] text-[var(--faint)] uppercase">
          Лучшая серия сейчас
        </div>
        <div className="font-numeric glow-text-pink text-[28px]">
          {animated} <span className="ml-1.5 font-['Onest'] text-[13px] font-medium text-[var(--mute)]">{streak === 1 ? 'день подряд' : 'дней подряд'}</span>
        </div>
      </div>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--card2)] text-[var(--acc)]">
        <Icon name="flame" className="h-5 w-5" />
      </div>
    </div>
  )
}
