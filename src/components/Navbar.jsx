import { Link, useLocation } from 'react-router-dom'
import { FiMonitor, FiSearch } from 'react-icons/fi'
import { profil } from '../data/profil'
import { pages, prefetch, sectionOf } from '../lib/site'
import { Icon } from '../lib/icons'

/** Menu sobre : 5 sections, recherche, mode présentation. Barre fixe en bas sur mobile. */
export default function Navbar({ onSearch, onPresent }) {
  const { pathname } = useLocation()
  const current = sectionOf(pathname) || pathname

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-dark">
        <div className="mx-auto flex h-[64px] max-w-6xl items-center gap-4 px-4 sm:px-6 lg:h-[72px]">
          <Link to="/" className="shrink-0 leading-tight" aria-label="Accueil">
            <span className="block font-display text-[17px] font-bold text-white">
              {profil.prenom} {profil.nom}
            </span>
            <span className="block text-xs font-medium text-[#c9d5e3]">BTS SIO SISR · session {profil.session}</span>
          </Link>

          <nav aria-label="Navigation principale" className="ml-auto hidden items-center gap-1 lg:flex">
            {pages.map((p) => {
              const active = p.to === current
              return (
                <Link
                  key={p.to}
                  to={p.to}
                  onMouseEnter={() => prefetch(p.to)}
                  onFocus={() => prefetch(p.to)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-md px-3 py-2 text-[15px] font-medium transition-colors ${
                    active ? 'bg-white text-dark' : 'text-[#e5e7eb] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {p.label === 'Développement professionnel' ? 'Développement pro' : p.label}
                </Link>
              )
            })}
          </nav>

          <button
            onClick={onSearch}
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-md text-lg text-white hover:bg-white/10 lg:ml-2"
            aria-label="Rechercher (Ctrl + K)"
            title="Rechercher (Ctrl + K)"
          >
            <FiSearch />
          </button>
          <button
            onClick={onPresent}
            className="hidden h-10 items-center gap-2 rounded-md border border-white/25 px-3 text-sm font-semibold text-white hover:bg-white/10 lg:flex"
            title="Plein écran, ← → pour avancer, Échap pour quitter"
            aria-label="Mode présentation"
          >
            <FiMonitor /> Présenter
          </button>
        </div>
      </header>

      <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-dark pb-[env(safe-area-inset-bottom)] lg:hidden">
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {pages.map((p) => {
            const active = p.to === current
            return (
              <li key={p.to}>
                <Link
                  to={p.to}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium ${active ? 'text-white' : 'text-[#9ca3af]'}`}
                >
                  <Icon name={p.icon} className="text-lg" />
                  {p.court}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
