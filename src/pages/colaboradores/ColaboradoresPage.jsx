import { useState } from 'react'
import { PencilSimple, Plus, Trash, X } from '@phosphor-icons/react'

const initialCollaborators = [
  {
    id: 1,
    name: 'Laura Martinez',
    email: 'laura.martinez@talentpulse.co',
    area: 'Producto',
    leader: 'Camilo Rojas',
    role: 'Product Manager',
    status: 'Activo',
  },
  {
    id: 2,
    name: 'Santiago Gomez',
    email: 'santiago.gomez@talentpulse.co',
    area: 'Ingenieria',
    leader: 'Diana Prieto',
    role: 'Frontend Engineer',
    status: 'Activo',
  },
  {
    id: 3,
    name: 'Valentina Torres',
    email: 'valentina.torres@talentpulse.co',
    area: 'Data',
    leader: 'Andres Salazar',
    role: 'Data Analyst',
    status: 'En seguimiento',
  },
]

const leaders = ['Camilo Rojas', 'Diana Prieto', 'Andres Salazar', 'Natalia Castro']
const areas = ['Producto', 'Ingenieria', 'Data', 'QA', 'DevOps', 'Customer Success']

const emptyForm = {
  name: '',
  email: '',
  area: areas[0],
  leader: leaders[0],
  role: '',
  status: 'Activo',
}

export default function ColaboradoresPage() {
  const [collaborators, setCollaborators] = useState(initialCollaborators)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const openCreateModal = () => {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEditModal = (collaborator) => {
    setEditingId(collaborator.id)
    setForm({
      name: collaborator.name,
      email: collaborator.email,
      area: collaborator.area,
      leader: collaborator.leader,
      role: collaborator.role,
      status: collaborator.status,
    })
    setModalOpen(true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (editingId) {
      setCollaborators((current) =>
        current.map((item) => (item.id === editingId ? { ...item, ...form } : item)),
      )
    } else {
      setCollaborators((current) => [{ id: Date.now(), ...form }, ...current])
    }

    setModalOpen(false)
  }

  const removeCollaborator = (id) => {
    setCollaborators((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">Colaboradores</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gestiona perfiles, lideres y estado de cada colaborador.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#003A70] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#002C55]"
        >
          <Plus className="h-5 w-5" weight="bold" />
          Agregar Colaborador
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Nombre</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Area</th>
                <th className="px-5 py-4">Lider asignado</th>
                <th className="px-5 py-4">Estado</th>
                <th className="px-5 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {collaborators.map((collaborator) => (
                <tr key={collaborator.id} className="text-slate-700">
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-950">{collaborator.name}</p>
                    <p className="text-xs text-slate-500">{collaborator.role}</p>
                  </td>
                  <td className="px-5 py-4">{collaborator.email}</td>
                  <td className="px-5 py-4">{collaborator.area}</td>
                  <td className="px-5 py-4">{collaborator.leader}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        collaborator.status === 'Activo'
                          ? 'bg-emerald-50 text-[#10B981]'
                          : 'bg-amber-50 text-[#F59E0B]'
                      }`}
                    >
                      {collaborator.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        aria-label="Editar colaborador"
                        onClick={() => openEditModal(collaborator)}
                        className="rounded-lg border border-slate-200 p-2 text-[#003A70] hover:bg-slate-50"
                      >
                        <PencilSimple className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Eliminar colaborador"
                        onClick={() => removeCollaborator(collaborator.id)}
                        className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4">
          <div className="w-full max-w-xl rounded-xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-950">
                {editingId ? 'Editar colaborador' : 'Agregar colaborador'}
              </h2>
              <button
                type="button"
                aria-label="Cerrar modal"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="sm:col-span-2">
                <span className="text-sm font-semibold text-slate-700">Nombre</span>
                <input
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70] focus:ring-2 focus:ring-[#003A70]/20"
                  required
                />
              </label>
              <label className="sm:col-span-2">
                <span className="text-sm font-semibold text-slate-700">Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70] focus:ring-2 focus:ring-[#003A70]/20"
                  required
                />
              </label>
              <label>
                <span className="text-sm font-semibold text-slate-700">Area</span>
                <select
                  value={form.area}
                  onChange={(event) => setForm({ ...form, area: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70]"
                >
                  {areas.map((area) => (
                    <option key={area}>{area}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-sm font-semibold text-slate-700">Lider</span>
                <select
                  value={form.leader}
                  onChange={(event) => setForm({ ...form, leader: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70]"
                >
                  {leaders.map((leader) => (
                    <option key={leader}>{leader}</option>
                  ))}
                </select>
              </label>
              <label className="sm:col-span-2">
                <span className="text-sm font-semibold text-slate-700">Cargo</span>
                <input
                  value={form.role}
                  onChange={(event) => setForm({ ...form, role: event.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70] focus:ring-2 focus:ring-[#003A70]/20"
                  required
                />
              </label>
              <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#003A70] px-4 py-3 text-sm font-bold text-white"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
