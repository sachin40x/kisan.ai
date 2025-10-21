import { initFcmAndGetToken } from './services/firebase'
import { api } from './services/api'

export async function registerFcm() {
  try {
    const vapid = import.meta.env.VITE_FIREBASE_VAPID_KEY
    const token = await initFcmAndGetToken(vapid)
    if (token) {
      await api.post('/alerts/register-token', { token })
    }
  } catch (e) {
    // ignore
  }
}
