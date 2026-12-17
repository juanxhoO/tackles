import Dexie, { type EntityTable } from 'dexie';


import type { HabitEntry } from './schemas/habit-entry.schema';
import type { Habit } from '../../types';

class HabitDatabase extends Dexie {
    habits!: EntityTable<Habit, 'id'>;
    habitEntries!: EntityTable<HabitEntry, 'id'>;

    constructor() {
        super('HabitTrackerDB');

        this.version(1).stores({
            habits: 'id, name, frequency, isActive, createdAt',
            habitEntries: 'id, habitId, entryDate, [habitId+entryDate]',
        });
    }
}

export const db = new HabitDatabase();