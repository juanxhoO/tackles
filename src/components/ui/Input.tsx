import React, { useId } from 'react';

type InputSize = 'sm' | 'md' | 'lg';

const SIZES: Record<InputSize, string> = {
    sm: 'h-8 px-2.5 text-xs rounded-md',
    md: 'h-10 px-3 text-sm rounded-lg',
    lg: 'h-11 px-3.5 text-base rounded-lg',
};

export interface InputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label?: React.ReactNode;
    helperText?: React.ReactNode;
    error?: React.ReactNode;
    size?: InputSize;
    leftAddon?: React.ReactNode;
    rightAddon?: React.ReactNode;
    fullWidth?: boolean;
    containerClassName?: string;
    inputClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            id,
            label,
            helperText,
            error,
            size = 'md',
            leftAddon,
            rightAddon,
            fullWidth = true,
            disabled = false,
            required = false,
            containerClassName = '',
            inputClassName = '',
            className = '',
            ...props
        },
        ref
    ) => {
        const generatedId = useId();
        const inputId = id ?? generatedId;
        const messageId = `${inputId}-message`;
        const hasError = Boolean(error);
        const message = hasError ? error : helperText;

        const controlClasses = [
            'w-full border bg-white text-slate-900 placeholder:text-slate-400 transition-colors duration-150',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
            hasError
                ? 'border-red-500 focus-visible:ring-red-500'
                : 'border-slate-300 hover:border-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500',
            disabled
                ? 'bg-slate-100 text-slate-500 border-slate-200 cursor-not-allowed'
                : '',
            SIZES[size] || SIZES.md,
            leftAddon ? 'pl-9' : '',
            rightAddon ? 'pr-9' : '',
            inputClassName,
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div
                className={`${fullWidth ? 'w-full' : 'inline-block'} ${containerClassName}`}
            >
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block mb-1.5 text-sm font-medium text-slate-700"
                    >
                        {label}
                        {required && (
                            <span className="ml-0.5 text-red-600" aria-hidden="true">
                                *
                            </span>
                        )}
                    </label>
                )}

                <div className="relative flex items-center">
                    {leftAddon && (
                        <span className="pointer-events-none absolute left-3 inline-flex items-center text-slate-400">
                            {leftAddon}
                        </span>
                    )}

                    <input
                        ref={ref}
                        id={inputId}
                        disabled={disabled}
                        required={required}
                        aria-invalid={hasError || undefined}
                        aria-describedby={message ? messageId : undefined}
                        className={controlClasses}
                        {...props}
                    />

                    {rightAddon && (
                        <span className="pointer-events-none absolute right-3 inline-flex items-center text-slate-400">
                            {rightAddon}
                        </span>
                    )}
                </div>

                {message && (
                    <p
                        id={messageId}
                        role={hasError ? 'alert' : undefined}
                        className={`mt-1.5 text-xs ${hasError ? 'text-red-600' : 'text-slate-500'
                            }`}
                    >
                        {message}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;