import { storeToRefs } from 'pinia'
import { useAuthStore } from '../stores/auth'

export function useAuth() {
  const authStore = useAuthStore()

  return {
    ...storeToRefs(authStore),
    login: authStore.login,
    register: authStore.register,
    logout: authStore.logout,
  }
}
