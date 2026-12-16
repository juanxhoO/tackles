import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { PwaStatusBar } from './PwaStatusBar'
import BottomNavbar from '../shared/Navbar'
export function AppLayout() {
  const navigate = useNavigate();
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-lg flex-col px-4 pt-6 pb-24">
      <header className="mb-6 space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              Tackles PWA
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-100">
              Habit Tracker
            </h1>
          </div>
        </div>
        <PwaStatusBar />
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <BottomNavbar
        linkComponent={NavLink}
        homeTo="/"
        settingsTo="/settings"
        onCreate={() => navigate('/create')}
      />
    </div>
  )
}
