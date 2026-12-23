// Les 6 compétences du Bloc 1 (référentiel BTS SIO), dans l'ordre des colonnes du tableau de synthèse
export const competences = [
  { id: 'patrimoine', court: 'Patrimoine', titre: 'Gérer le patrimoine informatique', couleur: '#1E5EFF' },
  { id: 'incidents', court: 'Incidents', titre: 'Répondre aux incidents et aux demandes d’assistance et d’évolution', couleur: '#E5484D' },
  { id: 'presence', court: 'Présence en ligne', titre: 'Développer la présence en ligne de l’organisation', couleur: '#8E4EC6' },
  { id: 'projet', court: 'Mode projet', titre: 'Travailler en mode projet', couleur: '#F5A524' },
  { id: 'service', court: 'Mise à dispo.', titre: 'Mettre à disposition des utilisateurs un service informatique', couleur: '#12A594' },
  { id: 'devpro', court: 'Dév. pro', titre: 'Organiser son développement professionnel', couleur: '#0B2545' },
]

export const competenceById = Object.fromEntries(competences.map((c) => [c.id, c]))

export const contextes = [
  { id: 'formation', label: 'Formation' },
  { id: 'alternance', label: 'Alternance SNCF' },
  { id: 'stage', label: 'Stage' },
]
