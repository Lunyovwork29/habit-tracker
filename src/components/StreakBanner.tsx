export function StreakBanner({ streak }: { streak: number }) {
  return (
    <div
      className="glass-card flex items-center justify-between p-5.5 sm:col-span-2"
      style={{ background: 'linear-gradient(90deg, rgba(244,114,182,0.22), rgba(167,139,250,0.14))', borderColor: 'rgba(244,114,182,0.3)' }}
    >
      <div>
        <div className="mb-1.5 text-[11px] font-semibold tracking-[0.12em] text-[var(--text-faint)] uppercase">
          Лучшая серия сейчас
        </div>
        <div className="glow-text-pink text-[28px] font-medium">
          {streak} <span className="ml-1.5 text-[13px] font-medium text-[var(--text-dim)]">{streak === 1 ? 'день подряд' : 'дней подряд'}</span>
        </div>
      </div>
      <div className="text-[22px]">🔥</div>
    </div>
  )
}
