import { restaurant } from '../data/restaurant'

/** Horário de hoje no fuso de Paraguaçu Paulista (America/Sao_Paulo), independente do fuso do visitante. */
export function todayIndex(): number {
  const wd = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date())
  const map: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 }
  return map[wd] ?? 0
}

export const todayHours = () => restaurant.hours[todayIndex()]
