import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'

/** Bouton « retour en haut », discret. */
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="no-print fixed bottom-[76px] right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-dark text-lg text-white lg:bottom-5 lg:right-5"
      aria-label="Retour en haut"
    >
      <FiArrowUp />
    </button>
  )
}
