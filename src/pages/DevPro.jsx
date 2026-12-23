import { FaLinkedin } from 'react-icons/fa'
import { FiArrowRight, FiAward } from 'react-icons/fi'
import { badges, certifications, projets as localProjets } from '../data/projets'
import { apresBts as localApres } from '../data/apresBts'
import { profil } from '../data/profil'
import { useContent } from '../hooks/useContent'
import { useDocLink } from '../components/DocViewer'
import { Icon } from '../lib/icons'
import { asset } from '../lib/site'
import { BlockTitle, PageHeader, Section } from '../components/ui'

/** Développement professionnel : lab, certifications, identité pro, projet pro. */
export default function DevPro() {
  const projets = useContent('projets', localProjets)
  const a = useContent('apresBts', localApres)
  const openDoc = useDocLink()

  return (
    <>
      <PageHeader kicker="Développement pro" title="Développement professionnel">
        Environnement d’apprentissage, certifications, identité professionnelle et projet après le BTS.
      </PageHeader>

      <Section className="!pb-8 !pt-10">
        <BlockTitle n="01" sous="Environnement d’apprentissage personnel, en dehors de la formation.">
          Lab personnel
        </BlockTitle>
        <ul className="grid gap-4 md:grid-cols-3">
          {projets.map((p) => (
            <li key={p.id} className="card p-5">
              <p className="flex items-center gap-2 font-display text-lg font-bold text-navy">
                <Icon name={p.icon} className="text-brand" /> {p.titre}
                <span className="ml-auto rounded bg-page px-2 py-0.5 font-mono text-[11px] font-bold text-navy ring-1 ring-line">{p.statut}</span>
              </p>
              <p className="mt-2 text-ink-2">{p.resume}</p>
              <p className="mt-3 font-mono text-xs font-bold text-navy">{p.technos.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="border-y border-line bg-white">
        <Section className="!py-10">
          <BlockTitle n="02" sous="Cisco Networking Academy · un clic ouvre le document.">
            Badges et certifications
          </BlockTitle>
          <ul className="mb-8 flex flex-wrap gap-6" aria-label="Badges vérifiés">
            {badges.map((b) => (
              <li key={b.id}>
                <button onClick={() => openDoc(b.doc)} className="flex w-32 flex-col items-center gap-2 text-center" aria-label={`Voir l’attestation ${b.titre}`}>
                  <img src={asset(b.image)} alt={`Badge ${b.titre}`} className="h-28 w-28 rounded-2xl" loading="lazy" />
                  <span className="text-sm font-medium leading-snug text-navy">{b.titre}</span>
                </button>
              </li>
            ))}
          </ul>
          <ul className="divide-y divide-line rounded-xl border border-line">
            {certifications.map((c) => (
              <li key={c.id}>
                <button onClick={() => openDoc(`cert-${c.id}`)} className="flex w-full items-center gap-4 px-4 py-3 text-left hover:bg-page">
                  <FiAward className="shrink-0 text-lg text-brand" aria-hidden="true" />
                  <span className="min-w-0 flex-1 font-medium text-ink">{c.titre}</span>
                  <span className="hidden shrink-0 text-sm text-ink-2 sm:block">{c.organisme}</span>
                  <span className="w-24 shrink-0 text-right font-mono text-xs font-bold text-navy">{c.date}</span>
                </button>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section className="!py-10">
        <BlockTitle n="03">Identité professionnelle</BlockTitle>
        <a href={profil.liens.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-xl border border-line bg-white px-5 py-4 hover:border-[#0A66C2]">
          <FaLinkedin className="text-3xl text-[#0A66C2]" aria-hidden="true" />
          <span>
            <span className="block font-semibold text-ink">Profil LinkedIn</span>
            <span className="block text-sm text-ink-2">Lionel-Yvan Ramde</span>
          </span>
          <FiArrowRight className="ml-4 text-brand" aria-hidden="true" />
        </a>
      </Section>

      <div className="border-t border-line bg-white">
        <Section className="!py-10">
          <BlockTitle n="04" sous={a.accroche}>
            Projet professionnel
          </BlockTitle>
          <ol className="grid gap-4 md:grid-cols-3">
            {a.etapes.map((e) => (
              <li key={e.titre} className={`rounded-xl border p-5 ${e.actuel ? 'border-navy' : 'border-line'}`}>
                <p className="font-mono text-xs font-bold text-brand">{e.periode}</p>
                <p className="mt-1 font-display text-lg font-bold text-navy">{e.titre}</p>
                <p className="mt-1 text-ink-2">{e.texte}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <p className="mb-2 font-semibold text-navy">Métiers visés</p>
              <ul className="space-y-1 text-ink">
                {a.metiers.map((m) => (
                  <li key={m.titre}>
                    <strong>{m.titre}</strong> — {m.texte}
                  </li>
                ))}
              </ul>
            </div>
            {a.ecoles?.length > 0 && (
              <div>
                <p className="mb-2 font-semibold text-navy">Écoles ciblées</p>
                <ul className="space-y-1 text-ink">
                  {a.ecoles.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            )}
            {a.demarches?.length > 0 && (
              <div>
                <p className="mb-2 font-semibold text-navy">Démarches engagées</p>
                <ul className="space-y-1 text-ink">
                  {a.demarches.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      </div>
    </>
  )
}
