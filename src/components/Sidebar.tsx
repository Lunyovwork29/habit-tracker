import { Icon, type IconName } from '../icons/Icon'

const NAV_ITEMS: { icon: IconName; label: string; active?: boolean }[] = [
  { icon: 'sun', label: 'Сегодня', active: true },
  { icon: 'calendar', label: 'Неделя' },
  { icon: 'notebook', label: 'Заметки' },
  { icon: 'target', label: 'Цели' },
  { icon: 'user', label: 'Я' },
]

export function Sidebar() {
  return (
    <aside className="w-full shrink-0 border-b border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] p-3.5 md:w-[232px] md:flex-col md:gap-1.5 md:overflow-visible md:border-b-0 md:border-r md:p-6.5 flex gap-2 overflow-x-auto">
      <div className="hidden items-center gap-2.5 px-2.5 pb-5.5 md:flex">
        <div className="logo-blob relative h-8.5 w-8.5 shrink-0">
          <span />
          <span />
          <span />
        </div>
        <div className="text-base leading-tight font-semibold">
          Трекер
          <small className="block text-[11.5px] font-normal text-[var(--text-faint)]">Никиты</small>
        </div>
      </div>

      {NAV_ITEMS.map((item) => (
        <div
          key={item.label}
          className={
            'flex shrink-0 items-center gap-3 rounded-full px-3 py-2.5 text-[14.5px] font-medium select-none ' +
            (item.active
              ? 'bg-[var(--pill-active)] text-[var(--text)] shadow-[0_0_22px_var(--glow-pink)]'
              : 'text-[var(--text-dim)]')
          }
        >
          <div
            className={
              'flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-[9px] border border-[var(--card-border)] ' +
              (item.active
                ? 'bg-gradient-to-br from-[#ffe9b8] to-[#ffb37a] text-[#3a2410] shadow-[0_0_12px_rgba(255,179,122,0.6)]'
                : 'bg-[var(--chip-bg)] text-[var(--text-dim)]')
            }
          >
            <Icon name={item.icon} className="h-4 w-4" />
          </div>
          <span className="hidden md:inline">{item.label}</span>
        </div>
      ))}
    </aside>
  )
}
