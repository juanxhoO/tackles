import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Habit } from '../types'
import { toLocalDateKey } from '../utils/dates'

interface HabitState {
  habits: Habit[]
  toggleDate: (habitId: string, dateKey: string) => void
  addHabit: (name: string, goal: string) => void
  removeHabit: (habitId: string) => void
  resetDemo: () => void
}

function createInitialHabits(): Habit[] {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  const twoDaysAgo = new Date(today)
  twoDaysAgo.setDate(today.getDate() - 2)

  return [
    {
      id: 'drink-water',
      name: 'Drink 2L of Water',
      goal: 'Daily hydration target',
      completedDates: [toLocalDateKey(twoDaysAgo), toLocalDateKey(yesterday)],
      createdAt: today.toISOString(),
    },
  ]
}

export const useHabitStore = create<HabitState>()(
  persist(
    (set) => ({
      habits: createInitialHabits(),

      toggleDate: (habitId, dateKey) =>
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== habitId) return habit
            const exists = habit.completedDates.includes(dateKey)
            const completedDates = exists
              ? habit.completedDates.filter((d) => d !== dateKey)
              : [...habit.completedDates, dateKey].sort()
            return { ...habit, completedDates }
          }),
        })),

      addHabit: (name, goal) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              id: crypto.randomUUID(),
              name: name.trim(),
              goal: goal.trim() || 'Daily habit',
              completedDates: [],
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      removeHabit: (habitId) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== habitId),
        })),

      resetDemo: () => set({ habits: createInitialHabits() }),
    }),
    {
      name: 'tackles:habits-v1',
    },
  ),
)
