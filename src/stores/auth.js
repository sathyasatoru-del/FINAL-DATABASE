import { defineStore } from 'pinia'

const savedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('phone-shop-user'))
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: savedUser(),
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    initials: (state) => {
      if (!state.user?.name) {
        return 'PS'
      }

      return state.user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    },
  },
  actions: {
    login(credentials) {
      this.user = {
        name: credentials.name || 'Phone Shopper',
        email: credentials.email,
      }
      localStorage.setItem('phone-shop-user', JSON.stringify(this.user))
    },
    register(payload) {
      this.user = {
        name: payload.name,
        email: payload.email,
      }
      localStorage.setItem('phone-shop-user', JSON.stringify(this.user))
    },
    logout() {
      this.user = null
      localStorage.removeItem('phone-shop-user')
    },
  },
})
