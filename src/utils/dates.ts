export interface DayItem {
  key: string
  weekday: string
  dayNumber: number
  isToday: boolean
}

export function toLocalDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getLastNDays(days: number): DayItem[] {
  const today = new Date()
  const result: DayItem[] = []

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today)
    date.setDate(today.getDate() - offset)
    result.push({
      key: toLocalDateKey(date),
      weekday: date.toLocaleDateString(undefined, { weekday: 'short' }),
      dayNumber: date.getDate(),
      isToday: offset === 0,
    })
  }

  return result
}

export function getWeekDays(referenceDate = new Date()): DayItem[] {
  const todayKey = toLocalDateKey(new Date())
  const startOfWeek = new Date(referenceDate)
  // Monday = 0, Sunday = 6
  const mondayOffset = (startOfWeek.getDay() + 6) % 7
  startOfWeek.setDate(startOfWeek.getDate() - mondayOffset)

  const result: DayItem[] = []
  for (let i = 0; i < 7; i += 1) {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + i)
    const key = toLocalDateKey(date)
    result.push({
      key,
      weekday: date
        .toLocaleDateString(undefined, { weekday: 'narrow' })
        .toUpperCase(),
      dayNumber: date.getDate(),
      isToday: key === todayKey,
    })
  }

  return result
}

