import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
  }),
  getters: {
    totalItems: (state) => state.items.reduce((total, item) => total + item.quantity, 0),
    subtotal: (state) => state.items.reduce((total, item) => total + item.price * item.quantity, 0),
    shippingFee() {
      return this.subtotal > 0 && this.subtotal < 800 ? 5.99 : 0
    },
    tax() {
      return this.subtotal * 0.07
    },
    total() {
      return this.subtotal + this.shippingFee + this.tax
    },
  },
  actions: {
    addItem(product, quantity = 1) {
      const existingItem = this.items.find((item) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += quantity
        return
      }

      this.items.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        quantity,
      })
    },
    updateQuantity(productId, quantity) {
      const item = this.items.find((cartItem) => cartItem.id === productId)

      if (!item) {
        return
      }

      item.quantity = Math.max(1, Number(quantity) || 1)
    },
    removeItem(productId) {
      this.items = this.items.filter((item) => item.id !== productId)
    },
    clearCart() {
      this.items = []
    },
  },
})