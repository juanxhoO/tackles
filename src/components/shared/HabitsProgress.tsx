import React from 'react';
import Card from '../ui/Card';
import ProgressBar from '../ui/Progressbar';

export interface HabitProgressCardProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    title?: string;
    subtitle?: string;
    completed?: number;
    total?: number;
    className?: string;
}

export function HabitProgressCard({
    title = 'Daily Habits',
    subtitle = 'Completed today',
    completed = 3,
    total = 5,
    className = '',
    ...props
}: HabitProgressCardProps) {
    const safeTotal = total > 0 ? total : 1;
    const clampedCompleted = Math.min(Math.max(0, completed), safeTotal);
    const percentage = Math.round((clampedCompleted / safeTotal) * 100);

    const radius = 24;
    const strokeWidth = 5;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset =
        circumference - (percentage / 100) * circumference;

    const progressVariant =
        percentage === 100 ? 'success' : percentage >= 50 ? 'primary' : 'warning';

    const ringStrokeClass =
        percentage === 100
            ? 'stroke-emerald-500'
            : percentage >= 50
                ? 'stroke-blue-600'
                : 'stroke-amber-500';

    return (
        <Card
            variant="elevated"
            padding="md"
            className={`w-full ${className}`}
            {...props}
        >
            <div className="flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                        <h3 className="truncate text-base font-semibold text-slate-900">
                            {title}
                        </h3>
                        <span className="shrink-0 font-mono text-sm font-semibold text-slate-700 tabular-nums">
                            {clampedCompleted}/{safeTotal} habits
                        </span>
                    </div>

                    {subtitle && (
                        <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
                    )}

                    <div className="mt-3">
                        <ProgressBar
                            value={clampedCompleted}
                            max={safeTotal}
                            size="sm"
                            variant={progressVariant}
                        />
                    </div>
                </div>

                {/* Circular percentage indicator */}
                <div
                    role="img"
                    aria-label={`${percentage}% of habits completed`}
                    className="relative flex h-16 w-16 shrink-0 items-center justify-center"
                >
                    <svg
                        className="h-16 w-16 -rotate-90"
                        viewBox="0 0 60 60"
                        aria-hidden="true"
                    >
                        <circle
                            cx="30"
                            cy="30"
                            r={radius}
                            fill="none"
                            strokeWidth={strokeWidth}
                            className="stroke-slate-200"
                        />
                        <circle
                            cx="30"
                            cy="30"
                            r={radius}
                            fill="none"
                            strokeWidth={strokeWidth}
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className={`transition-all duration-300 ease-out ${ringStrokeClass}`}
                        />
                    </svg>
                    <span className="absolute text-xs font-bold text-slate-900 tabular-nums">
                        {percentage}%
                    </span>
                </div>
            </div>
        </Card>
    );
}

export default HabitProgressCard;