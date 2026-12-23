import { FiCalendar } from 'react-icons/fi'
import { veille as local } from '../data/veille'
import { useContent } from '../hooks/useContent'
import { Icon } from '../lib/icons'
import { PageHeader, Section } from '../components/ui'

/** Veille : un exemple daté en premier, puis les axes suivis, la méthode et les sources. */
export default function Veille() {
  const v = useContent('veille', local)
  const ex = v.exemple
  const axeEx = v.axes.find((a) => a.id === ex?.axe)

  return (
    <>
      <PageHeader kicker="Veille" title="Veille technologique">
        {v.sujet}
      </PageHeader>

      {ex && (
        <Section className="!pb-6 !pt-10">
          <p className="mb-3 font-mono text-xs font-bold text-brand">EXEMPLE CONCRET</p>
          <article className="card p-6">
            <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-ink-2">
              <span className="flex items-center gap-1.5 rounded bg-page px-2 py-1 font-mono text-navy ring-1 ring-line">
                <FiCalendar aria-hidden="true" /> {ex.date}
              </span>
              {axeEx && <span>{axeEx.titre}</span>}
              <span>· {ex.source}</span>
            </p>
            <h2 className="mt-3 text-2xl font-bold">{ex.titre}</h2>
            <p className="mt-2 max-w-3xl text-lg leading-relaxed text-ink">{ex.resume}</p>
            <p className="mt-3 font-medium text-navy">{ex.lien}</p>
          </article>
        </Section>
      )}

      <Section className="!py-6">
        <p className="mb-3 font-mono text-xs font-bold text-brand">AXES SUIVIS</p>
        <ul className="grid gap-4 md:grid-cols-2">
          {v.axes.map((a) => (
            <li key={a.id} className="card p-5">
              <p className="flex items-center gap-2 font-display text-lg font-bold text-navy">
                <Icon name={a.icon} className="text-brand" /> {a.titre}
              </p>
              <p className="mt-2 text-ink">{a.resume}</p>
              <ul className="mt-3 space-y-1 text-sm font-medium text-ink-2">
                {a.points.map((p) => (
                  <li key={p}>— {p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="!pt-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-3 font-mono text-xs font-bold text-brand">MÉTHODE</p>
            <ul className="divide-y divide-line rounded-xl border border-line bg-white">
              {v.methode.map((m) => (
                <li key={m.outil} className="flex items-center gap-3 px-4 py-3">
                  <Icon name={m.icon} className="shrink-0 text-brand" />
                  <span className="font-semibold text-ink">{m.outil}</span>
                  <span className="ml-auto text-right text-sm text-ink-2">{m.usage}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs font-bold text-brand">SOURCES</p>
            <ul className="flex flex-wrap gap-2">
              {v.sources.map((s) => (
                <li key={s} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-navy">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed text-ink">{v.conclusion}</p>
          </div>
        </div>
      </Section>
    </>
  )
}
