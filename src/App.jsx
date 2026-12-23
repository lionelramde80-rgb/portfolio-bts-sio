import { Suspense, lazy, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageNav from './components/PageNav'
import DocViewer from './components/DocViewer'
import QuickSearch from './components/QuickSearch'
import BackToTop from './components/BackToTop'
import PresentBar from './components/net/PresentBar'
import Accueil from './pages/Accueil'
import { pages } from './lib/site'

// Sections chargées à la demande (préchargées au survol du menu)
const lazyPages = Object.fromEntries(pages.slice(1).map((p) => [p.to, lazy(p.load)]))
const Mission = lazy(() => import('./pages/Mission'))
const NotFound = lazy(() => import('./pages/NotFound'))
const titles = Object.fromEntries(pages.map((p) => [p.to, p.label]))

function Loader() {
  return <div className="min-h-[70vh]" role="status" aria-label="Chargement" />
}

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [search, setSearch] = useState(false)
  const [present, setPresent] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!location.pathname.startsWith('/missions/')) {
      document.title = `${titles[location.pathname] ?? 'Page introuvable'} · Lionel RAMDE – BTS SIO SISR`
    }
  }, [location.pathname])

  // Ctrl/⌘ + K ou « / » : recherche rapide
  useEffect(() => {
    const onKey = (e) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setSearch(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // ← → : section précédente / suivante (hors mode présentation)
  useEffect(() => {
    if (present) return
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
      if (document.querySelector('[role="dialog"]')) return
      const i = pages.findIndex((p) => p.to === location.pathname)
      if (i < 0) return
      if (e.key === 'ArrowRight' && pages[i + 1]) navigate(pages[i + 1].to)
      if (e.key === 'ArrowLeft' && pages[i - 1]) navigate(pages[i - 1].to)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [present, location.pathname, navigate])

  return (
    <div className="flex min-h-screen flex-col pb-[calc(56px+env(safe-area-inset-bottom))] lg:pb-0">
      <a href="#contenu" className="fixed left-3 top-3 z-[80] -translate-y-24 rounded-md bg-amber px-4 py-2 font-bold text-navy focus:translate-y-0">
        Aller au contenu
      </a>
      <Navbar onSearch={() => setSearch(true)} onPresent={() => setPresent(true)} />
      <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Accueil />} />
            {Object.entries(lazyPages).map(([path, C]) => (
              <Route key={path} path={path} element={<C />} />
            ))}
            <Route path="/missions/:id" element={<Mission />} />
            {/* Anciennes adresses */}
            <Route path="/projets" element={<Navigate to="/developpement" replace />} />
            <Route path="/apres-bts" element={<Navigate to="/developpement" replace />} />
            <Route path="/entreprise" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        {!present && <PageNav />}
      </main>
      {!present && <Footer />}
      {!present && <BackToTop />}
      {present && <PresentBar onExit={() => setPresent(false)} />}
      <DocViewer />
      <QuickSearch open={search} onClose={() => setSearch(false)} />
    </div>
  )
}
