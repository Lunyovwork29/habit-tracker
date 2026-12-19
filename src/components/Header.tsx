function greetingFor(hour: number): string {
  if (hour < 6) return 'Доброй ночи'
  if (hour < 12) return 'Доброе утро'
  if (hour < 18) return 'Добрый день'
  return 'Добрый вечер'
}

export function Header({ today }: { today: Date }) {
  const greeting = greetingFor(today.getHours())
  const label = today.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' })
  const capitalized = label.charAt(0).toUpperCase() + label.slice(1)

  return (
    <div>
      <h1 className="text-[28px]">{greeting}, Никита</h1>
      <p className="mt-1.5 font-['Onest'] text-sm text-[var(--mute)]">{capitalized}</p>
    </div>
  )
}
