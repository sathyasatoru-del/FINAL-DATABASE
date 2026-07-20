import adminApi from './adminApi'

export const orderAdminService = {
  /**
   * Fetches high-level metrics and recent table logs for the main dashboard screen
   * Expected response shape: { metrics: {...}, recentOrders: [...] }
   */
  getDashboardSummary() {
    return adminApi.get('/admin/dashboard-summary')
  },

  // Other methods waiting to be used later
  getAllOrders(params = {}) {
    return adminApi.get('/admin/orders', { params })
  },

  getOrderById(id) {
    return adminApi.get(`/admin/orders/${id}`)
  }
}