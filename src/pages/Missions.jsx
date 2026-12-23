import { useMemo, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { FiSearch, FiX } from 'react-icons/fi'
import { missions as localMissions, themes } from '../data/missions'
import { competences } from '../data/competences'
import { useContent } from '../hooks/useContent'
import MissionRow from '../components/MissionRow'
import { PageHeader, Section } from '../components/ui'

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Niveau 1 : segmentation imposée par l'épreuve
const segments = [
  { id: 'tous', label: 'Tous' },
  { id: 'ecole', label: 'École' },
  { id: 'pro', label: 'Pro' },
  { id: 'perso', label: 'Perso' },
  { id: 'e6', label: 'E6' },
]
// Niveau 2 : les 5 compétences du bloc 1 (sélection multiple)
const filtresComp = competences.filter((c) => c.id !== 'devpro')
const matchSeg = (m, s) => s === 'tous' || (s === 'e6' ? m.e6 : m.segment === s)

export default function Missions() {
  const missions = useContent('missions', localMissions)
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')

  const segment = params.get('segment') || 'tous'
  const comp = params.get('comp') || ''

  const filtered = useMemo(() => {
    const comps = comp.split(',').filter(Boolean)
    const t = norm(q.trim())
    return missions.filter(
      (m) =>
        matchSeg(m, segment) &&
        (comps.length === 0 || comps.some((c) => m.competences.includes(c))) &&
        (!t || norm([m.code, m.titre, m.resume, m.enClair || '', ...m.technos].join(' ')).includes(t)),
    )
  }, [missions, segment, comp, q])

  // Anciens liens ?m=rp10 : redirection vers la page de la réalisation
  if (params.get('m')) return <Navigate to={`/missions/${params.get('m')}`} replace />

  const comps = comp.split(',').filter(Boolean)
  const update = (patch) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (!v || v === 'tous') next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }
  const toggleComp = (id) => update({ comp: (comps.includes(id) ? comps.filter((c) => c !== id) : [...comps, id]).join(',') })
  const chip = (active) =>
    `min-h-[40px] rounded-md border px-3.5 text-sm font-semibold transition-colors ${active ? 'border-dark bg-dark text-white' : 'border-line bg-white text-navy hover:border-navy'}`

  return (
    <>
      <PageHeader kicker="Réalisations" title="Réalisations professionnelles">
        Contexte, démarche, preuves et résultat : une page par réalisation.
      </PageHeader>

      <Section className="!pt-8">
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Contexte">
            <span className="w-28 shrink-0 text-sm font-semibold text-ink-2">Contexte</span>
            {segments.map((s) => (
              <button key={s.id} onClick={() => update({ segment: s.id })} aria-pressed={segment === s.id} className={chip(segment === s.id)}>
                {s.label} <span className="ml-1 font-mono text-xs opacity-70">{missions.filter((m) => matchSeg(m, s.id)).length}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Compétences">
            <span className="w-28 shrink-0 text-sm font-semibold text-ink-2">Compétences</span>
            {filtresComp.map((c) => {
              const on = comps.includes(c.id)
              return (
                <button key={c.id} onClick={() => toggleComp(c.id)} aria-pressed={on} className={chip(on)} title={c.titre}>
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: c.couleur }} aria-hidden="true" />
                  {c.titre}
                </button>
              )
            })}
          </div>
          <div className="relative max-w-md">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-navy" aria-hidden="true" />
            <input
              id="missions-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher : VPN, GLPI, sauvegarde…"
              className="w-full rounded-md border border-line bg-white py-2.5 pl-9 pr-9 text-ink outline-none placeholder:text-ink-2 focus:border-navy"
              aria-label="Rechercher une réalisation"
            />
            {q && (
              <button onClick={() => setQ('')} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-navy" aria-label="Effacer la recherche">
                <FiX />
              </button>
            )}
          </div>
          {(segment !== 'tous' || comps.length > 0 || q) && (
            <p className="text-sm text-ink-2">
              {filtered.length} réalisation{filtered.length > 1 ? 's' : ''}
              <button
                onClick={() => {
                  setQ('')
                  setParams({}, { replace: true })
                }}
                className="ml-3 font-semibold text-brand hover:underline"
              >
                Tout afficher
              </button>
            </p>
          )}
        </div>

        {segment === 'e6' && filtered.length === 0 ? (
          <p className="card p-6 text-ink">Les deux réalisations retenues pour l’épreuve E6 seront signalées ici.</p>
        ) : filtered.length === 0 ? (
          <p className="card p-6 text-ink">Aucune réalisation ne correspond à ces filtres.</p>
        ) : (
          <div className="space-y-8">
            {themes.map((t) => {
              const list = filtered.filter((m) => m.theme === t.id)
              if (!list.length) return null
              return (
                <section key={t.id} aria-labelledby={`h-${t.id}`}>
                  <h2 id={`h-${t.id}`} className="mb-2 flex items-baseline gap-2 text-lg font-bold">
                    {t.titre} <span className="font-mono text-xs font-bold text-ink-2">{list.length}</span>
                  </h2>
                  <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
                    {list.map((m) => (
                      <MissionRow key={m.id} mission={m} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        )}
      </Section>
    </>
  )
}
