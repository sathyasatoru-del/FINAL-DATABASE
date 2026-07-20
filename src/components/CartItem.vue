<script setup>
import { useCartStore } from '../stores/cart'
import { formatPrice } from '../utils/formatPrice'

defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const cartStore = useCartStore()

// Same convention used across ProductCard/ProductDetail/admin product pages —
// cart items store the raw storage path (e.g. "products/abc.png"), which
// needs the API's origin + /storage/ prefix to resolve to an actual URL.
function imageUrl(item) {
  if (!item?.image) return 'https://placehold.co/100x100?text=No+Image'
  const apiBase = import.meta.env.VITE_API_BASE_URL || ''
  const origin = apiBase.replace(/\/api\/?$/, '')
  return `${origin}/storage/${item.image}`
}
</script>

<template>
  <article class="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[96px_1fr_auto] sm:items-center">
    <img :src="imageUrl(item)" :alt="item.name" class="h-24 w-24 rounded-lg bg-slate-100 object-contain p-3 dark:bg-slate-800" />

    <div class="space-y-1">
      <h3 class="text-lg font-bold">{{ item.name }}</h3>
      <p class="text-sm text-slate-500 dark:text-slate-400">{{ formatPrice(item.price) }} each</p>
    </div>

    <div class="flex items-center justify-between gap-3 sm:justify-end">
      <input
        :value="item.quantity"
        type="number"
        min="1"
        class="h-11 w-20 rounded-lg border border-slate-200 bg-white px-3 text-center text-sm dark:border-slate-700 dark:bg-slate-950"
        @change="cartStore.updateQuantity(item.id, $event.target.value)"
      />
      <button
        type="button"
        class="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950"
        @click="cartStore.removeItem(item.id)"
      >
        Remove
      </button>
    </div>
  </article>
</template>