import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import type { FieldErrors } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { habitService } from '../services/habit.service';
import { IconSelector } from '../components/shared/IconSelector';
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
    habitId?: string;
    onCancel?: () => void;
}

export function CreateHabitPage({
    habitId,
    onCancel,
}: CreateHabitPageProps) {
    const navigate = useNavigate();
    const { id: routeId } = useParams<{ id: string }>();
    const editingId = habitId ?? routeId;
    const isEditMode = Boolean(editingId);

    const [isLoadingHabit, setIsLoadingHabit] = useState(isEditMode);
    const [notFound, setNotFound] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const {
        register,
        control,
        handleSubmit,
        watch,
        reset,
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

    useEffect(() => {
        if (!editingId) return;

        let cancelled = false;
        setIsLoadingHabit(true);
        setNotFound(false);

        habitService
            .getById(editingId)
            .then((habit) => {
                if (cancelled) return;
                if (!habit) {
                    setNotFound(true);
                    return;
                }
                reset({
                    name: habit.name,
                    icon: habit.icon || 'edit_note',
                    goalType: habit.goalType,
                    targetAmount: habit.targetAmount ?? 1,
                    unit: habit.unit ?? 'ideas',
                    moment: habit.moment,
                    frequency: habit.frequency,
                    reminderTime: habit.reminderTime ?? '',
                });
            })
            .finally(() => {
                if (!cancelled) setIsLoadingHabit(false);
            });

        return () => {
            cancelled = true;
        };
    }, [editingId, reset]);

    const goalType = watch('goalType');
    const frequency = watch('frequency');

    const handleBack = () => {
        if (onCancel) {
            onCancel();
        } else {
            navigate(-1);
        }
    };

    const onSubmit = async (values: CreateHabitFormValues) => {
        try {
            if (isEditMode && editingId) {
                await habitService.update(editingId, values);
            } else {
                await habitService.create(values);
            }

            navigate('/');
        } catch (error) {
            console.error('HABIT SAVE ERROR:', error);

            alert(
                error instanceof Error
                    ? error.message
                    : 'Unknown error saving habit',
            );
        }
    };

    const handleDelete = async () => {
        if (!editingId) return;
        if (!confirmDelete) {
            setConfirmDelete(true);
            return;
        }

        try {
            setIsDeleting(true);
            await habitService.delete(editingId);
            navigate('/');
        } catch (error) {
            console.error('HABIT DELETE ERROR:', error);
            alert(
                error instanceof Error
                    ? error.message
                    : 'Unknown error deleting habit',
            );
            setIsDeleting(false);
        }
    };

    const onInvalid = (errors: FieldErrors<CreateHabitFormValues>) => {
        console.log('FORM VALIDATION ERRORS:', errors);
    };

    if (isLoadingHabit) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
                <div className="mx-auto flex min-h-screen max-w-[430px] items-center justify-center px-5">
                    <p className="text-sm text-slate-400">Cargando hábito...</p>
                </div>
            </div>
        );
    }

    if (notFound) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
                <div className="mx-auto flex min-h-screen max-w-[430px] flex-col items-center justify-center gap-4 px-5 text-center">
                    <p className="text-sm text-slate-300">No se encontró el hábito.</p>
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                    >
                        Volver al inicio
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
            <div className="mx-auto flex min-h-screen max-w-[430px] flex-col bg-slate-950 pb-8">
                {/* Contextual Task Header */}
                <header className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 pt-6 pb-4">
                    <div className="flex items-center gap-2">
                        <h1 className="text-[22px] font-semibold tracking-tight text-slate-100">
                            {isEditMode ? 'Editar hábito' : 'Crear hábito'}
                        </h1>
                    </div>
                    <span className="text-xs font-medium tracking-wide text-slate-400">
                        {isEditMode ? 'Detalles' : 'Personalizable'}
                    </span>
                </header>

                <form
                    onSubmit={handleSubmit(onSubmit, onInvalid)}
                    noValidate
                    className="flex flex-1 flex-col gap-6 px-5 pt-6"
                >
                    {/* Habit Name */}
                    <section className="flex flex-col gap-2">
                        <label className="flex flex-col gap-1">
                            <span className="text-sm font-semibold text-slate-200">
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
                                className={`w-full rounded-xl border bg-slate-900 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-1 ${errors.name
                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                    : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
                                    }`}
                            />
                        </label>

                        {errors.name && (
                            <p role="alert" className="text-xs font-medium text-red-400">
                                {errors.name.message}
                            </p>
                        )}
                    </section>

                    {/* Icon Selector */}
                    <Controller
                        control={control}
                        name="icon"
                        render={({ field }) => (
                            <IconSelector
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />

                    {/* Goal Type: Binary vs Numeric */}
                    <section className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-slate-200">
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
                                            ? 'bg-emerald-500 text-slate-950'
                                            : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                                            }`}
                                    >
                                        Completar (Sí / No)
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={field.value === 'numeric'}
                                        onClick={() => field.onChange('numeric')}
                                        className={`rounded-xl px-4 py-3 text-center text-xs font-medium transition-colors duration-150 ${field.value === 'numeric'
                                            ? 'bg-emerald-500 text-slate-950'
                                            : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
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
                                    <span className="text-xs font-medium text-slate-400">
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
                                        className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2.5 font-mono text-base font-medium text-slate-100 tabular-nums focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                    />
                                    {errors.targetAmount && (
                                        <span className="text-xs text-red-400">
                                            {errors.targetAmount.message}
                                        </span>
                                    )}
                                </label>

                                <div className="flex flex-col gap-1">
                                    <span className="text-xs font-medium text-slate-400">
                                        Unidad
                                    </span>
                                    <Controller
                                        control={control}
                                        name="unit"
                                        render={({ field }) => (
                                            <Dropdown className="w-full">
                                                <DropdownTrigger className="w-full !justify-between !rounded-xl !border-slate-800 !bg-slate-900 !px-3 !py-2.5 !text-sm !font-normal !text-slate-100 !shadow-none hover:!bg-slate-800 focus-visible:!ring-emerald-500">
                                                    <span className="truncate">{field.value}</span>
                                                </DropdownTrigger>
                                                <DropdownMenu className="!w-full !min-w-0 !rounded-xl !border-slate-800 !bg-slate-900">
                                                    {UNIT_OPTIONS.map((unit) => {
                                                        const isSelected = field.value === unit;
                                                        return (
                                                            <DropdownItem
                                                                key={unit}
                                                                onClick={() => field.onChange(unit)}
                                                                className={
                                                                    isSelected
                                                                        ? '!bg-emerald-500/15 !font-semibold !text-emerald-300'
                                                                        : '!text-slate-200 hover:!bg-slate-800'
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
                        <span className="text-sm font-semibold text-slate-200">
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
                                                    ? 'bg-emerald-500 text-slate-950'
                                                    : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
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
                            <span className="text-sm font-semibold text-slate-200">
                                Frecuencia
                            </span>
                            <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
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
                                                        ? 'bg-emerald-500 text-slate-950'
                                                        : 'border border-slate-800 bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-100'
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
                            <p role="alert" className="text-xs font-medium text-red-400">
                                {errors.frequency.message}
                            </p>
                        )}
                    </section>

                    {/* Submit Actions */}
                    <div className="flex flex-col gap-2 pt-2">
                        <button
                            type="submit"
                            disabled={isSubmitting || isDeleting}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-emerald-400 disabled:opacity-50"
                        >
                            {isSubmitting
                                ? 'Guardando...'
                                : isEditMode
                                    ? 'Guardar cambios'
                                    : 'Crear hábito'}
                        </button>

                        {isEditMode && (
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    disabled={isSubmitting || isDeleting}
                                    onClick={handleDelete}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-500 disabled:opacity-50"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    {isDeleting
                                        ? 'Eliminando...'
                                        : confirmDelete
                                            ? '¿Confirmar eliminar?'
                                            : 'Eliminar hábito'}
                                </button>

                                {confirmDelete && !isDeleting && (
                                    <button
                                        type="button"
                                        onClick={() => setConfirmDelete(false)}
                                        className="inline-flex shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-slate-800"
                                    >
                                        No
                                    </button>
                                )}
                            </div>
                        )}

                        <button
                            type="button"
                            disabled={isDeleting}
                            onClick={handleBack}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800 disabled:opacity-50"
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