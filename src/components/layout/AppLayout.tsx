import { BarChart3, CheckCircle2, ListTodo, Settings } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { PwaStatusBar } from './PwaStatusBar'

const navItems = [
  { to: '/', label: 'Today', icon: CheckCircle2 },
  { to: '/habits', label: 'Habits', icon: ListTodo },
  { to: '/stats', label: 'Stats', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

export function AppLayout() {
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

      <nav
        aria-label="Primary navigation"
        className="fixed right-0 bottom-0 left-0 z-20 border-t border-slate-800 bg-slate-950/95 backdrop-blur"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 py-3 text-xs font-medium transition ${
                  isActive
                    ? 'text-emerald-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
