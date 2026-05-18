import { useMemo, useState } from 'react'
import { CheckCircle, ClipboardText, Clock, Plus } from '@phosphor-icons/react'

const completedEvaluations = [
  {
    id: 101,
    collaborator: 'Laura Martinez',
    evaluator: 'Camilo Rojas',
    date: '2026-05-12',
    average: 4.7,
    categories: { kpis: 4.8, technical: 4.6, soft: 4.7 },
    comments: 'Alta capacidad de priorizacion y excelente comunicacion con stakeholders.',
  },
  {
    id: 102,
    collaborator: 'Juan Pablo Mejia',
    evaluator: 'Natalia Castro',
    date: '2026-05-09',
    average: 3.9,
    categories: { kpis: 4.1, technical: 3.8, soft: 3.9 },
    comments: 'Buen dominio tecnico, con oportunidad de fortalecer documentacion y seguimiento.',
  },
]

const pendingEvaluations = [
  { id: 201, collaborator: 'Valentina Torres', dueDate: '2026-05-21', area: 'Data' },
  { id: 202, collaborator: 'Felipe Ospina', dueDate: '2026-05-24', area: 'DevOps' },
  { id: 203, collaborator: 'Daniela Herrera', dueDate: '2026-05-27', area: 'UX Research' },
]

const sections = [
  {
    key: 'kpis',
    title: 'KPIs',
    fields: ['Cumplimiento de objetivos', 'Calidad de entregables', 'Impacto en negocio'],
  },
  {
    key: 'technical',
    title: 'Competencias Tecnicas',
    fields: ['Dominio de herramientas', 'Resolucion de problemas', 'Arquitectura y buenas practicas'],
  },
  {
    key: 'soft',
    title: 'Habilidades Blandas',
    fields: ['Comunicacion', 'Trabajo en equipo', 'Adaptabilidad'],
  },
]

const emptyScores = sections.reduce((acc, section) => {
  acc[section.key] = section.fields.reduce((fieldAcc, field) => {
    fieldAcc[field] = 3
    return fieldAcc
  }, {})
  return acc
}, {})

export default function EvaluacionesPage() {
  const [showForm, setShowForm] = useState(false)
  const [selectedEvaluation, setSelectedEvaluation] = useState(completedEvaluations[0])
  const [scores, setScores] = useState(emptyScores)
  const [comments, setComments] = useState('')

  const formAverage = useMemo(() => {
    const values = Object.values(scores).flatMap((category) => Object.values(category))
    const total = values.reduce((sum, value) => sum + Number(value), 0)
    return (total / values.length).toFixed(1)
  }, [scores])

  const updateScore = (sectionKey, field, value) => {
    setScores((current) => ({
      ...current,
      [sectionKey]: {
        ...current[sectionKey],
        [field]: value,
      },
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setShowForm(false)
    setComments('')
    setScores(emptyScores)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">Evaluaciones</h1>
          <p className="mt-1 text-sm text-slate-500">
            Registra desempeno cuantitativo y comentarios cualitativos.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((current) => !current)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#003A70] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#002C55]"
        >
          <Plus className="h-5 w-5" weight="bold" />
          Nueva Evaluacion
        </button>
      </div>

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <Clock className="h-6 w-6 text-[#F59E0B]" />
              <h2 className="text-lg font-bold text-slate-950">Pendientes</h2>
            </div>
            <div className="space-y-3">
              {pendingEvaluations.map((evaluation) => (
                <article key={evaluation.id} className="rounded-lg border border-amber-100 bg-amber-50 p-4">
                  <p className="font-bold text-slate-950">{evaluation.collaborator}</p>
                  <p className="mt-1 text-sm text-slate-600">{evaluation.area}</p>
                  <p className="mt-3 text-xs font-bold uppercase text-[#F59E0B]">
                    Vence {evaluation.dueDate}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-[#10B981]" />
              <h2 className="text-lg font-bold text-slate-950">Completadas</h2>
            </div>
            <div className="space-y-3">
              {completedEvaluations.map((evaluation) => (
                <button
                  type="button"
                  key={evaluation.id}
                  onClick={() => setSelectedEvaluation(evaluation)}
                  className={`w-full rounded-lg border p-4 text-left transition ${
                    selectedEvaluation.id === evaluation.id
                      ? 'border-[#003A70] bg-blue-50'
                      : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-bold text-slate-950">{evaluation.collaborator}</p>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#10B981]">
                      {evaluation.average}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">Evaluador: {evaluation.evaluator}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {showForm && (
            <form className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm" onSubmit={handleSubmit}>
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Formulario de evaluacion</h2>
                  <p className="text-sm text-slate-500">Promedio calculado: {formAverage}</p>
                </div>
                <ClipboardText className="h-6 w-6 text-[#003A70]" />
              </div>

              <div className="space-y-6">
                {sections.map((section) => (
                  <fieldset key={section.key} className="rounded-lg border border-slate-200 p-4">
                    <legend className="px-2 text-sm font-bold text-[#003A70]">{section.title}</legend>
                    <div className="mt-3 grid gap-4 md:grid-cols-3">
                      {section.fields.map((field) => (
                        <label key={field} className="block">
                          <span className="text-sm font-semibold text-slate-700">{field}</span>
                          <input
                            type="number"
                            min="1"
                            max="5"
                            value={scores[section.key][field]}
                            onChange={(event) => updateScore(section.key, field, event.target.value)}
                            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70] focus:ring-2 focus:ring-[#003A70]/20"
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}

                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Comentarios cualitativos</span>
                  <textarea
                    value={comments}
                    onChange={(event) => setComments(event.target.value)}
                    rows="4"
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70] focus:ring-2 focus:ring-[#003A70]/20"
                    placeholder="Describe logros, contexto y oportunidades de mejora."
                  />
                </label>

                <button
                  type="submit"
                  className="rounded-lg bg-[#003A70] px-5 py-3 text-sm font-bold text-white hover:bg-[#002C55]"
                >
                  Guardar evaluacion
                </button>
              </div>
            </form>
          )}

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Detalle de evaluacion</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase text-slate-500">Promedio</p>
                <p className="mt-2 text-3xl font-bold text-[#003A70]">{selectedEvaluation.average}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase text-slate-500">Colaborador</p>
                <p className="mt-2 font-bold text-slate-950">{selectedEvaluation.collaborator}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase text-slate-500">Fecha</p>
                <p className="mt-2 font-bold text-slate-950">{selectedEvaluation.date}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <p className="rounded-lg border border-slate-100 p-4 text-sm">
                KPIs: <strong>{selectedEvaluation.categories.kpis}</strong>
              </p>
              <p className="rounded-lg border border-slate-100 p-4 text-sm">
                Competencias: <strong>{selectedEvaluation.categories.technical}</strong>
              </p>
              <p className="rounded-lg border border-slate-100 p-4 text-sm">
                Habilidades: <strong>{selectedEvaluation.categories.soft}</strong>
              </p>
            </div>
            <p className="mt-5 rounded-lg bg-blue-50 p-4 text-sm leading-6 text-slate-700">
              {selectedEvaluation.comments}
            </p>
          </section>
        </div>
      </section>
    </div>
  )
}
