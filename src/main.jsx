import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import './index.css'
import App from './App.jsx'

// Aperçu statique (npm run build:preview) : routage par # pour fonctionner sans serveur
const Router = import.meta.env.MODE === 'artifact' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      {/* Sobriété : pas de mouvements décoratifs, seulement des fondus discrets */}
      <MotionConfig reducedMotion="always">
        <App />
      </MotionConfig>
    </Router>
  </StrictMode>,
)
