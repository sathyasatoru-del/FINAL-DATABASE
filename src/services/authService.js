import api from './api'

export const authService = {
  login(payload) {
    return api.post('/auth/login', payload)
  },
  register(payload) {
    return api.post('/auth/register', payload)
  },
  me() {
    return api.get('/auth/me')
  },
  logout() {
    return api.post('/auth/logout')
  },
}
