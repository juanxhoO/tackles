export interface Habit {
    id: string;
    name: string;
    description?: string;
    frequency: 'daily' | 'weekly' | 'custom';
    scheduleDays: number[];
    targetValue?: number;
    unit?: string;
    color: string;
    icon: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}