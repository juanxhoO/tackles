import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../infrastructure/database/db'

export function useHabits() {
    const habits = useLiveQuery(
        async () => {
            const [allHabits, allEntries] = await Promise.all([
                db.habits.filter((habit) => habit.isActive).toArray(),
                db.habitEntries.toArray(),
            ])

            return allHabits.map((habit) => ({
                ...habit,
                completedDates: allEntries
                    .filter((entry) => entry.habitId === habit.id)
                    .map((entry) => entry.entryDate),
            }))
        },
        [],
        [],
    )

    return habits
}