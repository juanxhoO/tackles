import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { HabitCard } from '../components/shared/HabitCard'
import {
  WeeklyDayPicker,
  type DayCompletionStatus,
} from '../components/shared/WeeklyDayPicker'

import { getWeekDays, toLocalDateKey } from '../utils/dates'
import { useHabits } from '../hooks/useHabits'
import RangeSelector from '../components/shared/RangeSelector'
import HabitProgressCard from '../components/shared/HabitsProgress'
import { habitService } from '../services/habit.service'

export function TodayPage() {
  const navigate = useNavigate()
  const habits = useHabits()

  const [selectedDate, setSelectedDate] = useState(() =>
    toLocalDateKey(new Date()),
  )

  const sortedHabits = useMemo(() => {
    return [...habits].sort((a, b) => {
      const aDone = a.completedDates.includes(selectedDate) ? 1 : 0
      const bDone = b.completedDates.includes(selectedDate) ? 1 : 0
      return aDone - bDone
    })
  }, [habits, selectedDate])

  const weekDays = useMemo(() => getWeekDays(), [])

  const dayStatus = useMemo(() => {
    const statusMap: Record<string, DayCompletionStatus> = {}

    if (habits.length === 0) return statusMap

    for (const day of weekDays) {
      const doneCount = habits.filter((habit) =>
        habit.completedDates.includes(day.key),
      ).length

      statusMap[day.key] =
        doneCount === habits.length
          ? 'all'
          : doneCount > 0
            ? 'some'
            : 'none'
    }

    return statusMap
  }, [habits, weekDays])

  const completedCount = habits.filter((habit) =>
    habit.completedDates.includes(selectedDate),
  ).length

  const handleToggleDate = async (
    habitId: string,
    date: string,
  ) => {
    await habitService.toggleCompletion(habitId, date)
  }

  if (habits.length === 0) {
    return (
      <div className="space-y-4">
        <WeeklyDayPicker
          days={weekDays}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          dayStatus={dayStatus}
        />

        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-8 text-center">
          <p className="text-sm text-slate-300">
            No habits yet.
          </p>

          <Link
            to="/habits"
            className="mt-3 inline-flex rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Create your first habit
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <HabitProgressCard
        completed={completedCount}
        total={habits.length}
      />

      <WeeklyDayPicker
        days={weekDays}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        dayStatus={dayStatus}
      />

      <RangeSelector
        selectedRange={selectedDate}
        onSelectRange={setSelectedDate}
        rangeStatus={dayStatus}
      />

      {sortedHabits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          selectedDate={selectedDate}
          onToggleDate={handleToggleDate}
          onClick={(selectedHabit) =>
            navigate(`/habits/${selectedHabit.id}/edit`)
          }
        />
      ))}
    </div>
  )
}