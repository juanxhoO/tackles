import { useMemo } from 'react'
import { Check, Droplets, Flame } from 'lucide-react'
import type { Habit } from '../../types'
import { getLastNDays } from '../../utils/dates'
import { calculateStreak } from '../../utils/streaks'

interface HabitCardProps {
  habit: Habit
  selectedDate?: string
  onToggleDate: (habitId: string, dateKey: string) => void
}

export function HabitCard({
  habit,
  selectedDate,
  onToggleDate,
}: HabitCardProps) {
  const last7Days = useMemo(() => getLastNDays(7), [])
  const todayKey = last7Days[last7Days.length - 1].key
  const activeDateKey = selectedDate ?? todayKey
  const completedSet = useMemo(
    () => new Set(habit.completedDates),
    [habit.completedDates],
  )

  const isDoneOnSelectedDate = completedSet.has(activeDateKey)
  const isTodaySelected = activeDateKey === todayKey
  const streak = useMemo(
    () => calculateStreak(habit.completedDates),
    [habit.completedDates],
  )

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              {habit.name}
            </h2>
            <p className="text-xs text-slate-400">{habit.goal}</p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-1 text-xs font-medium text-slate-200 ring-1 ring-slate-800">
          <Flame className="h-3.5 w-3.5 text-amber-400" />
          <span>
            {streak} {streak === 1 ? 'day' : 'days'}
          </span>
        </div>
      </div>
    </article>
  )
}

