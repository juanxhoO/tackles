import { db } from '../db';
import type { Habit } from '../../../types';

export const habitRepository = {
    async create(habit: Habit): Promise<void> {
        await db.habits.add(habit);
    },

    async findAll(): Promise<Habit[]> {
        return db.habits
            .filter((habit) => habit.isActive)
            .toArray();
    },

    async findById(id: string): Promise<Habit | undefined> {
        return db.habits.get(id);
    },

    async update(id: string, data: Partial<Habit>): Promise<void> {
        await db.habits.update(id, {
            ...data,
            updatedAt: new Date().toISOString(),
        });
    },

    async delete(id: string): Promise<void> {
        await db.habits.delete(id);
    },
};