const BASE_URL = "https://dummyjson.com"

// Throws when the response is not ok, so React Query sees the error.
export async function request(path, { signal } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, { signal })

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }

  return res.json()
}