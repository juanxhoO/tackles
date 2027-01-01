import { RotateCcw } from 'lucide-react'
import { useHabitStore } from '../stores/useHabitStore'
import { useSettingsStore } from '../stores/useSettingsStore'
import { habitService } from '../services/habit.service'
import { Switch } from '../components/ui/Switch'

export function SettingsPage() {
  const resetDemo = useHabitStore((state) => state.resetDemo)
  const resetHabits = useHabitStore((state) => state.resetHabits)
  const manuallyResetHabits = useSettingsStore(
    (state) => state.manuallyResetHabits,
  )
  const setManuallyResetHabits = useSettingsStore(
    (state) => state.setManuallyResetHabits,
  )

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <h2 className="text-base font-semibold text-slate-100">
          Local Storage & Demo Data
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Habits are saved locally on your device using Zustand persist so the
          PWA works offline.
        </p>

        <button
          type="button"
          onClick={resetDemo}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
        >
          <RotateCcw className="h-4 w-4" />
          Reset example habit
        </button>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <h2 className="text-base font-semibold text-slate-100">
          Manually Reset Habits
        </h2>
        <Switch
          checked={manuallyResetHabits}
          onChange={setManuallyResetHabits}
          description="This is a description for the switch"
        />

        <button
          type="button"
          onClick={() => {
            void habitService.resetAllCompletions()
            resetHabits()
          }}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
        >
          <RotateCcw className="h-4 w-4" />
          Reset habits
        </button>
      </section>
    </div>
  )
}
