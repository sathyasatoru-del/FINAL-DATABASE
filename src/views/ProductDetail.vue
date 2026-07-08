<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { useCartStore } from '../stores/cart'
import { useProductStore } from '../stores/product'
import { formatPrice } from '../utils/formatPrice'
import { clamp } from '../utils/helpers'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const productStore = useProductStore()
const quantity = ref(1)

const product = computed(() => productStore.getProductById(route.params.id))
const relatedProducts = computed(() => {
  if (!product.value) {
    return []
  }

  return productStore.products
    .filter((item) => item.category === product.value.category && item.id !== product.value.id)
    .slice(0, 3)
})

function addToCart() {
  if (!product.value) {
    return
  }

  cartStore.addItem(product.value, clamp(Number(quantity.value) || 1, 1, product.value.stock))
  router.push('/cart')
}
</script>

<template>
  <section v-if="product" class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div class="rounded-lg bg-white p-8 dark:bg-slate-900">
        <img :src="product.image" :alt="product.name" class="mx-auto h-96 object-contain" />
      </div>

      <div class="space-y-6">
        <div class="space-y-3">
          <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">
            {{ product.brand }} &middot; {{ product.category }}
          </p>
          <h1 class="text-4xl font-bold tracking-normal">{{ product.name }}</h1>
          <p class="max-w-2xl text-slate-600 dark:text-slate-300">{{ product.description }}</p>
        </div>

        <div class="grid gap-3 sm:grid-cols-3">
          <div class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p class="text-sm text-slate-500">Storage</p>
            <p class="mt-1 font-bold">{{ product.storage }}</p>
          </div>
          <div class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p class="text-sm text-slate-500">Color</p>
            <p class="mt-1 font-bold">{{ product.color }}</p>
          </div>
          <div class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p class="text-sm text-slate-500">Stock</p>
            <p class="mt-1 font-bold">{{ product.stock }} left</p>
          </div>
        </div>

        <div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p class="text-3xl font-bold">{{ formatPrice(product.price) }}</p>
              <p class="text-sm text-slate-500">Rating {{ product.rating.toFixed(1) }} out of 5</p>
            </div>
            <div class="flex items-center gap-3">
              <input
                v-model.number="quantity"
                type="number"
                min="1"
                :max="product.stock"
                class="h-12 w-20 rounded-lg border border-slate-200 bg-white px-3 text-center dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="button"
                class="rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99]"
                @click="addToCart"
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="relatedProducts.length" class="mt-12">
      <h2 class="mb-5 text-2xl font-bold tracking-normal">Related phones</h2>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard v-for="item in relatedProducts" :key="item.id" :product="item" />
      </div>
    </div>
  </section>

  <section v-else class="mx-auto max-w-3xl px-4 py-20 text-center">
    <h1 class="text-3xl font-bold">Product not found</h1>
    <p class="mt-3 text-slate-600 dark:text-slate-300">That phone is not in the current catalog.</p>
    <RouterLink to="/products" class="mt-6 inline-flex rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white">
      Back to products
    </RouterLink>
  </section>
</template>
