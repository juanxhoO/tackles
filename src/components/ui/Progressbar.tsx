import React from 'react';

const VARIANTS = {
    primary: 'bg-blue-600',
    secondary: 'bg-slate-800',
    success: 'bg-emerald-600',
    warning: 'bg-amber-500',
    danger: 'bg-red-600',
};

const SIZES = {
    xs: 'h-1',
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
};

export type ProgressBarVariant = keyof typeof VARIANTS;
export type ProgressBarSize = keyof typeof SIZES;

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
    value?: number;
    max?: number;
    variant?: ProgressBarVariant;
    size?: ProgressBarSize;
    label?: React.ReactNode;
    showPercentage?: boolean;
    indeterminate?: boolean;
    striped?: boolean;
    barClassName?: string;
}

export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
    (
        {
            value = 0,
            max = 100,
            variant = 'primary',
            size = 'md',
            label,
            showPercentage = false,
            indeterminate = false,
            striped = false,
            className = '',
            barClassName = '',
            ...props
        },
        ref
    ) => {
        const safeMax = max > 0 ? max : 100;
        const clampedValue = Math.min(Math.max(0, value), safeMax);
        const percentage = Math.round((clampedValue / safeMax) * 100);

        const stripeStyle = striped
            ? {
                backgroundImage:
                    'linear-gradient(45deg, rgba(255,255,255,0.2) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.2) 75%, transparent 75%, transparent)',
                backgroundSize: '1rem 1rem',
            }
            : undefined;

        return (
            <div ref={ref} className={`w-full ${className}`} {...props}>
                {(label || showPercentage) && (
                    <div className="flex items-center justify-between mb-1.5 text-sm font-medium text-slate-700">
                        {label && <span>{label}</span>}
                        {showPercentage && !indeterminate && (
                            <span className="text-slate-500 tabular-nums">{percentage}%</span>
                        )}
                    </div>
                )}

                <div
                    role="progressbar"
                    aria-label={typeof label === 'string' ? label : 'Progress'}
                    aria-valuemin={0}
                    aria-valuemax={safeMax}
                    aria-valuenow={indeterminate ? undefined : clampedValue}
                    className={`w-full bg-slate-200 rounded-full overflow-hidden ${SIZES[size] || SIZES.md
                        }`}
                >
                    <div
                        style={{
                            width: indeterminate ? '100%' : `${percentage}%`,
                            ...stripeStyle,
                        }}
                        className={`h-full rounded-full transition-all duration-300 ease-out ${VARIANTS[variant] || VARIANTS.primary
                            } ${indeterminate ? 'animate-pulse' : ''} ${barClassName}`}
                    />
                </div>
            </div>
        );
    }
);

ProgressBar.displayName = 'ProgressBar';

export default ProgressBar;