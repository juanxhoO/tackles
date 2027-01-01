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
  resetHabits: () => void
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
      targetAmount: 2000,
      unit: "ml",
      moment: "morning",
      name: 'Drink 2L of Water',
      frequency: ["L"],
      goalType: "numeric",
      isActive: true,
      reminderTime: "11:00 AM",
      updatedAt: today.toISOString(),
      icon: "",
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
            const currentDates = habit.completedDates ?? []
            const exists = currentDates.includes(dateKey)
            const completedDates = exists
              ? currentDates.filter((d) => d !== dateKey)
              : [...currentDates, dateKey].sort()
            return { ...habit, completedDates }
          }),
        })),

      addHabit: (name, goal) =>
        set((state) => {
          const now = new Date().toISOString()
          const newHabit: Habit = {
            id: crypto.randomUUID(),
            name: name.trim(),
            goal: goal.trim() || 'Daily habit',
            completedDates: [],
            icon: '',
            goalType: 'binary',
            targetAmount: null,
            unit: null,
            moment: 'morning',
            frequency: [],
            reminderTime: null,
            isActive: true,
            createdAt: now,
            updatedAt: now,
          }
          return { habits: [...state.habits, newHabit] }
        }),

      removeHabit: (habitId) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== habitId),
        })),

      resetDemo: () => set({ habits: createInitialHabits() }),

      resetHabits: () =>
        set((state) => ({
          habits: state.habits.map((habit) => ({
            ...habit,
            completedDates: [],
            updatedAt: new Date().toISOString(),
          })),
        })),
    }),
    {
      name: 'tackles:habits-v1',
    },
  ),
)
