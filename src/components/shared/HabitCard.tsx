import { useEffect, useMemo, useRef, useState } from 'react'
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
  /** Fraction of card width required to trigger the action (default 0.8) */
  swipeThresholdRatio?: number
}

export function HabitCard({
  habit,
  selectedDate,
  onToggleDate,
  onClick,
  swipeThresholdRatio = 0.6,
}: HabitCardProps) {
  const last7Days = useMemo(() => getLastNDays(7), [])
  const todayKey = last7Days[last7Days.length - 1].key
  const activeDateKey = selectedDate ?? todayKey

  const completedSet = useMemo(
    () => new Set(habit.completedDates),
    [habit.completedDates],
  )

  const isDoneOnSelectedDate = completedSet.has(activeDateKey)

  const streak = useMemo(
    () => calculateStreak(habit?.completedDates || []),
    [habit?.completedDates],
  )

  // --- Measure the card width so the swipe threshold scales with it ---
  const cardRef = useRef<HTMLElement | null>(null)
  const [cardWidth, setCardWidth] = useState(0)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const update = () => setCardWidth(el.getBoundingClientRect().width)
    update()

    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Fallbacks while width is still 0 (first render / SSR)
  const effectiveThreshold = useMemo(() => {
    if (cardWidth > 0) return cardWidth * swipeThresholdRatio
    // Fallback if we can't measure yet: use a sensible default
    return typeof window !== 'undefined' && window.innerWidth < 420 ? 220 : 280
  }, [cardWidth, swipeThresholdRatio])

  const maxDrag = useMemo(
    () => (cardWidth > 0 ? cardWidth : 400),
    [cardWidth],
  )

  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const startXRef = useRef<number | null>(null)
  const startYRef = useRef<number | null>(null)
  const isHorizontalSwipeRef = useRef<boolean | null>(null)
  const pointerIdRef = useRef<number | null>(null)

  const progressRatio = Math.min(1, dragX / effectiveThreshold)
  const isArmed = dragX >= effectiveThreshold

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

    const clamped = Math.max(0, Math.min(maxDrag, deltaX))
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
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    } catch {
      // Pointer capture may already be released by the browser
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
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 select-none"
    >
      {/* Right-swipe reveal track */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 flex w-full items-center px-3 transition-colors duration-150 sm:px-5 ${isDoneOnSelectedDate
          ? isArmed
            ? 'bg-amber-500/25 text-amber-300'
            : 'bg-amber-500/15 text-amber-400'
          : isArmed
            ? 'bg-emerald-500/30 text-emerald-300'
            : 'bg-emerald-500/15 text-emerald-400'
          }`}
      >
        <div
          className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide transition-transform duration-150 sm:gap-2 sm:text-xs"
          style={{
            opacity: Math.max(0.25, progressRatio),
            transform: `scale(${0.92 + progressRatio * 0.12})`,
          }}
        >
          {isDoneOnSelectedDate ? (
            <>
              <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">
                {isArmed ? 'Release to undo' : 'Swipe right to undo'}
              </span>
              <span className="sm:hidden">{isArmed ? 'Release' : 'Undo'}</span>
            </>
          ) : (
            <>
              <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">
                {isArmed ? 'Release to complete' : 'Swipe right to complete'}
              </span>
              <span className="sm:hidden">
                {isArmed ? 'Release' : 'Complete'}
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
        className={`relative rounded-2xl border p-3.5 shadow-xl sm:p-5 ${onClick ? 'cursor-pointer' : ''
          } ${isDragging ? 'transition-none' : 'transition-transform duration-200 ease-out'} ${isDoneOnSelectedDate
            ? 'border-red-500/40 bg-red-950/60'
            : 'border-slate-800 bg-slate-900/90'
          }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors sm:h-10 sm:w-10 ${isDoneOnSelectedDate
                ? 'bg-red-500/80 text-white ring-red-400/50'
                : 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30'
                }`}
            >
              {isDoneOnSelectedDate ? (
                <Check className="h-4 w-4 stroke-[2.5] sm:h-5 sm:w-5" />
              ) : (
                <HabitIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2
                  className={`truncate text-sm font-semibold transition-colors sm:text-base ${isDoneOnSelectedDate
                    ? 'text-red-200 line-through decoration-red-400 decoration-2'
                    : 'text-slate-100'
                    }`}
                >
                  {habit.name}
                </h2>
              </div>
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-950/70 px-2 py-0.5 text-[11px] font-medium text-slate-200 ring-1 ring-slate-800 sm:px-2.5 sm:py-1 sm:text-xs">
            <Flame className="h-3 w-3 text-amber-400 sm:h-3.5 sm:w-3.5" />
            <span>
              {streak}
              <span className="hidden sm:inline">
                {' '}
                {streak === 1 ? 'day' : 'days'}
              </span>
            </span>
          </div>
        </div>
      </article>
    </div>
  )
}