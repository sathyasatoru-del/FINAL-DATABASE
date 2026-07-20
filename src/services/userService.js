import api from './api'

// Matches routes/api.php + UserController (auth:sanctum + role:admin):
//   GET /users        (supports ?role=, ?search=, ?per_page=)
//   GET /users/{id}

export const userService = {
  getUsers(params = {}) {
    return api.get('/users', { params })
  },

  getUser(id) {
    return api.get(`/users/${id}`)
  },
}

export default userService