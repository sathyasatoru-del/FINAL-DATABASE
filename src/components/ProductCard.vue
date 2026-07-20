<script setup>
import { computed } from 'vue'
import { formatPrice } from '../utils/formatPrice'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const stock = computed(() => props.product.inventory?.stock ?? 0)

function imageUrl(item) {
  if (!item?.image) return 'https://placehold.co/400x400?text=No+Image'
  const apiBase = import.meta.env.VITE_API_BASE_URL || ''
  const origin = apiBase.replace(/\/api\/?$/, '')
  return `${origin}/storage/${item.image}`
}
</script>

<template>
  <RouterLink
    :to="`/products/${product.id}`"
    class="group block overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
  >
    <div class="aspect-square overflow-hidden bg-slate-50 dark:bg-slate-950">
      <img
        :src="imageUrl(product)"
        :alt="product.name"
        class="h-full w-full object-contain p-6 transition group-hover:scale-105"
      />
    </div>

    <div class="space-y-2 p-4">
      <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#123e72] dark:text-[#7dd3fc]">
        {{ product.category?.name }}
      </p>

      <h3 class="font-bold tracking-normal text-slate-900 dark:text-white">
        {{ product.name }}
      </h3>

      <div class="flex items-center justify-between pt-1">
        <p class="text-lg font-bold">{{ formatPrice(product.price) }}</p>
        <span
          v-if="stock === 0"
          class="text-xs font-semibold text-red-500"
        >
          Out of stock
        </span>
        <span v-else class="text-xs font-semibold text-slate-400">
          {{ stock }} in stock
        </span>
      </div>
    </div>
  </RouterLink>
</template>