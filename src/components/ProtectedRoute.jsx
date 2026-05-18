import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { SpinnerGap } from '@phosphor-icons/react'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <SpinnerGap className="h-9 w-9 animate-spin text-[#003A70]" weight="bold" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
