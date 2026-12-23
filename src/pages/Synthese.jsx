import { Fragment, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiCheck, FiChevronDown, FiDownload, FiFileText, FiPrinter } from 'react-icons/fi'
import { synthese as local } from '../data/synthese'
import { competences } from '../data/competences'
import { useContent } from '../hooks/useContent'
import { asset, isPreview } from '../lib/site'
import { PageHeader, Section } from '../components/ui'

const couleurs = competences.map((c) => c.couleur)

/** Découpe « a, b (c, d), e » en ['a', 'b (c, d)', 'e'] sans couper dans les parenthèses. */
function splitProductions(txt) {
  const out = []
  let depth = 0
  let cur = ''
  for (const ch of txt.replace(/\.\s*$/, '')) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) {
      out.push(cur.trim())
      cur = ''
    } else cur += ch
  }
  if (cur.trim()) out.push(cur.trim())
  return out.map((p) => p.charAt(0).toUpperCase() + p.slice(1))
}

function Field({ label, value, placeholder = 'À compléter' }) {
  return (
    <div className="rounded-lg bg-page px-4 py-3 ring-1 ring-line">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">{label}</p>
      <p className={`mt-0.5 font-semibold ${value ? 'text-ink' : 'text-[#9A5B00]'}`}>{value || placeholder}</p>
    </div>
  )
}

