import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { PlayerBar } from '@/features/player/ui/PlayerBar'
import { ToastViewport } from '@/features/toasts/ui/ToastViewport'
import { StateView } from '@/shared/ui/StateView'
import { Header } from './Header'

/** Спільний layout: header з навігацією, контент маршруту, toasts і програвач */
export function AppLayout() {
  return (
    <>
      <Header />
      <main className="app">
        {/* Suspense потрібен для lazy-маршрутів (code splitting) */}
        <Suspense fallback={<StateView variant="loading" message="Loading..." />}>
          <Outlet />
        </Suspense>
      </main>
      <ToastViewport />
      <PlayerBar />
    </>
  )
}
