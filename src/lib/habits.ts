export type IconKey = 'dumbbell' | 'moon' | 'droplet' | 'sparkle' | 'phoneOff'

export interface Habit {
  id: string
  name: string
  icon: IconKey
}

export const HABITS: Habit[] = [
  { id: 'gym', name: 'Зал', icon: 'dumbbell' },
  { id: 'sleep', name: 'Сон 7+ часов', icon: 'moon' },
  { id: 'water', name: 'Вода 2л+', icon: 'droplet' },
  { id: 'sweep', name: 'Вечерний mind sweep', icon: 'sparkle' },
  { id: 'phone', name: 'Телефон вне спальни после 22:30', icon: 'phoneOff' },
]

export const HABIT_IDS = HABITS.map((h) => h.id)
