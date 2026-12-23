import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import { getDeck } from '../../lib/site'

/** Mode présentation : plein écran, ← → pour avancer dans tout le portfolio, Échap pour quitter. */
export default function PresentBar({ onExit }) {
  const [deck, setDeck] = useState([])
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const i = deck.findIndex((d) => d.to === pathname)

  useEffect(() => {
    getDeck().then(setDeck)
    document.body.dataset.present = '1'
    document.documentElement.requestFullscreen?.().catch(() => {})
    return () => {
      delete document.body.dataset.present
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  useEffect(() => {
    const go = (d) => deck[i + d] && navigate(deck[i + d].to)
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
      if (document.querySelector('[role="dialog"]')) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        go(-1)
      } else if (e.key === 'Escape') onExit()
    }
    const onFs = () => !document.fullscreenElement && onExit()
    document.addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onFs)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('fullscreenchange', onFs)
    }
  }, [deck, i, navigate, onExit])

  const btn = 'flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-md px-3 font-semibold text-white hover:bg-white/10 disabled:opacity-30'
  return (
    <div className="fixed bottom-4 left-1/2 z-[55] flex -translate-x-1/2 items-center gap-1 rounded-xl border border-white/15 bg-dark px-2 py-1.5 shadow-xl" role="toolbar" aria-label="Mode présentation">
      <button className={btn} onClick={() => i > 0 && navigate(deck[i - 1].to)} disabled={i <= 0} aria-label="Précédent">
        <FiChevronLeft className="text-xl" />
      </button>
      <span className="min-w-[12rem] max-w-[22rem] truncate px-2 text-center text-sm font-medium text-white">
        <span className="mr-2 font-mono text-xs text-[#c9d5e3]">
          {i + 1}/{deck.length}
        </span>
        {deck[i]?.label}
      </span>
      <button className={btn} onClick={() => i < deck.length - 1 && navigate(deck[i + 1].to)} disabled={i < 0 || i >= deck.length - 1} aria-label="Suivant">
        <FiChevronRight className="text-xl" />
      </button>
      <span className="mx-1 h-6 w-px bg-white/15" aria-hidden="true" />
      <button className={btn} onClick={onExit} aria-label="Quitter la présentation">
        <FiX className="text-lg" /> <span className="hidden text-sm sm:inline">Quitter</span>
      </button>
    </div>
  )
}
