import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface UserSettings {
  manuallyResetHabits: boolean
}

interface SettingsState extends UserSettings {
  updatedAt: string | null
  setManuallyResetHabits: (enabled: boolean) => void
  hydrateSettings: (settings: Partial<UserSettings>, updatedAt?: string) => void
}

const DEFAULT_SETTINGS: UserSettings = {
  manuallyResetHabits: false,
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      updatedAt: null,

      setManuallyResetHabits: (enabled) =>
        set({
          manuallyResetHabits: enabled,
          updatedAt: new Date().toISOString(),
        }),

      hydrateSettings: (settings, updatedAt) =>
        set((state) => ({
          ...state,
          ...settings,
          updatedAt: updatedAt ?? state.updatedAt,
        })),
    }),
    {
      name: 'tackles:settings-v1',
    },
  ),
)
