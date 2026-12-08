import { request } from "./client"

// Offset / limit pagination:
// GET /products?limit=12&skip=24
// The response contains: { products, total, skip, limit }
export function fetchProducts({ limit = 12, skip = 0, signal } = {}) {
  const fields = "title,price,thumbnail,category"
  return request(`/products?limit=${limit}&skip=${skip}&select=${fields}`, { signal })
}