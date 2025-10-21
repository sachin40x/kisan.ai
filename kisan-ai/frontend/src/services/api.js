import axios from 'axios'
import { getIdToken } from './firebase'

const baseURL = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

const client = axios.create({ baseURL })

client.interceptors.request.use(async (config) => {
  const token = await getIdToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

async function handle(res) {
  return res.data
}

export const api = {
  async get(url) { return handle(await client.get(url)) },
  async post(url, data) { return handle(await client.post(url, data)) },
  async put(url, data) { return handle(await client.put(url, data)) },
  async del(url) { return handle(await client.delete(url)) },
}
