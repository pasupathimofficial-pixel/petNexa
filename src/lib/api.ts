// All data now lives in MongoDB, reached through the Node API in /server.
// Local dev default is http://localhost:4000/api. For the live site set VITE_API_URL (see .env.production).
const BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:4000/api'
const TOKEN_KEY = 'petnexa:token'

export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY) } catch { return null }
}

export const setToken = (token: string | null) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch { /* storage blocked: user will need to log in again next visit */ }
}

export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const token = getToken()
  let res: Response
  try {
    res = await fetch(BASE + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new Error('Cannot reach the server. Check your internet and try again.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error((data as { error?: string }).error ?? 'Something went wrong. Please try again.')
  return data as T
}

export const errorText = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Please try again.')
