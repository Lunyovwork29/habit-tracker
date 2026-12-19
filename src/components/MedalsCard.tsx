interface Medal {
  icon: string
  label: string
  earned: boolean
}

export function MedalsCard({ medals }: { medals: Medal[] }) {
  return (
    <div className="glass-card p-5.5 sm:col-span-2">
      <div className="mb-3.5 text-[11px] font-semibold tracking-[0.12em] text-[var(--text-faint)] uppercase">Медали недели</div>
      <div className="flex flex-wrap gap-4">
        {medals.map((m) => (
          <div key={m.label} className="flex w-[76px] flex-col items-center gap-2">
            <div
              className={
                'flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[var(--card-border)] text-[22px] ' +
                (m.earned
                  ? 'shadow-[0_0_18px_var(--glow-pink)]'
                  : 'bg-[var(--chip-bg)] opacity-40 grayscale')
              }
              style={
                m.earned
                  ? {
                      background:
                        'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.25), transparent 60%), linear-gradient(135deg, var(--pink), var(--violet))',
                    }
                  : undefined
              }
            >
              {m.icon}
            </div>
            <div className={'text-center text-[10.5px] leading-tight ' + (m.earned ? 'text-[var(--text-dim)]' : 'text-[var(--text-faint)]')}>
              {m.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
