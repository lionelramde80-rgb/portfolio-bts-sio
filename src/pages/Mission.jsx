import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiCalendar, FiCheck, FiDownload, FiFileText, FiList, FiX } from 'react-icons/fi'
import { missions as localMissions, themes } from '../data/missions'
import { competenceById, contextes } from '../data/competences'
import { useContent } from '../hooks/useContent'
import { Icon } from '../lib/icons'
import { asset } from '../lib/site'
import Schema from '../components/Schema'
import { Kpi, Stepper, Timeline } from '../components/MissionBlocks'

function Voisin({ m, dir, state }) {
  if (!m) return <span className="hidden flex-1 sm:block" />
  return (
    <Link
      to={`/missions/${m.id}`}
      state={state}
      className={`flex min-h-[72px] flex-1 items-center gap-4 rounded-xl border border-line bg-white px-5 py-4 hover:border-navy ${dir > 0 ? 'justify-end text-right' : ''}`}
    >
      {dir < 0 && <FiArrowLeft className="shrink-0 text-xl text-brand" aria-hidden="true" />}
      <span className="min-w-0">
        <span className="block font-mono text-xs font-bold text-brand">
          {dir < 0 ? 'Précédente' : 'Suivante'} · {m.code}
        </span>
        <span className="block truncate font-display text-lg font-bold text-navy">{m.titre}</span>
      </span>
      {dir > 0 && <FiArrowRight className="shrink-0 text-xl text-brand" aria-hidden="true" />}
    </Link>
  )
}

