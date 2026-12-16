import Chip from '../ui/Chip';
import Card from '../ui/Card';
import ProgressBar from '../ui/Progressbar';
export type RangeCompletionStatus = 'all' | 'some' | 'none';
export type DayRangeKey = 'today' | 'morning' | 'afternoon' | 'night';

export interface RangeOption {
    key: DayRangeKey | (string & {});
    label: string;
}

export const DEFAULT_DAY_RANGES: RangeOption[] = [
    { key: 'today', label: 'Today' },
    { key: 'morning', label: 'Morning' },
    { key: 'afternoon', label: 'Afternoon' },
    { key: 'night', label: 'Night' },
];

interface RangeSelectorProps {
    ranges?: RangeOption[];
    selectedRange: string;
    onSelectRange: (rangeKey: string) => void;
    rangeStatus?: Record<string, RangeCompletionStatus>;
    className?: string;
}

export function RangeSelector({
    ranges = DEFAULT_DAY_RANGES,
    selectedRange,
    onSelectRange,
    rangeStatus = {},
    className = '',
}: RangeSelectorProps) {
    return (
        <section
            aria-label="Time of day range"
            className={`flex flex-wrap items-center gap-2 ${className}`}
        >
            {ranges.map((item) => {
                const isSelected = item.key === selectedRange;
                const status = rangeStatus[item.key] ?? 'none';

                const dotClass = isSelected
                    ? 'bg-slate-950'
                    : status === 'all'
                        ? 'bg-emerald-400'
                        : status === 'some'
                            ? 'bg-amber-400'
                            : 'bg-slate-600';

                const darkChipClasses = isSelected
                    ? '!border-transparent !bg-emerald-500 !text-slate-950 hover:!bg-emerald-400 shadow-sm shadow-emerald-500/25'
                    : '!border-slate-800 !bg-slate-900/80 !text-slate-300 hover:!border-slate-700 hover:!bg-slate-800/80';

                return (
                    <Chip
                        key={item.key}
                        size="md"
                        selected={isSelected}
                        onSelect={() => onSelectRange(item.key)}
                        icon={<span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />}
                        className={darkChipClasses}
                    >
                        {item.label}
                    </Chip>
                );
            })}
        </section>
    );
}

export default RangeSelector;