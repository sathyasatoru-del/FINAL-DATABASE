import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'

export function useCart() {
  const cartStore = useCartStore()

  return {
    ...storeToRefs(cartStore),
    addItem: cartStore.addItem,
    updateQuantity: cartStore.updateQuantity,
    removeItem: cartStore.removeItem,
    clearCart: cartStore.clearCart,
  }
}
