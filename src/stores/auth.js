import { defineStore } from 'pinia';
import authService from '../services/authService';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user_data')) || null,
    token: localStorage.getItem('user_token') || null,
    loading: false,
    error: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    // Role comes back on the user object from /login or /register.
    isAdmin: (state) => state.user?.role === 'admin',
  },

  actions: {
    _persist(token, user) {
      this.token = token;
      this.user = user;
      localStorage.setItem('user_token', token);
      localStorage.setItem('user_data', JSON.stringify(user));
    },

    async register(payload) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await authService.register(payload);
        this._persist(data.token, data.user);
        return data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Registration failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async login(payload) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await authService.login(payload);
        this._persist(data.token, data.user);
        return data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Invalid credentials';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async logout() {
      try {
        await authService.logout();
      } catch (err) {
        // Even if the API call fails, clear local state so the user
        // isn't stuck "logged in" on the frontend.
      } finally {
        this.token = null;
        this.user = null;
        localStorage.removeItem('user_token');
        localStorage.removeItem('user_data');
      }
    },

    // There's no GET /user route on the backend yet, so on page refresh
    // we trust the user object saved in localStorage at login time rather
    // than re-fetching it. If you add a /user route later, this is where
    // you'd call it to re-validate the token and refresh role/user info.
  },
});