/** Une réalisation = une page. Flèches ← → (ou glisser sur mobile) pour passer à la suivante. */
export default function Mission() {
  const { id } = useParams()
  const missions = useContent('missions', localMissions)
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from
  const touch = useRef(null)
  const [zoom, setZoom] = useState(null)

  const ordered = useMemo(() => themes.flatMap((t) => missions.filter((m) => m.theme === t.id)), [missions])
  const i = ordered.findIndex((m) => m.id === id)
  const m = ordered[i]
  const prev = ordered[i - 1]
  const next = ordered[i + 1]

  useEffect(() => {
    if (!m) return
    document.title = `${m.code} · ${m.titre} · Lionel RAMDE`
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
      if (document.querySelector('[role="dialog"]') || document.body.dataset.present) return
      if (e.key === 'ArrowRight' && next) navigate(`/missions/${next.id}`, { state: location.state, replace: true })
      if (e.key === 'ArrowLeft' && prev) navigate(`/missions/${prev.id}`, { state: location.state, replace: true })
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [m, next, prev, navigate, location.state])

  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => e.key === 'Escape' && setZoom(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [zoom])

  if (!m) return <Navigate to="/missions" replace />

  const theme = themes.find((t) => t.id === m.theme)
  const ctx = contextes.find((c) => c.id === m.contexte)
  const visuels = m.slides.filter((s) => s.schema || s.timeline || s.stepper)

  const onTouchStart = (e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 70 && Math.abs(dy) < 50) {
      const cible = dx < 0 ? next : prev
      if (cible) navigate(`/missions/${cible.id}`, { state: location.state, replace: true })
    }
  }

  return (
    <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <header className="bg-dark pt-[64px] text-white lg:pt-[72px]">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6">
          <nav aria-label="Fil d’Ariane" className="mb-4 flex flex-wrap items-center gap-2 text-sm font-medium text-[#c9d5e3]">
            {from ? (
              <Link to={from} className="flex items-center gap-1.5 text-white hover:underline">
                <FiArrowLeft /> Retour
              </Link>
            ) : (
              <Link to="/missions" className="flex items-center gap-1.5 text-white hover:underline">
                <FiList /> Réalisations
              </Link>
            )}
            <span aria-hidden="true">/</span>
            <span>{theme?.titre}</span>
            <span className="ml-auto font-mono text-xs">
              {i + 1} / {ordered.length}
            </span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/15 text-2xl text-white sm:flex">
              <Icon name={m.icon} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-sm font-bold text-[#c9d5e3]">{m.code}</p>
              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">{m.titre}</h1>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
            {m.periode && (
              <span className="flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-white">
                <FiCalendar /> {m.periode}
              </span>
            )}
            <span className="rounded-md bg-white/10 px-2.5 py-1 text-white">{ctx?.label}</span>
            {m.competences.map((c) => (
              <span key={c} className="flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-navy">
                <span className="h-2 w-2 rounded-full" style={{ background: competenceById[c]?.couleur }} />
                {competenceById[c]?.court}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {m.enClair && (
          <p className="mb-6 rounded-lg border-l-4 border-brand bg-white px-5 py-4 text-lg text-ink">
            <span className="mr-2 font-semibold text-navy">En clair :</span>
            {m.enClair}
          </p>
        )}

        {/* Contexte · Réalisation · Résultat */}
        <div className={`grid gap-4 ${m.slides.length > 3 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-3'}`}>
          {m.slides.map((b, k) => (
            <section key={b.titre} className="card flex flex-col p-5" aria-labelledby={`b-${k}`}>
              <h2 id={`b-${k}`} className="flex items-center gap-2 font-display text-base font-bold text-navy">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-dark font-mono text-[11px] text-white">{k + 1}</span>
                {b.titre}
              </h2>
              {b.texte && <p className="mt-3 leading-relaxed text-ink">{b.texte}</p>}
              {b.points && (
                <ul className="mt-3 space-y-2">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-medium leading-snug text-ink">
                      <FiCheck className="mt-0.5 shrink-0 text-[#0B7366]" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              {b.kpi && <Kpi kpi={b.kpi} />}
            </section>
          ))}
        </div>

        {/* Schéma, chronologie, étapes */}
        {visuels.length > 0 && (
          <div className="mt-6 grid gap-6">
            {visuels.map((v) => (
              <div key={v.titre} className="mx-auto w-full max-w-3xl">
                {v.schema && <Schema schema={v.schema} />}
                {v.timeline && <Timeline items={v.timeline} />}
                {v.stepper && (
                  <div className="card p-5">
                    <Stepper steps={v.stepper} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Preuves */}
        {m.preuves?.length > 0 && (
          <section className="mt-8" aria-labelledby="preuves">
            <h2 id="preuves" className="mb-3 text-lg font-bold">
              Preuves
            </h2>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {m.preuves.map((p) => (
                <li key={p.src}>
                  <button onClick={() => setZoom(p)} className="block w-full text-left" aria-label={`Agrandir : ${p.legende}`}>
                    <img src={asset(p.src)} alt={p.legende} className="aspect-[16/10] w-full rounded-lg border border-line bg-white object-cover object-top" loading="lazy" />
                    <span className="mt-1.5 block text-sm font-medium leading-snug text-ink-2">{p.legende}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Rapport, productions, technos */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
          {m.rapport && (
            <a href={asset(m.rapport)} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-md bg-dark px-3 py-1.5 text-sm font-semibold text-white hover:bg-black">
              <FiDownload aria-hidden="true" /> Rapport complet (PDF)
            </a>
          )}
          {m.productions.map((p) => (
            <span key={p} className="flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-sm font-medium text-navy ring-1 ring-line">
              <FiFileText className="text-brand" aria-hidden="true" /> {p}
            </span>
          ))}
          <span className="ml-auto flex flex-wrap gap-1.5">
            {m.technos.map((t) => (
              <span key={t} className="rounded-md bg-page px-2.5 py-1 font-mono text-xs font-bold text-navy ring-1 ring-line">
                {t}
              </span>
            ))}
          </span>
        </div>

        <nav aria-label="Réalisations précédente et suivante" className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Voisin m={prev} dir={-1} state={location.state} />
          <Voisin m={next} dir={1} state={location.state} />
        </nav>
        <p className="mt-4 hidden text-center font-mono text-xs text-ink-2 lg:block">← → au clavier pour passer d’une réalisation à l’autre</p>
      </div>

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={zoom.legende} className="fixed inset-0 z-[60] flex flex-col bg-black/90 p-4" onClick={() => setZoom(null)}>
          <div className="flex items-center justify-between gap-4 pb-3 text-white">
            <p className="font-medium">{zoom.legende}</p>
            <button onClick={() => setZoom(null)} className="flex h-11 w-11 items-center justify-center rounded-md bg-white/10 text-xl" aria-label="Fermer">
              <FiX />
            </button>
          </div>
          <img src={asset(zoom.src)} alt={zoom.legende} className="m-auto max-h-full max-w-full object-contain" />
        </div>
      )}
    </div>
  )
}
