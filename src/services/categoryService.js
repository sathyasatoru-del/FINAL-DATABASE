import api from './api';

// Matches routes/api.php:
//   GET    /categories        (public)
//   GET    /categories/{id}   (public)
//   POST   /categories        (auth:sanctum + role:admin)
//   PUT    /categories/{id}   (auth:sanctum + role:admin)
//   DELETE /categories/{id}   (auth:sanctum + role:admin)
export default {
  getAll(params = {}) {
    return api.get('/categories', { params });
  },

  getById(id) {
    return api.get(`/categories/${id}`);
  },

  create(payload) {
    // payload: { name, description, status }
    return api.post('/categories', payload);
  },

  update(id, payload) {
    return api.put(`/categories/${id}`, payload);
  },

  delete(id) {
    return api.delete(`/categories/${id}`);
  },
};