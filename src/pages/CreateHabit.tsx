import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    BellRing,
    BookOpen,
    Droplets,
    FileEdit,
    Footprints,
    Moon,
    Sparkles,
} from 'lucide-react';
import Dropdown, {
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
} from '../components/ui/Dropdown';

export type GoalType = 'binary' | 'numeric';
export type MomentOfDay = 'morning' | 'afternoon' | 'night' | 'anytime';
export type WeekdayKey = 'L' | 'M' | 'X' | 'J' | 'V' | 'S' | 'D';

export interface CreateHabitFormValues {
    name: string;
    icon: string;
    goalType: GoalType;
    targetAmount: number;
    unit: string;
    moment: MomentOfDay;
    frequency: WeekdayKey[];
    reminderTime: string;
}

const ICON_OPTIONS = [
    { id: 'edit_note', label: 'Nota', Icon: FileEdit },
    { id: 'water_drop', label: 'Agua', Icon: Droplets },
    { id: 'directions_run', label: 'Ejercicio', Icon: Footprints },
    { id: 'menu_book', label: 'Lectura', Icon: BookOpen },
    { id: 'self_improvement', label: 'Mindfulness', Icon: Sparkles },
    { id: 'bedtime', label: 'Descanso', Icon: Moon },
] as const;

const MOMENT_OPTIONS: { value: MomentOfDay; label: string }[] = [
    { value: 'morning', label: 'Mañana' },
    { value: 'afternoon', label: 'Tarde' },
    { value: 'night', label: 'Noche' },
    { value: 'anytime', label: 'Libre' },
];

const WEEKDAYS: { key: WeekdayKey; label: string }[] = [
    { key: 'L', label: 'Lunes' },
    { key: 'M', label: 'Martes' },
    { key: 'X', label: 'Miércoles' },
    { key: 'J', label: 'Jueves' },
    { key: 'V', label: 'Viernes' },
    { key: 'S', label: 'Sábado' },
    { key: 'D', label: 'Domingo' },
];

const UNIT_OPTIONS = ['ideas', 'vasos', 'minutos', 'páginas', 'km'];

interface CreateHabitPageProps {
    onCreateHabit?: (data: CreateHabitFormValues) => Promise<void> | void;
    onCancel?: () => void;
}

