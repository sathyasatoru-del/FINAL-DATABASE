import { defineStore } from 'pinia'

const preferredTheme = () => {
  const savedTheme = localStorage.getItem('phone-shop-theme')

  if (savedTheme) {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: preferredTheme(),
  }),
  getters: {
    isDark: (state) => state.theme === 'dark',
  },
  actions: {
    applyTheme() {
      document.documentElement.classList.toggle('dark', this.isDark)
      localStorage.setItem('phone-shop-theme', this.theme)
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark'
      this.applyTheme()
    },
  },
})
