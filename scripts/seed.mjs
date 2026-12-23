// Envoie le contenu de src/data/ vers Firestore (collection `content`).
// Prérequis : une clé de compte de service (Console Firebase > Paramètres > Comptes de service)
// GOOGLE_APPLICATION_CREDENTIALS=./service-account.json npm run seed
import { initializeApp, applicationDefault } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { profil } from '../src/data/profil.js'
import { missions } from '../src/data/missions.js'
import { veille } from '../src/data/veille.js'
import { projets } from '../src/data/projets.js'
import { apresBts } from '../src/data/apresBts.js'
import { synthese } from '../src/data/synthese.js'

initializeApp({ credential: applicationDefault() })
const db = getFirestore()
for (const [key, data] of Object.entries({ profil, missions, veille, projets, apresBts, synthese })) {
  await db.doc(`content/${key}`).set({ data, updatedAt: new Date() })
  console.log(`✔ content/${key}`)
}
