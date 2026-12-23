import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiCornerDownLeft, FiSearch } from 'react-icons/fi'
import { missions } from '../data/missions'
import { documents, pages } from '../lib/site'
import { Icon } from '../lib/icons'

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Tout ce qu'on peut chercher : sections, réalisations, documents
const index = [
  ...pages.map((p) => ({ type: 'Page', id: p.to, titre: p.label, sous: p.desc, icon: p.icon, cible: { to: p.to } })),
  ...missions.map((m) => ({
    type: 'Réalisation',
    id: m.id,
    titre: `${m.code} · ${m.titre}`,
    sous: m.technos.join(' · '),
    icon: m.icon,
    mots: [m.resume, m.enClair || '', ...m.technos].join(' '),
    cible: { to: `/missions/${m.id}` },
  })),
  ...documents.map((d) => ({
    type: d.id === 'cv' ? 'CV' : 'Certificat',
    id: d.id,
    titre: d.titre,
    sous: d.sous,
    icon: d.id === 'cv' ? 'book' : 'certificate',
    mots: `${d.court} ${d.certId || ''} certificat cisco certification cv curriculum`,
    cible: { doc: d.id },
  })),
]

export default function QuickSearch({ open, onClose }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const navigate = useNavigate()
  const input = useRef(null)

  const results = useMemo(() => {
    const t = norm(q.trim())
    if (!t) return index.filter((i) => i.type !== 'Réalisation').concat(index.filter((i) => i.type === 'Réalisation').slice(0, 4))
    return index.filter((i) => norm([i.titre, i.sous, i.mots || '', i.type].join(' ')).includes(t)).slice(0, 12)
  }, [q])

  useEffect(() => {
    if (!open) return
    setQ('')
    setSel(0)
    setTimeout(() => input.current?.focus(), 30)
  }, [open])

  if (!open) return null

  const choose = (item) => {
    if (!item) return
    onClose()
    if (item.cible.doc) navigate({ search: `?doc=${item.cible.doc}` })
    else navigate(item.cible.to)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((s) => Math.min(s + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel((s) => Math.max(s - 1, 0))
    } else if (e.key === 'Enter') choose(results[sel])
    else if (e.key === 'Escape') onClose()
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-dark/70 px-4 pt-[12vh]" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Recherche rapide" onClick={(e) => e.stopPropagation()} className="w-full max-w-xl overflow-hidden rounded-xl border border-line bg-white shadow-xl">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <FiSearch className="shrink-0 text-xl text-brand" aria-hidden="true" />
          <input
            ref={input}
            id="quick-search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setSel(0)
            }}
            onKeyDown={onKey}
            placeholder="Section, réalisation, techno, certificat…"
            className="w-full bg-transparent py-4 text-lg text-ink outline-none placeholder:text-ink-2"
            aria-label="Rechercher dans le portfolio"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-xs text-navy sm:block">Échap</kbd>
        </div>
        <ul role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="p-6 text-center font-medium text-navy">Aucun résultat</li>}
          {results.map((r, i) => (
            <li key={r.type + r.id} role="option" aria-selected={i === sel}>
              <button onMouseEnter={() => setSel(i)} onClick={() => choose(r)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left ${i === sel ? 'bg-page' : ''}`}>
                <Icon name={r.icon} className="shrink-0 text-lg text-brand" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-ink">{r.titre}</span>
                  <span className="block truncate text-sm text-ink-2">{r.sous}</span>
                </span>
                <span className="shrink-0 rounded bg-page px-2 py-0.5 text-[11px] font-semibold text-navy ring-1 ring-line">{r.type}</span>
                {i === sel && <FiCornerDownLeft className="shrink-0 text-brand" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
