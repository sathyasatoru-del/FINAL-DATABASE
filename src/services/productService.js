import api from './api'

export const productService = {
  getProducts(params = {}) {
    return api.get('/products', { params })
  },
  getProduct(productId) {
    return api.get(`/products/${productId}`)
  },
  getCategories() {
    return api.get('/categories')
  },
}
