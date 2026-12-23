/** En-tête de page sobre : rubrique + titre + une phrase. */
export function PageHeader({ kicker, title, children }) {
  return (
    <header className="bg-dark pt-[64px] text-white lg:pt-[72px]">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-12">
        {kicker && <p className="text-sm font-semibold text-[#c9d5e3]">{kicker}</p>}
        <h1 className="mt-1 text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        {children && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#e5e7eb]">{children}</p>}
      </div>
    </header>
  )
}

export function Section({ children, className = '', id, wide = false }) {
  return (
    <section id={id} className={`mx-auto ${wide ? 'max-w-7xl' : 'max-w-6xl'} px-4 py-14 sm:px-6 ${className}`}>
      {children}
    </section>
  )
}

/** Titre de bloc numéroté. */
export function BlockTitle({ n, children, sous }) {
  return (
    <div className="mb-5">
      {n && <p className="font-mono text-xs font-bold text-brand">{n}</p>}
      <h2 className="text-2xl font-bold">{children}</h2>
      {sous && <p className="mt-1 text-ink-2">{sous}</p>}
    </div>
  )
}
