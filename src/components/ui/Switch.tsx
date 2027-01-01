import { useId } from 'react'

export interface SwitchProps {
    /** Controlled checked state */
    checked: boolean
    /** Called with the next boolean value when toggled */
    onChange: (checked: boolean) => void
    /** Optional visible label rendered next to the switch */
    label?: string
    /** Optional secondary description under the label */
    description?: string
    /** Accessible label when `label` is omitted */
    ariaLabel?: string
    disabled?: boolean
    name?: string
    id?: string
    className?: string
    size?: 'sm' | 'md'
}

const SIZE_STYLES = {
    sm: {
        track: 'h-5 w-9',
        thumb: 'h-3.5 w-3.5',
        translateChecked: 'translate-x-4',
        translateUnchecked: 'translate-x-0.5',
    },
    md: {
        track: 'h-6 w-11',
        thumb: 'h-4 w-4',
        translateChecked: 'translate-x-5',
        translateUnchecked: 'translate-x-1',
    },
} as const

export function Switch({
    checked,
    onChange,
    label,
    description,
    ariaLabel,
    disabled = false,
    name,
    id,
    className = '',
    size = 'md',
}: SwitchProps) {
    const generatedId = useId()
    const switchId = id ?? generatedId
    const descriptionId = description ? `${switchId}-desc` : undefined
    const styles = SIZE_STYLES[size]

    const button = (
        <button
            type="button"
            role="switch"
            id={switchId}
            name={name}
            aria-checked={checked}
            aria-label={!label ? ariaLabel : undefined}
            aria-describedby={descriptionId}
            disabled={disabled}
            onClick={() => {
                if (!disabled) onChange(!checked)
            }}
            className={`group relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50 ${styles.track
                } ${checked ? 'bg-emerald-500' : 'bg-slate-700'}`}
        >
            <span
                aria-hidden="true"
                className={`pointer-events-none inline-block rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ease-in-out ${styles.thumb
                    } ${checked ? styles.translateChecked : styles.translateUnchecked}`}
            />
        </button>
    )

    if (!label && !description) {
        return <span className={className}>{button}</span>
    }

    return (
        <div className={`flex items-center justify-between gap-3 ${className}`}>
            <div className="min-w-0 flex-1">
                {label && (
                    <label
                        htmlFor={switchId}
                        className={`block text-sm font-medium text-slate-100 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                            }`}
                    >
                        {label}
                    </label>
                )}
                {description && (
                    <p id={descriptionId} className="text-xs text-slate-400">
                        {description}
                    </p>
                )}
            </div>
            {button}
        </div>
    )
}