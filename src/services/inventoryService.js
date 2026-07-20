import api from './api'

// Matches routes/api.php + InventoryController (all auth:sanctum + role:admin):
//   GET  /inventories             (supports ?low_stock=1 and ?per_page=)
//   GET  /inventories/{id}
//   PUT  /inventories/{id}        (stock, incoming, min_threshold, status)
//   POST /inventories/{id}/restock (moves `incoming` into `stock`, zeroes incoming)

export const inventoryService = {
  getInventories(params = {}) {
    return api.get('/inventories', { params })
  },

  getInventory(id) {
    return api.get(`/inventories/${id}`)
  },

  updateInventory(id, payload) {
    return api.put(`/inventories/${id}`, payload)
  },

  restock(id) {
    return api.post(`/inventories/${id}/restock`)
  },
}

export default inventoryService