<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'
import { formatPrice } from '../utils/formatPrice'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const cartStore = useCartStore()
const discount = computed(() => props.product.oldPrice - props.product.price)
</script>

<template>
  <article class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
    <RouterLink :to="`/products/${product.id}`" class="block bg-slate-100 p-6 dark:bg-slate-800">
      <img :src="product.image" :alt="product.name" class="mx-auto h-44 object-contain" />
    </RouterLink>

    <div class="space-y-4 p-5">
      <div class="space-y-1">
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">
          {{ product.brand }} &middot; {{ product.category }}
        </p>
        <RouterLink :to="`/products/${product.id}`" class="block text-lg font-bold text-slate-950 hover:text-[#123e72] dark:text-white dark:hover:text-[#7dd3fc]">
          {{ product.name }}
        </RouterLink>
        <p class="text-sm text-slate-500 dark:text-slate-400">{{ product.storage }} &middot; {{ product.color }}</p>
      </div>

      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-xl font-bold">{{ formatPrice(product.price) }}</p>
          <p v-if="discount > 0" class="text-sm text-slate-500">
            Save {{ formatPrice(discount) }}
          </p>
        </div>
        <p class="rounded-lg bg-amber-100 px-2.5 py-1 text-sm font-semibold text-amber-800">
          {{ product.rating.toFixed(1) }}
        </p>
      </div>

      <button
        type="button"
        class="w-full rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1d5a99] dark:bg-white dark:text-slate-950 dark:hover:bg-[#7dd3fc]"
        @click="cartStore.addItem(product)"
      >
        Add to cart
      </button>
    </div>
  </article>
</template>
