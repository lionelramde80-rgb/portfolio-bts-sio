import { useEffect, useState } from 'react'
import { firebaseActive, readContent } from '../firebase'

/** Contenu Firestore content/{key} s'il existe, sinon les données locales (src/data/). */
export function useContent(key, fallback) {
  const [data, setData] = useState(fallback)
  useEffect(() => {
    if (!firebaseActive) return
    let alive = true
    readContent(key)
      .then((remote) => alive && remote && setData(remote))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [key])
  return data
}
