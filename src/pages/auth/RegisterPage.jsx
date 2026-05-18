import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { EnvelopeSimple, Lock, SpinnerGap, UserCircle } from '@phosphor-icons/react'
import { useAuth } from '../../context/AuthContext'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('colaborador')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await register(email, password, role)
      navigate('/', { replace: true })
    } catch (firebaseError) {
      setError('No pudimos crear la cuenta. Valida los datos e intenta de nuevo.')
      console.error(firebaseError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#003A70] via-[#075A9C] to-[#10B981] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#10B981]">
            TalentPulse
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Crear acceso</h1>
          <p className="mt-2 text-sm text-slate-500">Registra un usuario para la plataforma.</p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Email</span>
            <div className="mt-2 flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 focus-within:border-[#003A70] focus-within:ring-2 focus-within:ring-[#003A70]/20">
              <EnvelopeSimple className="h-5 w-5 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 outline-none"
                required
              />
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Contrasena</span>
            <div className="mt-2 flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 focus-within:border-[#003A70] focus-within:ring-2 focus-within:ring-[#003A70]/20">
              <Lock className="h-5 w-5 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 outline-none"
                minLength={6}
                required
              />
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Rol</span>
            <div className="mt-2 flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3">
              <UserCircle className="h-5 w-5 text-slate-400" />
              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 outline-none"
              >
                <option value="colaborador">Colaborador</option>
                <option value="evaluador">Evaluador</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#003A70] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:bg-[#002C55] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting && <SpinnerGap className="h-5 w-5 animate-spin" />}
            Crear cuenta
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Ya tienes cuenta?{' '}
          <Link to="/login" className="font-semibold text-[#003A70] hover:underline">
            Iniciar sesion
          </Link>
        </p>
      </div>
    </div>
  )
}
