import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLinkedin } from 'react-icons/fa'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { profil } from '../data/profil'
import { pages } from '../lib/site'

export default function Footer() {
  const { liens } = profil
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(liens.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* copie refusée : l'adresse reste sélectionnable */
    }
  }

  return (
    <footer className="border-t border-white/10 bg-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold">
            {profil.prenom} {profil.nom}
          </p>
          <p className="mt-1 text-sm text-[#c9d5e3]">
            {profil.formation} · session {profil.session}
          </p>
        </div>
        <nav aria-label="Pied de page">
          <ul className="space-y-1.5 text-sm">
            {pages.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="text-[#e5e7eb] hover:text-white hover:underline">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="select-all font-medium">{liens.email}</span>
            <button onClick={copy} className="flex items-center gap-1 rounded px-2 py-1 text-[#c9d5e3] hover:bg-white/10 hover:text-white" aria-label="Copier l’adresse e-mail">
              {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copié' : 'Copier'}
            </button>
          </div>
          <a href={liens.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium hover:underline">
            <FaLinkedin className="text-xl text-[#0A66C2]" aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
