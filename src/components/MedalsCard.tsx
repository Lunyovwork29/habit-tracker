import { Icon, type IconName } from '../icons/Icon'

interface Medal {
  icon: IconName
  label: string
  earned: boolean
}

export function MedalsCard({ medals }: { medals: Medal[] }) {
  return (
    <div className="glass-card p-5.5 sm:col-span-2">
      <div className="mb-3.5 text-[11px] font-semibold tracking-[0.12em] text-[var(--faint)] uppercase">Медали недели</div>
      <div className="flex flex-wrap gap-4">
        {medals.map((m) => (
          <div key={m.label} className="flex w-[76px] flex-col items-center gap-2">
            <div
              className={
                'flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[var(--line)] ' +
                (m.earned ? 'text-white shadow-[0_0_18px_var(--glow)]' : 'bg-[var(--card2)] text-[var(--faint)] opacity-50')
              }
              style={
                m.earned
                  ? {
                      background:
                        'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.25), transparent 60%), linear-gradient(135deg, var(--acc), var(--acc2))',
                    }
                  : undefined
              }
            >
              <Icon name={m.icon} className="h-6 w-6" />
            </div>
            <div className={'text-center text-[10.5px] leading-tight ' + (m.earned ? 'text-[var(--mute)]' : 'text-[var(--faint)]')}>
              {m.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
