export type GoalType = 'binary' | 'numeric';

export type MomentOfDay =
  | 'morning'
  | 'afternoon'
  | 'night'
  | 'anytime';

export type WeekdayKey = 'L' | 'M' | 'X' | 'J' | 'V' | 'S' | 'D';

export interface Habit {
  id: string;
  name: string;
  goal?: string;
  completedDates?: string[];
  icon: string;

  goalType: GoalType;
  targetAmount: number | null;
  unit: string | null;

  moment: MomentOfDay;
  frequency: WeekdayKey[];
  reminderTime: string | null;

  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
