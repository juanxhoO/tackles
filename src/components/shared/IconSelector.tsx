import type { LucideIcon } from 'lucide-react';
import {
    AlarmClock,
    Apple,
    Award,
    BedDouble,
    Bike,
    BookOpen,
    Brain,
    Brush,
    Camera,
    CheckCircle2,
    CigaretteOff,
    Clock,
    Code2,
    Coffee,
    Compass,
    DollarSign,
    Droplets,
    Dumbbell,
    FileEdit,
    Flame,
    Flower2,
    Footprints,
    Gamepad2,
    GlassWater,
    GraduationCap,
    Headphones,
    Heart,
    HeartPulse,
    Home,
    Languages,
    Laptop,
    Leaf,
    MessageCircle,
    Moon,
    Music,
    Palette,
    PhoneOff,
    PiggyBank,
    Pill,
    Salad,
    Smile,
    Sparkles,
    Sun,
    Timer,
    Trophy,
    Utensils,
    Wallet,
    Zap,
} from 'lucide-react';

export interface HabitIconOption {
    id: string;
    label: string;
    Icon: LucideIcon;
}

export const HABIT_ICON_OPTIONS: readonly HabitIconOption[] = [
    { id: 'edit_note', label: 'Nota', Icon: FileEdit },
    { id: 'water_drop', label: 'Agua', Icon: Droplets },
    { id: 'directions_run', label: 'Ejercicio', Icon: Footprints },
    { id: 'menu_book', label: 'Lectura', Icon: BookOpen },
    { id: 'self_improvement', label: 'Mindfulness', Icon: Sparkles },
    { id: 'bedtime', label: 'Descanso', Icon: Moon },
    { id: 'dumbbell', label: 'Fuerza', Icon: Dumbbell },
    { id: 'bike', label: 'Ciclismo', Icon: Bike },
    { id: 'heart_pulse', label: 'Salud', Icon: HeartPulse },
    { id: 'apple', label: 'Fruta', Icon: Apple },
    { id: 'salad', label: 'Comida sana', Icon: Salad },
    { id: 'utensils', label: 'Alimentación', Icon: Utensils },
    { id: 'glass_water', label: 'Hidratación', Icon: GlassWater },
    { id: 'pill', label: 'Vitaminas', Icon: Pill },
    { id: 'coffee', label: 'Café', Icon: Coffee },
    { id: 'no_smoke', label: 'Sin fumar', Icon: CigaretteOff },
    { id: 'code', label: 'Código', Icon: Code2 },
    { id: 'laptop', label: 'Trabajo', Icon: Laptop },
    { id: 'study', label: 'Estudio', Icon: GraduationCap },
    { id: 'languages', label: 'Idiomas', Icon: Languages },
    { id: 'brain', label: 'Enfoque', Icon: Brain },
    { id: 'timer', label: 'Pomodoro', Icon: Timer },
    { id: 'clock', label: 'Puntualidad', Icon: Clock },
    { id: 'alarm', label: 'Despertar', Icon: AlarmClock },
    { id: 'music', label: 'Música', Icon: Music },
    { id: 'headphones', label: 'Podcast', Icon: Headphones },
    { id: 'art', label: 'Arte', Icon: Palette },
    { id: 'camera', label: 'Foto', Icon: Camera },
    { id: 'gaming', label: 'Ocio', Icon: Gamepad2 },
    { id: 'compass', label: 'Explorar', Icon: Compass },
    { id: 'sun', label: 'Mañana', Icon: Sun },
    { id: 'leaf', label: 'Naturaleza', Icon: Leaf },
    { id: 'flower', label: 'Plantas', Icon: Flower2 },
    { id: 'sleep', label: 'Dormir', Icon: BedDouble },
    { id: 'home', label: 'Hogar', Icon: Home },
    { id: 'clean', label: 'Orden', Icon: Brush },
    { id: 'finance', label: 'Finanzas', Icon: DollarSign },
    { id: 'savings', label: 'Ahorro', Icon: PiggyBank },
    { id: 'wallet', label: 'Presupuesto', Icon: Wallet },
    { id: 'phone_off', label: 'Desconexión', Icon: PhoneOff },
    { id: 'social', label: 'Social', Icon: MessageCircle },
    { id: 'heart', label: 'Gratitud', Icon: Heart },
    { id: 'smile', label: 'Ánimo', Icon: Smile },
    { id: 'energy', label: 'Energía', Icon: Zap },
    { id: 'streak', label: 'Racha', Icon: Flame },
    { id: 'award', label: 'Logro', Icon: Award },
    { id: 'trophy', label: 'Objetivo', Icon: Trophy },
    { id: 'general', label: 'Meta', Icon: CheckCircle2 },
] as const;

const ICON_MAP = new Map<string, HabitIconOption>(
    HABIT_ICON_OPTIONS.map((option) => [option.id, option]),
);

export function getHabitIcon(iconId?: string): LucideIcon {
    if (!iconId) return CheckCircle2;
    return ICON_MAP.get(iconId)?.Icon ?? CheckCircle2;
}

interface IconSelectorProps {
    value: string;
    onChange: (iconId: string) => void;
    label?: string;
}

export function IconSelector({
    value,
    onChange,
    label = 'Ícono',
}: IconSelectorProps) {
    const selectedOption = ICON_MAP.get(value) ?? HABIT_ICON_OPTIONS[0];
    const SelectedIcon = selectedOption.Icon;

    return (
        <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">{label}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300">
                    <SelectedIcon className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{selectedOption.label}</span>
                </span>
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-2">
                <div
                    role="radiogroup"
                    aria-label={label}
                    className="grid max-h-40 grid-cols-6 gap-2 overflow-y-auto pr-1"
                >
                    {HABIT_ICON_OPTIONS.map(({ id, label: optionLabel, Icon }) => {
                        const isSelected = value === id;
                        return (
                            <button
                                key={id}
                                type="button"
                                role="radio"
                                aria-label={optionLabel}
                                aria-checked={isSelected}
                                title={optionLabel}
                                onClick={() => onChange(id)}
                                className={`flex h-11 items-center justify-center rounded-xl transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${isSelected
                                    ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/25 ring-2 ring-emerald-400/50'
                                    : 'border border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:bg-slate-800 hover:text-slate-100'
                                    }`}
                            >
                                <Icon className="h-5 w-5" />
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default IconSelector;