export function CreateHabitPage({
    onCreateHabit,
    onCancel,
}: CreateHabitPageProps) {
    const navigate = useNavigate();

    const {
        register,
        control,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<CreateHabitFormValues>({
        defaultValues: {
            name: 'Escribir 3 ideas',
            icon: 'edit_note',
            goalType: 'numeric',
            targetAmount: 3,
            unit: 'ideas',
            moment: 'morning',
            frequency: ['L', 'M', 'X', 'J', 'V'],
            reminderTime: '08:30',
        },
    });

    const goalType = watch('goalType');
    const frequency = watch('frequency');
    const reminderTime = watch('reminderTime');

    const format12Hour = (time24: string) => {
        if (!time24) return 'Sin recordatorio';
        const [hoursStr, minutes] = time24.split(':');
        const hours = Number(hoursStr);
        const period = hours >= 12 ? 'PM' : 'AM';
        const hour12 = hours % 12 || 12;
        return `${String(hour12).padStart(2, '0')}:${minutes} ${period}`;
    };

    const handleBack = () => {
        if (onCancel) {
            onCancel();
        } else {
            navigate(-1);
        }
    };

    const onSubmit = async (values: CreateHabitFormValues) => {
        if (onCreateHabit) {
            await onCreateHabit(values);
        } else {
            console.log('Created habit:', values);
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF8F5] text-[#211A16] antialiased">
            <div className="mx-auto flex min-h-screen max-w-[430px] flex-col bg-[#FFF8F5] pb-8">
                {/* Contextual Task Header */}
                <header className="flex items-center justify-between gap-4 border-b border-[#D7C3B4] px-5 pt-6 pb-4">
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleBack}
                            aria-label="Volver a Hoy"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C3B4] bg-white text-[#211A16] transition-colors duration-150 hover:bg-[#FEF1E9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F3C01]"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <h1 className="text-[22px] font-semibold tracking-tight text-[#211A16]">
                            Crear hábito
                        </h1>
                    </div>
                    <span className="text-xs font-medium tracking-wide text-[#524439]">
                        Personalizable
                    </span>
                </header>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="flex flex-1 flex-col gap-6 px-5 pt-6"
                >
                    {/* Habit Name */}
                    <section className="flex flex-col gap-2">
                        <label className="flex flex-col gap-1">
                            <span className="text-sm font-semibold text-[#211A16]">
                                Nombre del hábito
                            </span>
                            <input
                                type="text"
                                placeholder="Ej. Leer 20 minutos"
                                aria-invalid={Boolean(errors.name) || undefined}
                                {...register('name', {
                                    required: 'Ingresa un nombre para tu hábito',
                                    minLength: {
                                        value: 2,
                                        message: 'Debe tener al menos 2 caracteres',
                                    },
                                })}
                                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#211A16] placeholder:text-[#524439] transition-colors focus:outline-none focus:ring-1 ${errors.name
                                    ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]'
                                    : 'border-[#D7C3B4] focus:border-[#6F3C01] focus:ring-[#6F3C01]'
                                    }`}
                            />
                        </label>

                        {errors.name && (
                            <p role="alert" className="text-xs font-medium text-[#BA1A1A]">
                                {errors.name.message}
                            </p>
                        )}
                    </section>

                    {/* Icon Selector */}
                    <section className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-[#211A16]">Ícono</span>
                        <Controller
                            control={control}
                            name="icon"
                            render={({ field }) => (
                                <div className="grid grid-cols-6 gap-2">
                                    {ICON_OPTIONS.map(({ id, label, Icon }) => {
                                        const isSelected = field.value === id;
                                        return (
                                            <button
                                                key={id}
                                                type="button"
                                                aria-label={label}
                                                aria-pressed={isSelected}
                                                onClick={() => field.onChange(id)}
                                                className={`flex h-11 items-center justify-center rounded-xl transition-colors duration-150 ${isSelected
                                                    ? 'bg-[#6F3C01] text-white'
                                                    : 'border border-[#D7C3B4] bg-white text-[#524439] hover:bg-[#FEF1E9]'
                                                    }`}
                                            >
                                                <Icon className="h-5 w-5" />
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        />
                    </section>

                    {/* Goal Type: Binary vs Numeric */}
                    <section className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-[#211A16]">
                            Tipo de seguimiento
                        </span>
                        <Controller
                            control={control}
                            name="goalType"
                            render={({ field }) => (
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        aria-pressed={field.value === 'binary'}
                                        onClick={() => field.onChange('binary')}
                                        className={`rounded-xl px-4 py-3 text-center text-xs font-medium transition-colors duration-150 ${field.value === 'binary'
                                            ? 'bg-[#6F3C01] text-white'
                                            : 'border border-[#D7C3B4] bg-white text-[#524439] hover:bg-[#FEF1E9]'
                                            }`}
                                    >
                                        Completar (Sí / No)
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={field.value === 'numeric'}
                                        onClick={() => field.onChange('numeric')}
                                        className={`rounded-xl px-4 py-3 text-center text-xs font-medium transition-colors duration-150 ${field.value === 'numeric'
                                            ? 'bg-[#6F3C01] text-white'
                                            : 'border border-[#D7C3B4] bg-white text-[#524439] hover:bg-[#FEF1E9]'
                                            }`}
                                    >
                                        Meta numérica
                                    </button>
                                </div>
                            )}
                        />

                        {goalType === 'numeric' && (
                            <div className="grid grid-cols-2 gap-2 pt-1">
                                <label className="flex flex-col gap-1">
                                    <span className="text-xs font-medium text-[#524439]">
                                        Cantidad diaria
                                    </span>
                                    <input
                                        type="number"
                                        min={1}
                                        {...register('targetAmount', {
                                            valueAsNumber: true,
                                            required: 'Requerido',
                                            min: { value: 1, message: 'Mínimo 1' },
                                        })}
                                        className="w-full rounded-xl border border-[#D7C3B4] bg-white px-3 py-2.5 font-mono text-sm font-medium text-[#211A16] tabular-nums focus:border-[#6F3C01] focus:outline-none focus:ring-1 focus:ring-[#6F3C01]"
                                    />
                                    {errors.targetAmount && (
                                        <span className="text-xs text-[#BA1A1A]">
                                            {errors.targetAmount.message}
                                        </span>
                                    )}
                                </label>

                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-medium text-[#524439]">
                                        Unidad
                                    </span>
                                    <Controller
                                        control={control}
                                        name="unit"
                                        render={({ field }) => (
                                            <Dropdown className="w-full">
                                                <DropdownTrigger className="w-full !justify-between !rounded-xl !border-[#D7C3B4] !bg-white !px-3 !py-2.5 !text-sm !font-normal !text-[#211A16] !shadow-none hover:!bg-[#FEF1E9] focus-visible:!ring-[#6F3C01]">
                                                    <span className="truncate">{field.value}</span>
                                                </DropdownTrigger>
                                                <DropdownMenu className="!w-full !min-w-0 !rounded-xl !border-[#D7C3B4] !bg-white">
                                                    {UNIT_OPTIONS.map((unit) => {
                                                        const isSelected = field.value === unit;
                                                        return (
                                                            <DropdownItem
                                                                key={unit}
                                                                onClick={() => field.onChange(unit)}
                                                                className={
                                                                    isSelected
                                                                        ? '!bg-[#FEF1E9] !font-semibold !text-[#6F3C01]'
                                                                        : '!text-[#211A16] hover:!bg-[#FEF1E9]/60'
                                                                }
                                                            >
                                                                {unit}
                                                            </DropdownItem>
                                                        );
                                                    })}
                                                </DropdownMenu>
                                            </Dropdown>
                                        )}
                                    />
                                </div>
                            </div>
                        )}
                    </section>

                    {/* Moment of Day */}
                    <section className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-[#211A16]">
                            Momento del día
                        </span>
                        <Controller
                            control={control}
                            name="moment"
                            render={({ field }) => (
                                <div className="flex flex-wrap gap-2">
                                    {MOMENT_OPTIONS.map((option) => {
                                        const isSelected = field.value === option.value;
                                        return (
                                            <button
                                                key={option.value}
                                                type="button"
                                                aria-pressed={isSelected}
                                                onClick={() => field.onChange(option.value)}
                                                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${isSelected
                                                    ? 'bg-[#6F3C01] text-white'
                                                    : 'border border-[#D7C3B4] bg-white text-[#524439] hover:bg-[#FEF1E9]'
                                                    }`}
                                            >
                                                {option.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        />
                    </section>

                    {/* Weekly Frequency */}
                    <section className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-[#211A16]">
                                Frecuencia
                            </span>
                            <span className="font-mono text-xs font-medium text-[#524439] tabular-nums">
                                {frequency.length} {frequency.length === 1 ? 'día' : 'días'} / sem
                            </span>
                        </div>

                        <Controller
                            control={control}
                            name="frequency"
                            rules={{
                                validate: (val) =>
                                    val.length > 0 || 'Selecciona al menos un día',
                            }}
                            render={({ field }) => {
                                const toggleDay = (dayKey: WeekdayKey) => {
                                    const exists = field.value.includes(dayKey);
                                    const next = exists
                                        ? field.value.filter((d) => d !== dayKey)
                                        : [...field.value, dayKey];
                                    field.onChange(next);
                                };

                                return (
                                    <div className="grid grid-cols-7 gap-1">
                                        {WEEKDAYS.map(({ key, label }) => {
                                            const active = field.value.includes(key);
                                            return (
                                                <button
                                                    key={key}
                                                    type="button"
                                                    aria-label={label}
                                                    aria-pressed={active}
                                                    onClick={() => toggleDay(key)}
                                                    className={`h-10 rounded-full text-xs font-medium transition-colors ${active
                                                        ? 'bg-[#3A6758] text-white'
                                                        : 'border border-[#D7C3B4] bg-white text-[#524439] hover:bg-[#FEF1E9]'
                                                        }`}
                                                >
                                                    {key}
                                                </button>
                                            );
                                        })}
                                    </div>
                                );
                            }}
                        />

                        {errors.frequency && (
                            <p role="alert" className="text-xs font-medium text-[#BA1A1A]">
                                {errors.frequency.message}
                            </p>
                        )}
                    </section>

                    {/* Reminder */}
                    {/* <section className="flex items-center justify-between gap-4 rounded-2xl border border-[#D7C3B4] bg-white p-4">
                        <div className="flex items-center gap-2.5">
                            <BellRing className="h-5 w-5 text-[#6F3C01]" />
                            <div>
                                <p className="text-sm font-semibold text-[#211A16]">
                                    Recordatorio
                                </p>
                                <p className="font-mono text-xs font-medium text-[#524439]">
                                    {format12Hour(reminderTime)}
                                </p>
                            </div>
                        </div>

                        <input
                            type="time"
                            aria-label="Hora del recordatorio"
                            {...register('reminderTime')}
                            className="rounded-xl border border-[#D7C3B4] bg-[#FEF1E9] px-2.5 py-1.5 font-mono text-xs font-medium text-[#211A16] focus:border-[#6F3C01] focus:outline-none focus:ring-1 focus:ring-[#6F3C01]"
                        />
                    </section> */}

                    {/* Submit Actions */}
                    <div className="flex flex-col gap-2 pt-2">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6F3C01] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8C5319] disabled:opacity-50"
                        >
                            {isSubmitting ? 'Guardando...' : 'Crear hábito'}
                        </button>

                        <button
                            type="button"
                            onClick={handleBack}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D7C3B4] bg-white px-6 py-3 text-sm font-semibold text-[#211A16] transition-colors hover:bg-[#FEF1E9]"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateHabitPage;