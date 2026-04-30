import { Outlet, useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className={`h-full flex flex-col ${isHome ? 'overflow-hidden' : 'overflow-y-auto bg-gray-50'}`}>
      <main className={`flex-1 ${isHome ? 'relative overflow-hidden' : 'px-4 pt-6 pb-24'}`}>
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
