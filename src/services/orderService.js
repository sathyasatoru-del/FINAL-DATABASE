import api from "./api";

// Matches routes/api.php + OrderController:
//   GET /orders            (auth:sanctum, role:user,admin) — own orders, or
//                            all orders + user relation if role === admin
//   GET /orders/{id}       (auth:sanctum, role:user,admin) — owner or admin only
//   PUT /orders/{id}/status (auth:sanctum, role:admin)

export const orderService = {
  getOrders(params = {}) {
    return api.get("/orders", { params });
  },

  getOrder(id) {
    return api.get(`/orders/${id}`);
  },

  // payload: { payment, delivery, items: [{ product_id, quantity }] }
  createOrder(payload) {
    return api.post("/orders", payload);
  },

  updateStatus(id, status) {
    return api.put(`/orders/${id}/status`, { status });
  },
  
};

export default orderService;