/** Aperçu fidèle du tableau de synthèse officiel (Annexe VI-1), généré depuis le .xlsx. */
export default function Synthese() {
  const s = useContent('synthese', local)
  const navigate = useNavigate()
  const [details, setDetails] = useState(false)
  const { entete, colonnes, sections } = s
  const open = (l) => l.mission && navigate(`/missions/${l.mission}`, { state: { from: '/synthese' } })

  return (
    <>
      <PageHeader kicker="Épreuve E5" title="Tableau de synthèse">
        Aperçu du tableau officiel. Chaque ligne ouvre la page de la réalisation.
      </PageHeader>

      <Section wide className="!pt-8">
        <div className="no-print mb-6 flex flex-wrap items-center gap-3">
          {!isPreview && (
            <>
              <a href={asset('/tableau-synthese-E5.xlsx')} download className="flex items-center gap-2 rounded-md bg-dark px-4 py-2.5 font-semibold text-white">
                <FiDownload /> Télécharger le tableau (.xlsx)
              </a>
              <button onClick={() => window.print()} className="flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 font-semibold text-navy">
                <FiPrinter /> Imprimer / PDF
              </button>
            </>
          )}
          <button onClick={() => setDetails((d) => !d)} aria-expanded={details} className="ml-auto flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 font-semibold text-navy">
            <FiChevronDown className={details ? 'rotate-180' : ''} /> {details ? 'Masquer' : 'Afficher'} le détail des compétences
          </button>
        </div>

        {details && (
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {colonnes.map((c, i) => (
              <div key={c.titre} className="card overflow-hidden">
                <div className="h-1" style={{ background: couleurs[i] }} />
                <div className="p-5">
                  <p className="font-display font-bold leading-snug text-navy">{c.titre}</p>
                  <ul className="mt-3 space-y-1.5">
                    {c.items.map((it) => (
                      <li key={it} className="text-sm leading-snug text-ink">
                        — {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        <article className="overflow-hidden rounded-xl border border-line bg-white">
          <div className="bg-dark px-6 py-6 text-white sm:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#c9d5e3]">{entete.formation}</p>
                <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">{entete.titre}</h2>
              </div>
              <span className="rounded-md bg-white px-4 py-2 font-display text-lg font-bold text-navy">{entete.session}</span>
            </div>
          </div>

          <div className="grid gap-3 border-b border-line p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
            <Field label="Nom et prénom" value={entete.nom} />
            <Field label="N° candidat" value={entete.numeroCandidat} />
            <Field label="Centre de formation" value={entete.centre} />
            <Field label="Option" value={entete.option} />
            <div className="sm:col-span-2 lg:col-span-4">
              <Field label="Adresse URL du portfolio" value={entete.url} placeholder="À compléter une fois le site en ligne" />
            </div>
          </div>

          {/* Tableau (tablette / ordinateur) */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[1100px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[34%]" />
                <col className="w-[9%]" />
                {colonnes.map((c) => (
                  <col key={c.titre} />
                ))}
              </colgroup>
              <thead>
                <tr className="border-b-2 border-navy">
                  <th className="border-r border-line bg-page p-4 align-bottom">
                    <p className="font-display font-bold text-navy">Réalisations professionnelles</p>
                    <p className="text-sm font-normal text-ink-2">(intitulé et liste des documents et productions associés)</p>
                  </th>
                  <th className="border-r border-line bg-page p-3 align-bottom text-sm font-bold text-navy">Période</th>
                  {colonnes.map((c, i) => (
                    <th key={c.titre} className="border-r border-line p-3 align-top last:border-r-0">
                      <span className="mb-2 block h-1 w-8 rounded-full" style={{ background: couleurs[i] }} />
                      <span className="block text-[13px] font-bold leading-snug text-navy">{c.titre}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sections.map((sec) => (
                  <Fragment key={sec.titre}>
                    <tr>
                      <td colSpan={2 + colonnes.length} className="bg-dark px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-white">
                        {sec.titre}
                      </td>
                    </tr>
                    {sec.lignes.length === 0 && (
                      <tr className="border-b border-line">
                        <td colSpan={2 + colonnes.length} className="px-4 py-4 text-center text-sm font-medium text-ink-2">
                          Réalisations à renseigner
                        </td>
                      </tr>
                    )}
                    {sec.lignes.map((l) => (
                      <tr key={l.code + l.periode} onClick={() => open(l)} className={`border-b border-line align-top ${l.mission ? 'cursor-pointer hover:bg-page' : ''}`}>
                        <td className="border-r border-line p-4">
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 rounded-md bg-dark px-2.5 py-1 font-mono text-sm font-bold text-white">{l.code}</span>
                            <div className="min-w-0">
                              <p className="font-medium leading-relaxed text-ink">{l.intitule}</p>
                              {l.productions && (
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {splitProductions(l.productions).map((p) => (
                                    <span key={p} className="inline-flex items-center gap-1 rounded bg-page px-2 py-1 text-xs font-medium text-navy ring-1 ring-line">
                                      <FiFileText className="shrink-0 text-brand" /> {p}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="border-r border-line p-3 text-sm font-medium text-ink">{l.periode}</td>
                        {l.coches.map((on, i) => (
                          <td key={i} className="border-r border-line p-3 align-middle last:border-r-0">
                            {on && (
                              <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: couleurs[i] }} aria-label="Compétence mise en œuvre">
                                <FiCheck strokeWidth={3} />
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile : une fiche par réalisation */}
          <div className="space-y-6 p-4 md:hidden">
            {sections.map((sec) => (
              <div key={sec.titre}>
                <p className="mb-3 rounded-md bg-dark px-3 py-2 text-sm font-bold uppercase tracking-wider text-white">{sec.titre}</p>
                {sec.lignes.length === 0 && <p className="text-center text-sm text-ink-2">Réalisations à renseigner</p>}
                <div className="space-y-3">
                  {sec.lignes.map((l) => (
                    <button key={l.code + l.periode} onClick={() => open(l)} className="block w-full rounded-lg border border-line bg-white p-4 text-left">
                      <span className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-dark px-2.5 py-1 font-mono text-sm font-bold text-white">{l.code}</span>
                        <span className="text-sm font-medium text-ink">{l.periode}</span>
                      </span>
                      <span className="mt-2.5 block font-medium leading-relaxed text-ink">{l.intitule}</span>
                      <span className="mt-3 flex flex-wrap gap-1.5">
                        {l.coches.map((on, i) =>
                          on ? (
                            <span key={i} className="rounded-full px-2.5 py-1 text-xs font-bold text-white" style={{ background: couleurs[i] }}>
                              {competences[i].court}
                            </span>
                          ) : null,
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>
      </Section>
    </>
  )
}
