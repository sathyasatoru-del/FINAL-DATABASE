import api from './api';
import { AUTH_ENDPOINTS } from '../constants/apiEndpoints';

export default {
  register(payload) {
    // payload: { name, email, password, password_confirmation }
    return api.post(AUTH_ENDPOINTS.REGISTER, payload);
  },

  login(payload) {
    // payload: { email, password }
    // Same endpoint for both regular users and admins — the response's
    // user.role field ('user' | 'admin') determines access on the frontend.
    return api.post(AUTH_ENDPOINTS.LOGIN, payload);
  },

  logout() {
    return api.post(AUTH_ENDPOINTS.LOGOUT);
  },
};