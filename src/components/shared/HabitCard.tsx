import { useMemo, useRef, useState } from 'react'
import { Check, Flame, RotateCcw } from 'lucide-react'
import type { Habit } from '../../types'
import { getLastNDays } from '../../utils/dates'
import { calculateStreak } from '../../utils/streaks'
import { getHabitIcon } from './IconSelector'

interface HabitCardProps {
  habit: Habit
  selectedDate?: string
  onToggleDate: (habitId: string, dateKey: string) => void
  onClick?: (habit: Habit) => void
  swipeThreshold?: number
}

const MAX_DRAG_PX = 140
const DEFAULT_THRESHOLD_PX = 84

export function HabitCard({
  habit,
  selectedDate,
  onToggleDate,
  onClick,
  swipeThreshold = DEFAULT_THRESHOLD_PX,
}: HabitCardProps) {
  const last7Days = useMemo(() => getLastNDays(7), [])
  const todayKey = last7Days[last7Days.length - 1].key
  const activeDateKey = selectedDate ?? todayKey

  const completedSet = useMemo(
    () => new Set(habit.completedDates),
    [habit.completedDates],
  )

  const isDoneOnSelectedDate = completedSet.has(activeDateKey)
  const isTodaySelected = activeDateKey === todayKey

  const streak = useMemo(
    () => calculateStreak(habit?.completedDates || []),
    [habit?.completedDates],
  )

  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const startXRef = useRef<number | null>(null)
  const startYRef = useRef<number | null>(null)
  const isHorizontalSwipeRef = useRef<boolean | null>(null)
  const pointerIdRef = useRef<number | null>(null)

  const progressRatio = Math.min(1, dragX / swipeThreshold)
  const isArmed = dragX >= swipeThreshold

  const resetSwipe = () => {
    startXRef.current = null
    startYRef.current = null
    isHorizontalSwipeRef.current = null
    pointerIdRef.current = null
    setIsDragging(false)
    setDragX(0)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    startXRef.current = e.clientX
    startYRef.current = e.clientY
    isHorizontalSwipeRef.current = null
    pointerIdRef.current = e.pointerId
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      startXRef.current === null ||
      startYRef.current === null ||
      pointerIdRef.current !== e.pointerId
    ) {
      return
    }

    const deltaX = e.clientX - startXRef.current
    const deltaY = e.clientY - startYRef.current

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(deltaX) < 8 && Math.abs(deltaY) < 8) return
      isHorizontalSwipeRef.current =
        Math.abs(deltaX) > Math.abs(deltaY) && deltaX > 0

      if (!isHorizontalSwipeRef.current) {
        startXRef.current = null
        return
      }

      e.currentTarget.setPointerCapture(e.pointerId)
      setIsDragging(true)
    }

    if (!isHorizontalSwipeRef.current) return

    const clamped = Math.max(0, Math.min(MAX_DRAG_PX, deltaX))
    setDragX(clamped)
  }

  const commitSwipe = () => {
    const shouldToggle = isArmed
    resetSwipe()
    if (shouldToggle) {
      onToggleDate(habit.id, activeDateKey)
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    const wasTap = !isDragging && isHorizontalSwipeRef.current === null
    if (isDragging) {
      commitSwipe()
    } else {
      resetSwipe()
      if (wasTap) {
        onClick?.(habit)
      }
    }
  }

  const handlePointerCancel = () => {
    resetSwipe()
  }

  const HabitIcon = getHabitIcon(habit.icon)

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 select-none">
      {/* Right-swipe reveal track */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 flex w-full items-center px-5 transition-colors duration-150 ${isDoneOnSelectedDate
          ? isArmed
            ? 'bg-amber-500/25 text-amber-300'
            : 'bg-amber-500/15 text-amber-400'
          : isArmed
            ? 'bg-emerald-500/30 text-emerald-300'
            : 'bg-emerald-500/15 text-emerald-400'
          }`}
      >
        <div
          className="flex items-center gap-2 text-xs font-semibold tracking-wide transition-transform duration-150"
          style={{
            opacity: Math.max(0.25, progressRatio),
            transform: `scale(${0.92 + progressRatio * 0.12})`,
          }}
        >
          {isDoneOnSelectedDate ? (
            <>
              <RotateCcw className="h-4 w-4" />
              <span>
                {isArmed ? 'Release to undo' : 'Swipe right to undo'}
              </span>
            </>
          ) : (
            <>
              <Check className="h-4 w-4" />
              <span>
                {isArmed ? 'Release to complete' : 'Swipe right to complete'}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Foreground draggable card */}
      <article
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        style={{
          transform: `translate3d(${dragX}px, 0, 0)`,
          touchAction: 'pan-y',
        }}
        className={`relative rounded-2xl border p-5 shadow-xl ${onClick ? 'cursor-pointer' : ''} ${isDragging
          ? 'transition-none'
          : 'transition-transform duration-200 ease-out'
          } ${isDoneOnSelectedDate
            ? 'border-red-500/40 bg-red-950/60'
            : 'border-slate-800 bg-slate-900/90'
          }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors ${isDoneOnSelectedDate
                ? 'bg-red-500/80 text-white ring-red-400/50'
                : 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30'
                }`}
            >
              {isDoneOnSelectedDate ? (
                <Check className="h-5 w-5 stroke-[2.5]" />
              ) : (
                <HabitIcon className="h-5 w-5" />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2
                  className={`truncate text-base font-semibold transition-colors ${isDoneOnSelectedDate
                    ? 'text-red-200 line-through decoration-red-400 decoration-2'
                    : 'text-slate-100'
                    }`}
                >
                  {habit.name}
                </h2>
                {isTodaySelected && (
                  <span className="shrink-0 rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                    Today
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-1 text-xs font-medium text-slate-200 ring-1 ring-slate-800">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>
              {streak} {streak === 1 ? 'day' : 'days'}
            </span>
          </div>
        </div>
      </article>
    </div>
  )
}