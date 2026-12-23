import { Flame, CheckCheck } from 'lucide-react'
import { calculateStreak } from '../utils/streaks'
import { useHabitStore } from '../stores/useHabitStore'

export function StatsPage() {
  const habits = useHabitStore((state) => state.habits)

  const totalCheckIns = habits.reduce(
    (sum, habit) => sum + (habit.completedDates || []).length,
    0,
  )
  const bestStreak = habits.reduce(
    (max, habit) => Math.max(max, calculateStreak(habit.completedDates || [])),
    0,
  )

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            Best active streak
          </div>
          <p className="mt-1.5 text-2xl font-bold text-slate-100">
            {bestStreak} {bestStreak === 1 ? 'day' : 'days'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <CheckCheck className="h-3.5 w-3.5 text-emerald-400" />
            Total check-ins
          </div>
          <p className="mt-1.5 text-2xl font-bold text-slate-100">
            {totalCheckIns}
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <h2 className="mb-3 text-sm font-semibold text-slate-200">
          By habit
        </h2>
        <div className="space-y-3">
          {habits.map((habit) => {
            const streak = calculateStreak(habit.completedDates || [])
            return (
              <div
                key={habit.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-sm"
              >
                <span className="font-medium text-slate-100">{habit.name}</span>
                <span className="text-xs text-slate-400">
                  {streak}d streak · {(habit.completedDates || []).length} total
                </span>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
