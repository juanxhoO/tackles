import { habitRepository } from '../infrastructure/database/repositories/habit.repository';
import { db } from '../infrastructure/database/db'

import type {
    Habit,
    GoalType,
    MomentOfDay,
    WeekdayKey,
} from '../types';

export interface CreateHabitInput {
    name: string;
    icon: string;
    goalType: GoalType;
    targetAmount: number;
    unit: string;
    moment: MomentOfDay;
    frequency: WeekdayKey[];
    reminderTime: string;
}

export const habitService = {
    async toggleCompletion(habitId: string, date: string) {
        const existingEntry = await db.habitEntries
            .where('[habitId+entryDate]')
            .equals([habitId, date])
            .first()

        if (existingEntry) {
            await db.habitEntries.delete(existingEntry.id)
            return
        }

        const now = new Date().toISOString()

        await db.habitEntries.add({
            id: crypto.randomUUID(),
            habitId,
            entryDate: date,
            value: 1,
            createdAt: now,
            updatedAt: now,
        })
    },

    async create(input: CreateHabitInput): Promise<Habit> {
        const now = new Date().toISOString();

        const habit: Habit = {
            id: crypto.randomUUID(),
            name: input.name.trim(),
            icon: input.icon,

            goalType: input.goalType,
            targetAmount: input.goalType === 'numeric' ? input.targetAmount : null,
            unit: input.goalType === 'numeric' ? input.unit : null,

            moment: input.moment,
            frequency: input.frequency,
            reminderTime: input.reminderTime || null,

            isActive: true,
            createdAt: now,
            updatedAt: now,
        };

        await habitRepository.create(habit);

        return habit;
    },

    async getAll(): Promise<Habit[]> {
        return habitRepository.findAll();
    },

    async getById(id: string): Promise<Habit | undefined> {
        return habitRepository.findById(id);
    },

    async update(id: string, input: CreateHabitInput): Promise<void> {
        await habitRepository.update(id, {
            name: input.name.trim(),
            icon: input.icon,
            goalType: input.goalType,
            targetAmount: input.goalType === 'numeric' ? input.targetAmount : null,
            unit: input.goalType === 'numeric' ? input.unit : null,
            moment: input.moment,
            frequency: input.frequency,
            reminderTime: input.reminderTime || null,
        });
    },

    async delete(id: string): Promise<void> {
        await db.habitEntries.where('habitId').equals(id).delete();
        await habitRepository.delete(id);
    },

    async resetAllCompletions(): Promise<void> {
        await db.habitEntries.clear();
    },
};