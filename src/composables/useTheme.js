import { storeToRefs } from 'pinia'
import { useThemeStore } from '../stores/theme'

export function useTheme() {
  const themeStore = useThemeStore()

  return {
    ...storeToRefs(themeStore),
    applyTheme: themeStore.applyTheme,
    toggleTheme: themeStore.toggleTheme,
  }
}
