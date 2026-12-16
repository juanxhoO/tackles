import React from 'react';

type ChipVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'outline';
type ChipSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<ChipVariant, string> = {
    default: 'bg-slate-100 text-slate-700 border-transparent hover:bg-slate-200/80',
    primary: 'bg-blue-50 text-blue-700 border-blue-200/70 hover:bg-blue-100/80',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200/70 hover:bg-emerald-100/80',
    warning: 'bg-amber-50 text-amber-800 border-amber-200/70 hover:bg-amber-100/80',
    danger: 'bg-red-50 text-red-700 border-red-200/70 hover:bg-red-100/80',
    outline: 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50',
};

const SELECTED_VARIANTS: Record<ChipVariant, string> = {
    default: 'bg-slate-800 text-white border-slate-800 hover:bg-slate-900',
    primary: 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700',
    success: 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700',
    warning: 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600',
    danger: 'bg-red-600 text-white border-red-600 hover:bg-red-700',
    outline: 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800',
};

const SIZES: Record<ChipSize, string> = {
    sm: 'h-6 px-2 text-xs gap-1 rounded-md',
    md: 'h-7 px-2.5 text-xs gap-1.5 rounded-full',
    lg: 'h-8 px-3 text-sm gap-2 rounded-full',
};

export interface ChipProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
    children?: React.ReactNode;
    variant?: ChipVariant;
    size?: ChipSize;
    selected?: boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
    onSelect?: () => void;
    onRemove?: () => void;
    removeLabel?: string;
}

export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
    (
        {
            children,
            variant = 'default',
            size = 'md',
            selected = false,
            disabled = false,
            icon,
            onSelect,
            onRemove,
            removeLabel = 'Remove',
            className = '',
            onClick,
            onKeyDown,
            ...props
        },
        ref
    ) => {
        const isInteractive = Boolean(onSelect) && !disabled;

        const palette = selected
            ? SELECTED_VARIANTS[variant] || SELECTED_VARIANTS.default
            : VARIANTS[variant] || VARIANTS.default;

        const classes = [
            'inline-flex items-center font-medium border select-none transition-colors duration-150 max-w-full',
            SIZES[size] || SIZES.md,
            palette,
            isInteractive
                ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1'
                : '',
            disabled ? 'opacity-50 pointer-events-none' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
            onClick?.(event);
            if (!event.defaultPrevented && isInteractive) {
                onSelect?.();
            }
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
            onKeyDown?.(event);
            if (!event.defaultPrevented && isInteractive) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect?.();
                }
            }
        };

        const handleRemove = (event: React.MouseEvent<HTMLButtonElement>) => {
            event.stopPropagation();
            if (!disabled) {
                onRemove?.();
            }
        };

        return (
            <div
                ref={ref}
                role={isInteractive ? 'button' : undefined}
                tabIndex={isInteractive ? 0 : undefined}
                aria-pressed={isInteractive ? selected : undefined}
                aria-disabled={disabled || undefined}
                onClick={handleClick}
                onKeyDown={handleKeyDown}
                className={classes}
                {...props}
            >
                {icon && (
                    <span className="inline-flex shrink-0 items-center justify-center">
                        {icon}
                    </span>
                )}

                <span className="truncate">{children}</span>

                {onRemove && (
                    <button
                        type="button"
                        disabled={disabled}
                        onClick={handleRemove}
                        aria-label={removeLabel}
                        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full opacity-75 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-1 focus-visible:ring-current"
                    >
                        <svg
                            className="h-3 w-3"
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            aria-hidden="true"
                        >
                            <path d="M3 3l6 6M9 3L3 9" strokeLinecap="round" />
                        </svg>
                    </button>
                )}
            </div>
        );
    }
);

Chip.displayName = 'Chip';

export default Chip;