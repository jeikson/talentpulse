import { useMemo } from 'react'
import { CaretRight } from '@phosphor-icons/react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const labels = {
  '/': 'Dashboard',
  '/colaboradores': 'Colaboradores',
  '/evaluaciones': 'Evaluaciones',
  '/reportes': 'Reportes',
}

export default function Navbar({ menuButton }) {
  const location = useLocation()
  const { user } = useAuth()

  const currentLabel = labels[location.pathname] || 'Dashboard'
  const userName = user?.displayName || user?.email?.split('@')[0] || 'Usuario'
  const initial = useMemo(() => userName.charAt(0).toUpperCase(), [userName])

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {menuButton}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>TalentPulse</span>
            <CaretRight className="h-4 w-4" />
            <span className="font-semibold text-slate-900">{currentLabel}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-slate-900">{userName}</p>
            <p className="text-xs text-slate-500">{user?.email || 'Sesion activa'}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#003A70] text-sm font-bold text-white">
            {initial}
          </div>
        </div>
      </div>
    </header>
  )
}
