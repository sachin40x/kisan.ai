import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth'
import { getMessaging, getToken, onMessage } from 'firebase/messaging'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
let messaging
try {
  messaging = getMessaging(app)
} catch {}

export async function signInWithEmailPassword(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return cred.user
}

export async function signOutUser() { await signOut(auth) }

export async function onAuthStateChangedOnce() {
  return new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, (user) => { resolve(user); unsub() })
  })
}

export async function getIdToken() {
  const user = auth.currentUser
  if (!user) return null
  return await user.getIdToken()
}

export async function initFcmAndGetToken(vapidKey) {
  if (!messaging) return null
  try {
    const token = await getToken(messaging, { vapidKey })
    return token
  } catch (e) {
    return null
  }
}

export function onFcmMessage(cb) {
  if (!messaging) return () => {}
  return onMessage(messaging, cb)
}
