import axios from 'axios'

const adminApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Automatically inject your admin bearer token into every request
adminApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token') // or your auth cookie/state
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Global response error handler (e.g., handling 401/403 unauthorized kicks)
adminApi.interceptors.response.use(
  (response) => response.data, // Strip the nested Axios .data wrapper globally
  (error) => {
    if (error.response && [401, 403].includes(error.response.status)) {
      console.warn('Admin token invalid or expired. Redirecting...')
      // Optional: window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

export default adminApi