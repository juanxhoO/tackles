import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { PwaStatusBar } from './PwaStatusBar'
import { useState } from 'react'
import BottomNavbar from '../shared/Navbar'
import Notification, { type NotificationItemData } from '../shared/Notification'
export function AppLayout() {

  const INITIAL_NOTIFICATIONS: NotificationItemData[] = [
    {
      id: '1',
      title: 'Morning habit reminder',
      description: 'Time to log "Escribir 3 ideas" (3 ideas).',
      timestamp: '08:30 AM',
      read: false,
    },
    {
      id: '2',
      title: '3/5 habits completed today',
      description: 'You reached 60% of your daily goal.',
      timestamp: '11:15 AM',
      read: false,
    },
    {
      id: '3',
      title: 'Weekly streak active',
      description: '5 days in a row on your weekday habits.',
      timestamp: 'Yesterday',
      read: true,
    },
  ];
  const handleMarkAsRead = (id: string) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDismiss = (id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    setItems([]);
  };

  const [items, setItems] = useState<NotificationItemData[]>(INITIAL_NOTIFICATIONS);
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
          <Notification
            notifications={items}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDismiss={handleDismiss}
            onClearAll={handleClearAll}
          />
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
