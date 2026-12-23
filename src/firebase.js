const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Sans configuration (.env absent), le site utilise les données locales de src/data/.
export const firebaseActive = Boolean(config.apiKey && config.projectId)

let dbPromise
/** Charge Firebase à la demande (le SDK n'est téléchargé que si le projet est configuré). */
export function getDb() {
  if (!firebaseActive) return Promise.resolve(null)
  dbPromise ??= Promise.all([import('firebase/app'), import('firebase/firestore')]).then(
    ([{ initializeApp }, { getFirestore }]) => getFirestore(initializeApp(config)),
  )
  return dbPromise
}

/** Lit le document content/{key} et renvoie son champ `data` (ou null). */
export async function readContent(key) {
  const db = await getDb()
  if (!db) return null
  const { doc, getDoc } = await import('firebase/firestore')
  const snap = await getDoc(doc(db, 'content', key))
  return snap.exists() ? (snap.data().data ?? null) : null
}
