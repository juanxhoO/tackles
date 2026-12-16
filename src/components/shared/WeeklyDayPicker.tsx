import type { DayItem } from '../../utils/dates'

export type DayCompletionStatus = 'all' | 'some' | 'none'

interface WeeklyDayPickerProps {
  days: DayItem[]
  selectedDate: string
  onSelectDate: (dateKey: string) => void
  dayStatus?: Record<string, DayCompletionStatus>
}

export function WeeklyDayPicker({
  days,
  selectedDate,
  onSelectDate,
  dayStatus = {},
}: WeeklyDayPickerProps) {
  return (
    <section
      aria-label="Current week"
      className="grid grid-cols-7 gap-1.5"
    >
      {days.map((day) => {
        const isSelected = day.key === selectedDate
        const status = dayStatus[day.key] ?? 'none'

        const dotClass = isSelected
          ? 'bg-slate-950'
          : status === 'all'
            ? 'bg-emerald-400'
            : status === 'some'
              ? 'bg-amber-400'
              : 'bg-slate-700'

        return (
          <button
            key={day.key}
            type="button"
            onClick={() => onSelectDate(day.key)}
            aria-pressed={isSelected}
            aria-current={day.isToday ? 'date' : undefined}
            aria-label={`${day.weekday} ${day.dayNumber}${day.isToday ? ' (today)' : ''}`}
            className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl py-2.5 transition ${isSelected
                ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/25'
                : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80'
              } ${day.isToday && !isSelected ? 'ring-1 ring-emerald-500/50' : ''}`}
          >
            <span
              className={`text-xs font-medium ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}
            >
              {day.weekday}
            </span>
            <span className="font-mono text-xs font-semibold tabular-nums">
              {day.dayNumber}
            </span>
            <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
          </button>
        )
      })}
    </section>
  )
}
