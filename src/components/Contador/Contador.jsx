import { useState } from 'react'

// Parte 1: contador com useState (copos de água bebidos no dia)
function Contador() {
  const [copos, setCopos] = useState(0) // [valorAtual, funcaoAtualizadora]
  const meta = 8

  return (
    <section className="rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-teal-100">
      <h2 className="text-lg font-extrabold text-teal-900">Parte 1 — Copos de água hoje</h2>
      <p className="text-sm text-slate-500">Contador com useState. Meta: {meta} copos.</p>

      <p className="my-4 text-6xl font-extrabold text-teal-600" aria-live="polite">
        {copos}
      </p>
      <div className="mx-auto mb-4 flex max-w-xs justify-center gap-1" aria-hidden="true">
        {Array.from({ length: meta }, (_, i) => (
          <span key={i} className={`h-6 w-4 rounded-b-md ${i < copos ? 'bg-teal-400' : 'bg-teal-100'}`} />
        ))}
      </div>

      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={() => setCopos((anterior) => anterior - 1)}
          disabled={copos === 0}
          className="h-12 w-12 rounded-full bg-teal-100 text-2xl font-bold text-teal-800 hover:bg-teal-200 disabled:opacity-40"
          aria-label="Tirar um copo"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => setCopos(0)}
          className="rounded-full border-2 border-teal-200 px-5 font-bold text-teal-700 hover:bg-teal-50"
        >
          Zerar
        </button>
        <button
          type="button"
          onClick={() => setCopos((anterior) => anterior + 1)}
          className="h-12 w-12 rounded-full bg-teal-600 text-2xl font-bold text-white hover:bg-teal-700"
          aria-label="Mais um copo"
        >
          +
        </button>
      </div>
      {copos >= meta && <p className="mt-3 font-bold text-emerald-600">Meta batida! 💧</p>}
    </section>
  )
}

export default Contador
