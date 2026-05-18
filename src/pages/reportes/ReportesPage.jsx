import { useMemo, useState } from 'react'
import { FileText, Gauge, TrendDown, TrendUp } from '@phosphor-icons/react'

const reportData = {
  'Laura Martinez': {
    average: 4.7,
    categories: { KPIs: 4.8, Competencias: 4.6, Habilidades: 4.7 },
    recommendation:
      'Mantenerla en proyectos de alta visibilidad y asignarle mentorias para multiplicar sus practicas de priorizacion.',
  },
  'Santiago Gomez': {
    average: 4.4,
    categories: { KPIs: 4.2, Competencias: 4.7, Habilidades: 4.3 },
    recommendation:
      'Potenciar su liderazgo tecnico con ownership de componentes criticos y seguimiento quincenal de objetivos.',
  },
  'Valentina Torres': {
    average: 3.8,
    categories: { KPIs: 3.7, Competencias: 4.1, Habilidades: 3.6 },
    recommendation:
      'Crear plan de acompanamiento en comunicacion ejecutiva y definicion de entregables con criterios claros.',
  },
}

function getSignal(score) {
  if (score >= 4.4) {
    return { label: 'Alto', color: 'bg-[#10B981]', soft: 'bg-emerald-50', text: 'text-[#10B981]' }
  }
  if (score >= 3.7) {
    return { label: 'Medio', color: 'bg-[#F59E0B]', soft: 'bg-amber-50', text: 'text-[#F59E0B]' }
  }
  return { label: 'Bajo', color: 'bg-red-500', soft: 'bg-red-50', text: 'text-red-600' }
}

export default function ReportesPage() {
  const [selected, setSelected] = useState('Laura Martinez')
  const data = reportData[selected]
  const signal = getSignal(data.average)

  const sortedCategories = useMemo(
    () => Object.entries(data.categories).sort((a, b) => b[1] - a[1]),
    [data],
  )

  const strengths = sortedCategories.slice(0, 2)
  const improvements = [...sortedCategories].reverse().slice(0, 2)

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">Reportes</h1>
          <p className="mt-1 text-sm text-slate-500">
            Resume resultados por colaborador y genera recomendaciones accionables.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#003A70] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#002C55]"
        >
          <FileText className="h-5 w-5" weight="bold" />
          Generar Reporte PDF
        </button>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block max-w-sm">
          <span className="text-sm font-semibold text-slate-700">Colaborador</span>
          <select
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#003A70] focus:ring-2 focus:ring-[#003A70]/20"
          >
            {Object.keys(reportData).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-500">Promedio general</p>
              <p className="mt-2 text-5xl font-bold text-slate-950">{data.average}</p>
            </div>
            <div className={`rounded-full p-5 ${signal.soft}`}>
              <Gauge className={`h-10 w-10 ${signal.text}`} weight="bold" />
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-slate-100 p-4">
            <p className="text-sm font-bold text-slate-700">Semaforo visual</p>
            <div className="mt-4 flex items-center gap-3">
              {['Bajo', 'Medio', 'Alto'].map((label) => (
                <div
                  key={label}
                  className={`flex flex-1 items-center justify-center rounded-lg px-3 py-3 text-sm font-bold ${
                    signal.label === label
                      ? `${signal.color} text-white`
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-950">Puntaje por categoria</h2>
          <div className="mt-5 space-y-4">
            {Object.entries(data.categories).map(([category, score]) => (
              <div key={category}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold text-slate-700">{category}</span>
                  <span className="font-bold text-[#003A70]">{score}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100">
                  <div
                    className="h-3 rounded-full bg-[#003A70]"
                    style={{ width: `${(score / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <TrendUp className="h-6 w-6 text-[#10B981]" />
            <h2 className="text-lg font-bold text-slate-950">Fortalezas</h2>
          </div>
          <div className="space-y-3">
            {strengths.map(([category, score]) => (
              <div key={category} className="rounded-lg bg-emerald-50 p-4">
                <p className="font-bold text-slate-950">{category}</p>
                <p className="text-sm text-[#10B981]">Puntaje {score}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <TrendDown className="h-6 w-6 text-[#F59E0B]" />
            <h2 className="text-lg font-bold text-slate-950">Aspectos por mejorar</h2>
          </div>
          <div className="space-y-3">
            {improvements.map(([category, score]) => (
              <div key={category} className="rounded-lg bg-amber-50 p-4">
                <p className="font-bold text-slate-950">{category}</p>
                <p className="text-sm text-[#F59E0B]">Puntaje {score}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-slate-950">Recomendacion</h2>
        <p className="mt-3 rounded-lg bg-blue-50 p-4 text-sm leading-6 text-slate-700">
          {data.recommendation}
        </p>
      </section>
    </div>
  )
}
