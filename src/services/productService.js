import api from './api'

// Matches routes/api.php + ProductController:
//   GET    /products        (public, supports category_id/status/per_page query params)
//   GET    /products/{id}   (public)
//   POST   /products        (auth:sanctum + role:admin) — multipart, creates product + inventory together
//   PUT    /products/{id}   (auth:sanctum + role:admin) — multipart via method-spoofing (see note below)
//   DELETE /products/{id}   (auth:sanctum + role:admin)

export const productService = {
  getProducts(params = {}) {
    return api.get('/products', { params })
  },

  getProduct(productId) {
    return api.get(`/products/${productId}`)
  },

  getCategories(params = {}) {
  return api.get('/categories', { params })
},

  // payload fields per ProductController@store validation:
  // category_id, name, price, status ('active'|'inactive'), image (File|null),
  // sku, stock, incoming (optional), min_threshold (optional)
  createProduct(payload) {
    const formData = new FormData()

    Object.entries(payload).forEach(([key, value]) => {
      if (value === null || value === undefined || value === '') return
      formData.append(key, value)
    })

    return api.post('/products', formData)
  },

  // Laravel doesn't parse multipart bodies on a real PUT request, so when
  // an image file is included we POST with `_method: 'PUT'` (Laravel's
  // method-spoofing) instead. Plain JSON-only edits use a normal PUT.
  updateProduct(productId, payload) {
    const hasFile = payload.image instanceof File

    if (!hasFile) {
      // Strip `image` entirely rather than sending `image: null` — the
      // backend's validate() would include that null in $validated and
      // overwrite the existing image column even though no file was sent.
      const { image, ...rest } = payload
      return api.put(`/products/${productId}`, rest)
    }

    const formData = new FormData()
    Object.entries(payload).forEach(([key, value]) => {
      if (value === null || value === undefined || value === '') return
      formData.append(key, value)
    })
    formData.append('_method', 'PUT')

    return api.post(`/products/${productId}`, formData)
  },

  deleteProduct(productId) {
    return api.delete(`/products/${productId}`)
  },
}

export default productService