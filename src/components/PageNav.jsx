import { Link, useLocation } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { pages, prefetch } from '../lib/site'

function Card({ page, dir }) {
  return (
    <Link
      to={page.to}
      onMouseEnter={() => prefetch(page.to)}
      onFocus={() => prefetch(page.to)}
      className={`group flex min-h-[72px] flex-1 items-center gap-4 rounded-xl border border-line bg-white px-5 py-4 hover:border-navy ${dir > 0 ? 'justify-end text-right' : ''}`}
    >
      {dir < 0 && <FiArrowLeft className="shrink-0 text-xl text-brand" aria-hidden="true" />}
      <span className="min-w-0">
        <span className="block font-mono text-xs font-bold text-brand">
          {dir < 0 ? 'Précédent' : 'Suivant'} · {String(pages.indexOf(page) + 1).padStart(2, '0')}
        </span>
        <span className="block truncate font-display text-lg font-bold text-navy">{page.label}</span>
      </span>
      {dir > 0 && <FiArrowRight className="shrink-0 text-xl text-brand" aria-hidden="true" />}
    </Link>
  )
}

/** Bas de page : section précédente / suivante dans l'ordre de la trame. */
export default function PageNav() {
  const { pathname } = useLocation()
  const i = pages.findIndex((p) => p.to === pathname)
  if (i < 0) return null
  const prev = pages[i - 1]
  const next = pages[i + 1]
  return (
    <nav aria-label="Sections précédente et suivante" className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pb-14 pt-2 sm:flex-row sm:px-6">
      {prev ? <Card page={prev} dir={-1} /> : <span className="hidden flex-1 sm:block" />}
      {next && <Card page={next} dir={1} />}
    </nav>
  )
}
