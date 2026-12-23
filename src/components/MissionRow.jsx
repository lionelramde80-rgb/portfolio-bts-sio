import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import { competenceById } from '../data/competences'
import { Icon } from '../lib/icons'

/** Réalisation sur une ligne : code, titre, résumé, technos, compétences, date. */
export default function MissionRow({ mission }) {
  return (
    <Link to={`/missions/${mission.id}`} className="group flex w-full items-center gap-4 px-4 py-3.5 text-left hover:bg-page sm:px-5" aria-label={`Ouvrir ${mission.code} : ${mission.titre}`}>
      <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-page text-lg text-navy ring-1 ring-line sm:flex">
        <Icon name={mission.icon} />
      </span>
      <span className="w-[5.2rem] shrink-0 font-mono text-[13px] font-bold text-brand">{mission.code}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-snug text-ink">{mission.titre}</span>
        <span className="block truncate text-sm text-ink-2">{mission.resume}</span>
      </span>
      <span className="hidden shrink-0 gap-1.5 lg:flex">
        {mission.technos.slice(0, 3).map((t) => (
          <span key={t} className="rounded bg-page px-1.5 py-0.5 font-mono text-[11px] font-bold text-navy ring-1 ring-line">
            {t}
          </span>
        ))}
      </span>
      <span className="hidden shrink-0 gap-1 md:flex" aria-label="Compétences">
        {mission.competences.map((c) => (
          <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: competenceById[c]?.couleur }} title={competenceById[c]?.titre} />
        ))}
      </span>
      <span className="hidden w-[9.5rem] shrink-0 whitespace-nowrap text-right font-mono text-[11px] font-bold text-ink-2 xl:block">{mission.periode}</span>
      <FiChevronRight className="shrink-0 text-lg text-brand" aria-hidden="true" />
    </Link>
  )
}
