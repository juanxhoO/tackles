import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { SettingsPage } from '../pages/SettingsPage'
import { StatsPage } from '../pages/StatsPage'
import { TodayPage } from '../pages/TodayPage'
import HabitsPage, { CreateHabitPage } from '../pages/CreateHabit'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <TodayPage /> },
      { path: 'habits', element: <HabitsPage /> },
      { path: 'habits/:id/edit', element: <CreateHabitPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'create', element: <CreateHabitPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])
