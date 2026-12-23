import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight, FiDownload, FiX } from 'react-icons/fi'
import { asset, documents, isPreview } from '../lib/site'

/** Ouvre un document (CV, certificat) depuis n'importe quelle page : ?doc=cv, ?doc=cert-iot… */
export function useDocLink() {
  const [params, setParams] = useSearchParams()
  return useCallback(
    (id) => {
      const next = new URLSearchParams(params)
      next.set('doc', id)
      setParams(next)
    },
    [params, setParams],
  )
}

export default function DocViewer() {
  const [params, setParams] = useSearchParams()
  const index = documents.findIndex((d) => d.id === params.get('doc'))
  const doc = documents[index]

  const go = useCallback(
    (docId) => {
      const next = new URLSearchParams(params)
      if (docId) next.set('doc', docId)
      else next.delete('doc')
      setParams(next, { replace: Boolean(docId) })
    },
    [params, setParams],
  )
  const close = useCallback(() => go(null), [go])
  const step = useCallback((d) => go(documents[(index + d + documents.length) % documents.length].id), [go, index])

  useEffect(() => {
    if (!doc) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [doc, close, step])

  if (!doc) return null
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-dark/95" role="dialog" aria-modal="true" aria-labelledby="doc-title">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="min-w-0 flex-1">
          <p id="doc-title" className="truncate font-display text-lg font-bold text-white">
            {doc.titre}
          </p>
          <p className="truncate text-xs font-medium text-[#c9d5e3]">{doc.sous}</p>
        </div>
        {!isPreview && doc.pdf && (
          <a href={asset(doc.pdf)} download className="hidden items-center gap-2 rounded-md bg-white px-3.5 py-2 font-semibold text-dark sm:flex">
            <FiDownload /> PDF
          </a>
        )}
        <button onClick={close} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white/10 text-2xl text-white hover:bg-white/20" aria-label="Fermer le document">
          <FiX />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center p-3 sm:p-6" onClick={close}>
        <img
          key={doc.id}
          src={asset(doc.image)}
          alt={doc.titre}
          onClick={(e) => e.stopPropagation()}
          className={`max-h-full max-w-full rounded-lg bg-white object-contain ${doc.portrait ? '' : 'w-[min(100%,1100px)]'}`}
        />
        {[-1, 1].map((d) => (
          <button
            key={d}
            onClick={(e) => {
              e.stopPropagation()
              step(d)
            }}
            className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl text-navy ${d < 0 ? 'left-2 sm:left-5' : 'right-2 sm:right-5'}`}
            aria-label={d < 0 ? 'Document précédent' : 'Document suivant'}
          >
            {d < 0 ? <FiChevronLeft /> : <FiChevronRight />}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-white/10 px-4 py-3">
        {doc.certId && <span className="mr-2 font-mono text-xs font-bold text-[#c9d5e3]">Cert ID : {doc.certId}</span>}
        {documents.map((d) => (
          <button
            key={d.id}
            onClick={() => go(d.id)}
            className={`rounded-md px-3 py-1.5 text-sm font-semibold ${d.id === doc.id ? 'bg-white text-navy' : 'bg-white/10 text-white hover:bg-white/20'}`}
            aria-current={d.id === doc.id ? 'true' : undefined}
          >
            {d.court}
          </button>
        ))}
      </div>
    </div>
  )
}
