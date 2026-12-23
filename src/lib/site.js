// Plan du site : les 5 sections imposées, dans l'ordre, et les documents consultables.
import { certifications } from '../data/projets'
import { profil } from '../data/profil'

export const pages = [
  { to: '/', label: 'Accueil', court: 'Accueil', icon: 'building', desc: 'Présentation, CV, entreprises', load: () => import('../pages/Accueil') },
  { to: '/missions', label: 'Réalisations', court: 'Réalisations', icon: 'server', desc: 'Une page par réalisation', load: () => import('../pages/Missions') },
  { to: '/synthese', label: 'Tableau de synthèse', court: 'Synthèse', icon: 'book', desc: 'Tableau E5 officiel', load: () => import('../pages/Synthese') },
  { to: '/developpement', label: 'Développement professionnel', court: 'Dév. pro', icon: 'certificate', desc: 'Lab, certifications, projet pro', load: () => import('../pages/DevPro') },
  { to: '/veille', label: 'Veille technologique', court: 'Veille', icon: 'rss', desc: 'Sources et exemple daté', load: () => import('../pages/Veille') },
]

export const prefetch = (to) => pages.find((p) => p.to === to)?.load()

/** Section de la trame correspondant à un chemin (/missions/rp3 → /missions). */
export const sectionOf = (path) => pages.find((p) => p.to === path || (p.to !== '/' && path.startsWith(p.to + '/')))?.to

// Documents ouverts dans la visionneuse (?doc=…)
export const documents = [
  { id: 'cv', titre: 'CV', court: 'CV', sous: `${profil.prenom} ${profil.nom} · ${profil.formation}`, image: profil.cvImage, pdf: profil.cvUrl, portrait: true },
  ...certifications.map((c) => ({
    id: `cert-${c.id}`,
    titre: c.titre,
    court: c.court,
    sous: `${c.organisme} · ${c.date}`,
    certId: c.certId,
    image: c.image,
    pdf: c.pdf,
  })),
]

// Ordre de présentation : les 5 sections, avec toutes les réalisations après « Réalisations »
export async function getDeck() {
  const { missions, themes } = await import('../data/missions')
  const ordered = themes.flatMap((t) => missions.filter((m) => m.theme === t.id))
  return pages.flatMap((p) =>
    p.to === '/missions'
      ? [{ to: p.to, label: p.label }, ...ordered.map((m) => ({ to: `/missions/${m.id}`, label: `${m.code} · ${m.titre}` }))]
      : [{ to: p.to, label: p.label }],
  )
}

export const asset = (p) => (p ? import.meta.env.BASE_URL + p.replace(/^\//, '') : p)
export const isPreview = import.meta.env.MODE === 'artifact'
