import { useState, type FormEvent } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useHabitStore } from '../stores/useHabitStore'

export function HabitsPage() {
  const habits = useHabitStore((state) => state.habits)
  const addHabit = useHabitStore((state) => state.addHabit)
  const removeHabit = useHabitStore((state) => state.removeHabit)

  const [name, setName] = useState('')
  const [goal, setGoal] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    addHabit(name, goal)
    setName('')
    setGoal('')
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
      >
        <h2 className="text-base font-semibold text-slate-100">
          Add a new habit
        </h2>

        <div className="space-y-2.5">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Habit name (e.g., Read 20 minutes)"
            required
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Goal or reminder (optional)"
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          <Plus className="h-4 w-4" />
          Add habit
        </button>
      </form>

      <section className="space-y-2.5">
        <h2 className="text-sm font-medium text-slate-400">
          Your habits ({habits.length})
        </h2>

        {habits.map((habit) => (
          <div
            key={habit.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-slate-100">
                {habit.name}
              </p>
              <p className="text-xs text-slate-400">{habit.goal}</p>
            </div>
            <button
              type="button"
              onClick={() => removeHabit(habit.id)}
              aria-label={`Delete ${habit.name}`}
              className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </section>
    </div>
  )
}
