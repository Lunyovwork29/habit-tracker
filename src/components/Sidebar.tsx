import { Icon, type IconName } from '../icons/Icon'

const NAV_ITEMS: { icon: IconName; label: string }[] = [
  { icon: 'sun', label: 'Сегодня' },
  { icon: 'calendar', label: 'Неделя' },
  { icon: 'notebook', label: 'Заметки' },
  { icon: 'target', label: 'Цели' },
  { icon: 'user', label: 'Я' },
]

export function Sidebar({ active, onSelect }: { active: string; onSelect: (label: string) => void }) {
  return (
    <aside className="flex w-full shrink-0 gap-2 overflow-x-auto border-b border-[var(--line)] bg-[var(--bg2)] p-3.5 md:w-[232px] md:flex-col md:gap-1.5 md:overflow-visible md:border-r md:border-b-0 md:p-6.5">
      <div className="hidden items-center gap-2.5 px-2.5 pb-5.5 md:flex">
        <div className="logo-blob relative h-8.5 w-8.5 shrink-0">
          <span className="relative flex h-full w-full items-center justify-center text-[15px] font-bold text-white">
            Н
          </span>
        </div>
        <div className="font-display text-base leading-tight">
          Трекер
          <small className="block font-['Onest'] text-[11.5px] font-normal text-[var(--faint)]">Никиты</small>
        </div>
      </div>

      {NAV_ITEMS.map((item) => {
        const isActive = item.label === active
        return (
          <button
            key={item.label}
            onClick={() => onSelect(item.label)}
            className={
              'flex shrink-0 cursor-pointer items-center gap-3 rounded-full border border-transparent px-3 py-2.5 text-left text-[14.5px] font-medium transition-all duration-300 select-none ' +
              (isActive ? 'bg-[var(--card2)] text-[var(--fg)] shadow-[0_0_22px_var(--glow)]' : 'text-[var(--mute)] hover:border-[var(--line)] hover:text-[var(--fg)]')
            }
          >
            <div
              className={
                'flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-[9px] border transition-colors duration-300 ' +
                (isActive
                  ? 'border-transparent bg-gradient-to-br from-[var(--acc)] to-[var(--acc2)] text-white shadow-[0_0_12px_var(--glow)]'
                  : 'border-[var(--line)] bg-[var(--card2)] text-[var(--mute)]')
              }
            >
              <Icon name={item.icon} className="h-4 w-4" />
            </div>
            <span className="hidden md:inline">{item.label}</span>
          </button>
        )
      })}
    </aside>
  )
}
