// Petit helper pour appeler l'API Laravel.
// En dev, Vite proxifie /api vers http://localhost:8000 (voir vite.config.js).
const BASE = import.meta.env.VITE_API_URL || ''

export async function postJSON(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    let detail = null
    try {
      detail = await res.json()
    } catch (_) {}
    const err = new Error('Request failed')
    err.status = res.status
    err.detail = detail
    throw err
  }
  return res.json()
}
