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

      <div className="mt-4 grid grid-cols-7 gap-2">
        {last7Days.map((day) => {
          const done = completedSet.has(day.key)
          return (
            <button
              key={day.key}
              type="button"
              onClick={() => onToggleDate(habit.id, day.key)}
              aria-pressed={done}
              aria-label={`${habit.name} on ${day.weekday} ${day.dayNumber}: ${done ? 'completed' : 'not completed'}`}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl py-2 text-xs transition ${done
                ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/25'
                : 'border border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70'
                } ${day.isToday ? 'ring-2 ring-emerald-400/60 ring-offset-2 ring-offset-slate-900' : ''}`}
            >
              <span
                className={`text-[10px] font-medium ${done ? 'text-slate-900' : 'text-slate-400'}`}
              >
                {day.weekday}
              </span>
              <span className="mt-0.5 text-sm font-semibold">
                {day.dayNumber}
              </span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={() => onToggleDate(habit.id, activeDateKey)}
        className={`mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${isDoneOnSelectedDate
          ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/20'
          : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
          }`}
      >
        <Check className="h-4 w-4" />
        {isDoneOnSelectedDate
          ? `Completed${isTodaySelected ? ' today' : ''} — tap to undo`
          : `Mark ${isTodaySelected ? 'today' : activeDateKey} complete`}
      </button>
    </article>
  )
}

