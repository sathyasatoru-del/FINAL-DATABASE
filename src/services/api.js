import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const user = localStorage.getItem('phone-shop-user')

  if (user) {
    config.headers.Authorization = `Bearer ${btoa(user)}`
  }

  return config
})

export default api
