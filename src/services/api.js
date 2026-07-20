import axios from 'axios';

// Base axios instance for all NON-admin API calls.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // e.g. http://localhost:8000/api
  headers: {
    Accept: 'application/json',
  },
});

// Attach the user token (if present) to every outgoing request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('user_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global response handling: if the token is invalid/expired, clean up
// and let the app react (e.g. redirect to /login) via the auth store.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('user_token');
      localStorage.removeItem('user_data');
    }
    return Promise.reject(error);
  }
);

export default api;