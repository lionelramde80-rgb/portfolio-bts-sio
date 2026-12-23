// Blocs visuels d'une réalisation : chiffre clé, chronologie, étapes.
export function Kpi({ kpi }) {
  return (
    <div className="mt-4 flex items-center gap-4 rounded-lg bg-dark px-5 py-4">
      <span className="whitespace-nowrap font-display text-4xl font-bold text-white">{kpi.valeur}</span>
      <span className="font-semibold leading-snug text-white">{kpi.label}</span>
    </div>
  )
}

const etats = {
  down: { color: '#C62A2F', label: 'DOWN' },
  alert: { color: '#B45309', label: 'ALERTE' },
  up: { color: '#1E5EFF', label: 'UP' },
  ok: { color: '#0B7366', label: 'OK' },
}

/** Chronologie façon journal de supervision. */
export function Timeline({ items }) {
  return (
    <ol className="overflow-hidden rounded-xl border border-line bg-white">
      {items.map((t) => {
        const e = etats[t.etat] || etats.ok
        return (
          <li key={t.label} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0">
            <span className="w-[6.5rem] shrink-0 font-mono text-sm font-bold text-navy">{t.heure}</span>
            <span className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white" style={{ background: e.color }}>
              {e.label}
            </span>
            <span className="min-w-0 font-medium text-ink">{t.label}</span>
          </li>
        )
      })}
    </ol>
  )
}

/** Étapes successives (cycle de vie d'un ticket, anneaux de mise à jour…). */
export function Stepper({ steps }) {
  return (
    <ol className="flex items-start">
      {steps.map((s, k) => (
        <li key={s} className="flex flex-1 items-start last:flex-none">
          <span className="flex flex-col items-center gap-1.5 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dark font-mono text-sm font-bold text-white">{k + 1}</span>
            <span className="max-w-[7rem] text-sm font-semibold text-navy">{s}</span>
          </span>
          {k < steps.length - 1 && <span className="mx-1 mt-5 h-0.5 flex-1 bg-line" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  )
}
