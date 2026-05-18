import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import {
  ChartBar,
  ClipboardText,
  House,
  List,
  SignOut,
  Users,
  X,
} from '@phosphor-icons/react'
import { useAuth } from '../context/AuthContext'
import Navbar from './Navbar'

const navItems = [
  { label: 'Dashboard', path: '/', icon: House },
  { label: 'Colaboradores', path: '/colaboradores', icon: Users },
  { label: 'Evaluaciones', path: '/evaluaciones', icon: ClipboardText },
  { label: 'Reportes', path: '/reportes', icon: ChartBar },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { logout } = useAuth()
  const location = useLocation()

  const sidebar = (
    <aside className="flex h-full w-72 flex-col bg-[#003A70] text-white shadow-xl">
      <div className="flex h-16 items-center justify-between px-5">
        <Link to="/" className="text-xl font-bold tracking-wide" onClick={() => setOpen(false)}>
          TalentPulse
        </Link>
        <button
          type="button"
          aria-label="Cerrar menu"
          className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-4 flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                active ? 'bg-white text-[#003A70]' : 'text-blue-50 hover:bg-white/10'
              }`}
            >
              <Icon className="h-5 w-5" weight={active ? 'fill' : 'regular'} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-blue-50 transition hover:bg-white/10"
        >
          <SignOut className="h-5 w-5" />
          Cerrar sesion
        </button>
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">{sidebar}</div>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Cerrar menu"
            className="absolute inset-0 bg-slate-950/40"
            onClick={() => setOpen(false)}
          />
          <div className="relative h-full">{sidebar}</div>
        </div>
      )}

      <div className="lg:pl-72">
        <Navbar
          onMenuClick={() => setOpen(true)}
          menuButton={
            <button
              type="button"
              aria-label="Abrir menu"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm lg:hidden"
              onClick={() => setOpen(true)}
            >
              <List className="h-5 w-5" />
            </button>
          }
        />
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
