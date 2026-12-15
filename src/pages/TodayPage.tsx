import { Link } from 'react-router-dom'
import { HabitCard } from '../components/shared/HabitCard'
import { useHabitStore } from '../stores/useHabitStore'

export function TodayPage() {
  const habits = useHabitStore((state) => state.habits)
  const toggleDate = useHabitStore((state) => state.toggleDate)

  if (habits.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-8 text-center">
        <p className="text-sm text-slate-300">No habits yet.</p>
        <Link
          to="/habits"
          className="mt-3 inline-flex rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Create your first habit
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} onToggleDate={toggleDate} />
      ))}
    </div>
  )
}
