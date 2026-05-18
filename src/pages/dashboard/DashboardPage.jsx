import {
  CalendarBlank,
  ChartBar,
  CheckCircle,
  Clock,
  TrendUp,
  Users,
} from '@phosphor-icons/react'

const kpis = [
  { title: 'Promedio general', value: '4.3', helper: '+0.4 vs trimestre anterior', icon: TrendUp },
  { title: 'Evaluaciones pendientes', value: '18', helper: '7 vencen esta semana', icon: Clock },
  { title: 'Completadas este mes', value: '42', helper: '86% de avance', icon: CheckCircle },
  { title: 'Colaboradores', value: '128', helper: '12 areas activas', icon: Users },
]

const latestEvaluations = [
  {
    name: 'Laura Martinez',
    area: 'Producto',
    evaluator: 'Camilo Rojas',
    score: 4.7,
    status: 'Completada',
  },
  {
    name: 'Santiago Gomez',
    area: 'Ingenieria',
    evaluator: 'Diana Prieto',
    score: 4.4,
    status: 'Completada',
  },
  {
    name: 'Valentina Torres',
    area: 'Data',
    evaluator: 'Andres Salazar',
    score: 0,
    status: 'Pendiente',
  },
  {
    name: 'Juan Pablo Mejia',
    area: 'QA',
    evaluator: 'Natalia Castro',
    score: 3.9,
    status: 'Completada',
  },
]

const scoreByCollaborator = [
  { name: 'Laura', score: 94 },
  { name: 'Santiago', score: 88 },
  { name: 'Valentina', score: 76 },
  { name: 'Juan P.', score: 78 },
  { name: 'Daniela', score: 91 },
]

const upcoming = [
  { name: 'Daniela Herrera', date: '22 May', area: 'UX Research' },
  { name: 'Felipe Ospina', date: '24 May', area: 'DevOps' },
  { name: 'Maria Camila Ruiz', date: '27 May', area: 'Customer Success' },
]

function KpiCard({ item }) {
  const Icon = item.icon

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{item.title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-950">{item.value}</h3>
          <p className="mt-2 text-xs font-semibold text-[#10B981]">{item.helper}</p>
        </div>
        <div className="rounded-lg bg-[#003A70]/10 p-3 text-[#003A70]">
          <Icon className="h-6 w-6" weight="bold" />
        </div>
      </div>
    </article>
  )
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-950">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Vista ejecutiva del desempeno y avance de evaluaciones.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => (
          <KpiCard key={item.title} item={item} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.9fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-950">Ultimas evaluaciones</h2>
              <p className="text-sm text-slate-500">Datos mock listos para conectar a Firestore.</p>
            </div>
            <ChartBar className="h-6 w-6 text-[#003A70]" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Colaborador</th>
                  <th className="py-3 pr-4">Area</th>
                  <th className="py-3 pr-4">Evaluador</th>
                  <th className="py-3 pr-4">Puntaje</th>
                  <th className="py-3">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {latestEvaluations.map((evaluation) => (
                  <tr key={evaluation.name} className="text-slate-700">
                    <td className="py-4 pr-4 font-semibold text-slate-950">{evaluation.name}</td>
                    <td className="py-4 pr-4">{evaluation.area}</td>
                    <td className="py-4 pr-4">{evaluation.evaluator}</td>
                    <td className="py-4 pr-4">
                      {evaluation.score ? evaluation.score.toFixed(1) : 'Sin calificar'}
                    </td>
                    <td className="py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          evaluation.status === 'Completada'
                            ? 'bg-emerald-50 text-[#10B981]'
                            : 'bg-amber-50 text-[#F59E0B]'
                        }`}
                      >
                        {evaluation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-950">Puntaje por colaborador</h2>
          <div className="mt-6 flex h-64 items-end gap-4">
            {scoreByCollaborator.map((item) => (
              <div key={item.name} className="flex h-full flex-1 flex-col items-center justify-end">
                <div className="mb-2 text-xs font-bold text-slate-700">{item.score}%</div>
                <div
                  className="w-full rounded-t-lg bg-[#003A70]"
                  style={{ height: `${item.score}%` }}
                />
                <p className="mt-3 text-xs font-medium text-slate-500">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <CalendarBlank className="h-6 w-6 text-[#003A70]" />
          <h2 className="text-lg font-bold text-slate-950">Proximas evaluaciones</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {upcoming.map((item) => (
            <article key={item.name} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <p className="text-sm font-bold text-slate-950">{item.name}</p>
              <p className="mt-1 text-sm text-slate-500">{item.area}</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[#F59E0B]">
                {item.date}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
