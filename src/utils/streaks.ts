import { toLocalDateKey } from './dates'

export function calculateStreak(completedDates: string[]): number {
  const completed = new Set(completedDates)
  const cursor = new Date()

  // Allow streak to continue from yesterday if today hasn't been checked yet
  if (!completed.has(toLocalDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1)
  }

  let streak = 0
  while (completed.has(toLocalDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

