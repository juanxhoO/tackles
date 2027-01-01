import { useEffect, useState } from 'react'
import { Download, RefreshCw, Wifi, WifiOff, X } from 'lucide-react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useSettingsStore } from '../../stores/useSettingsStore'
import { useHabitStore } from '../../stores/useHabitStore'
import { habitService } from '../../services/habit.service'
import Button from '../ui/Button'
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function PwaStatusBar() {
  const [isOnline, setIsOnline] = useState(() => navigator.onLine)
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)

  const manuallyResetHabits = useSettingsStore(
    (state) => state.manuallyResetHabits,
  )
  const resetHabits = useHabitStore((state) => state.resetHabits)


  console.log(manuallyResetHabits)
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError(error) {
      console.error('SW registration error:', error)
    },
  })

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  useEffect(() => {
    const handleBeforeInstall = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as BeforeInstallPromptEvent)
    }

    const handleInstalled = () => {
      setInstallPrompt(null)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    const { outcome } = await installPrompt.userChoice
    if (outcome === 'accepted') {
      setInstallPrompt(null)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ${isOnline
            ? 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30'
            : 'bg-amber-500/10 text-amber-300 ring-amber-500/30'
            }`}
        >
          {isOnline ? (
            <Wifi className="h-3.5 w-3.5" />
          ) : (
            <WifiOff className="h-3.5 w-3.5" />
          )}
          {isOnline ? 'Online' : 'Offline mode'}
        </span>


        {manuallyResetHabits ? (
          <Button
            onClick={() => {
              void habitService.resetAllCompletions()
              resetHabits()
            }}
          >
            Reset Habits
          </Button>
        ) : null}

        {installPrompt && (
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <Download className="h-3.5 w-3.5" />
            Install App
          </button>
        )}
      </div>

      {(offlineReady || needRefresh) && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-800/80 px-4 py-2.5 text-sm text-slate-200">
          <span>
            {needRefresh
              ? 'A new version is available.'
              : 'App is cached and ready to work offline.'}
          </span>

          <div className="flex items-center gap-2">
            {needRefresh && (
              <button
                type="button"
                onClick={() => updateServiceWorker(true)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reload
              </button>
            )}
            <button
              type="button"
              aria-label="Dismiss PWA notice"
              onClick={() => {
                setOfflineReady(false)
                setNeedRefresh(false)
              }}
              className="cursor-pointer rounded-lg p-1 text-slate-400 transition hover:bg-slate-700 hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
