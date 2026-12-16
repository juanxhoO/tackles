import React from 'react';

type CardVariant = 'elevated' | 'outlined' | 'subtle' | 'ghost';
type CardPadding = 'none' | 'sm' | 'md' | 'lg';
type CardFooterAlign = 'left' | 'center' | 'right' | 'between';

const VARIANTS: Record<CardVariant, string> = {
    elevated: 'bg-white border-slate-200/80 shadow-sm',
    outlined: 'bg-white border-slate-300 shadow-none',
    subtle: 'bg-slate-50 border-slate-200/70 shadow-none',
    ghost: 'bg-transparent border-transparent shadow-none',
};

const PADDING: Record<CardPadding, string> = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-7',
};

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
    children?: React.ReactNode;
    variant?: CardVariant;
    padding?: CardPadding;
    interactive?: boolean;
    disabled?: boolean;
    as?: React.ElementType;
    className?: string;
}

export const Card = React.forwardRef<HTMLElement, CardProps>(
    (
        {
            children,
            variant = 'elevated',
            padding = 'md',
            interactive = false,
            disabled = false,
            as: Component = 'div',
            className = '',
            ...props
        },
        ref
    ) => {
        const baseClasses =
            'rounded-xl border text-slate-900 transition-all duration-150 overflow-hidden';

        const interactiveClasses = interactive
            ? 'cursor-pointer hover:border-slate-300 hover:shadow-md active:scale-[0.995] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2'
            : '';

        const combinedClasses = [
            baseClasses,
            VARIANTS[variant] || VARIANTS.elevated,
            PADDING[padding] || PADDING.md,
            interactiveClasses,
            disabled ? 'opacity-50 pointer-events-none' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <Component
                ref={ref}
                tabIndex={interactive && Component === 'div' ? 0 : undefined}
                role={interactive && Component === 'div' ? 'button' : undefined}
                aria-disabled={disabled || undefined}
                className={combinedClasses}
                {...props}
            >
                {children}
            </Component>
        );
    }
);

Card.displayName = 'Card';

export interface CardHeaderProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    action?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
    ({ title, subtitle, action, children, className = '', ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={`flex items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-4 ${className}`}
                {...props}
            >
                {children ? (
                    children
                ) : (
                    <div className="min-w-0">
                        {title && (
                            <h3 className="text-base font-semibold text-slate-900 truncate">
                                {title}
                            </h3>
                        )}
                        {subtitle && (
                            <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
                        )}
                    </div>
                )}
                {action && <div className="shrink-0">{action}</div>}
            </div>
        );
    }
);

CardHeader.displayName = 'CardHeader';

export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    className?: string;
}

export const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
    ({ children, className = '', ...props }, ref) => {
        return (
            <div ref={ref} className={`text-sm text-slate-700 ${className}`} {...props}>
                {children}
            </div>
        );
    }
);

CardBody.displayName = 'CardBody';

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    align?: CardFooterAlign;
    className?: string;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
    ({ children, align = 'right', className = '', ...props }, ref) => {
        const alignments: Record<CardFooterAlign, string> = {
            left: 'justify-start',
            center: 'justify-center',
            right: 'justify-end',
            between: 'justify-between',
        };

        return (
            <div
                ref={ref}
                className={`flex items-center gap-2 border-t border-slate-100 pt-4 mt-4 ${alignments[align] || alignments.right
                    } ${className}`}
                {...props}
            >
                {children}
            </div>
        );
    }
);

CardFooter.displayName = 'CardFooter';

export default Card;