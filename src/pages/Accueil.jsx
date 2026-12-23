import { Link } from 'react-router-dom'
import { FaLinkedin } from 'react-icons/fa'
import { FiArrowRight, FiFileText } from 'react-icons/fi'
import { profil as localProfil } from '../data/profil'
import { entreprises } from '../data/entreprises'
import { useContent } from '../hooks/useContent'
import { Icon } from '../lib/icons'
import { asset, pages } from '../lib/site'
import { Section } from '../components/ui'
import { useDocLink } from '../components/DocViewer'

/** Accueil : présentation courte, entreprises, CV. Le détail du parcours est dans le CV. */
export default function Accueil() {
  const profil = useContent('profil', localProfil)
  const openDoc = useDocLink()

  return (
    <>
      <header className="bg-dark pt-[64px] text-white lg:pt-[72px]">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:pt-16">
          <p className="text-sm font-semibold text-[#c9d5e3]">
            {profil.formation} · {profil.ecole.split(',')[0]} · session {profil.session}
          </p>
          <h1 className="mt-3 text-5xl font-bold leading-tight text-white sm:text-6xl">
            {profil.prenom} {profil.nom}
          </h1>
          <p className="mt-3 text-xl font-medium text-white">
            {profil.titre} · {profil.entreprise}
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#e5e7eb]">{profil.accroche}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => openDoc('cv')} className="flex items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-dark hover:bg-[#e5e7eb]">
              <FiFileText aria-hidden="true" /> Voir le CV
            </button>
            <a href={profil.liens.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10">
              <FaLinkedin className="text-xl" aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
      </header>

      {/* Sommaire : chaque section en 1 clic */}
      <nav aria-label="Sommaire" className="border-b border-line bg-white">
        <ol className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 py-4 sm:px-6 md:grid-cols-4">
          {pages.slice(1).map((p, i) => (
            <li key={p.to}>
              <Link to={p.to} className="group flex items-center gap-3 rounded-md px-3 py-3 hover:bg-page">
                <span className="font-mono text-xs font-bold text-brand">{String(i + 2).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span className="block font-semibold text-navy">{p.label}</span>
                  <span className="block truncate text-sm text-ink-2">{p.desc}</span>
                </span>
                <FiArrowRight className="ml-auto shrink-0 text-ink-2 group-hover:text-brand" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      {/* Entreprises */}
      <Section id="entreprises">
        <p className="font-mono text-xs font-bold text-brand">ENTREPRISES</p>
        <h2 className="mt-1 text-3xl font-bold">Alternance et stages</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {entreprises.map((e) => (
            <li key={e.id} className="card flex flex-col p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink-2">
                <Icon name={e.icon} className="text-brand" /> {e.type}
              </p>
              <p className="mt-2 font-display text-xl font-bold text-navy">{e.nom}</p>
              <p className="font-medium text-ink">{e.poste}</p>
              <p className="mt-2 flex-1 text-ink-2">{e.contexte}</p>
              <p className="mt-3 text-sm font-medium text-navy">{e.activites.join(' · ')}</p>
              <Link to={e.mission ? `/missions/${e.mission}` : '/missions?segment=pro'} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                {e.mission ? 'Voir la réalisation' : 'Voir les missions en entreprise'} <FiArrowRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* CV */}
      <div className="border-t border-line bg-white">
        <Section className="grid items-center gap-8 md:grid-cols-[260px_1fr]">
          <button onClick={() => openDoc('cv')} className="block overflow-hidden rounded-lg border border-line" aria-label="Ouvrir le CV">
            <img src={asset(profil.cvApercu)} alt="Aperçu du CV" className="block w-full" loading="lazy" />
          </button>
          <div>
            <p className="font-mono text-xs font-bold text-brand">CV</p>
            <h2 className="mt-1 text-3xl font-bold">Curriculum vitæ</h2>
            <p className="mt-2 max-w-xl text-ink-2">Parcours complet, formations et compétences.</p>
            <button onClick={() => openDoc('cv')} className="mt-4 inline-flex items-center gap-2 rounded-md bg-dark px-5 py-3 font-semibold text-white hover:bg-black">
              <FiFileText aria-hidden="true" /> Ouvrir le CV
            </button>
          </div>
        </Section>
      </div>
    </>
  )
}
