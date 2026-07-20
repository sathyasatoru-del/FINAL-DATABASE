<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import Banner from '../components/Banner.vue'
import CategoryCard from '../components/CategoryCard.vue'
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/product'

const productStore = useProductStore()
const { categoryOptions, products, loading } = storeToRefs(productStore)

onMounted(() => {
  productStore.fetchCategories()
  productStore.fetchProducts()
})
</script>

<template>
  <div>
    <Banner />

    <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div class="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">Categories</p>
          <h2 class="mt-2 text-2xl font-bold tracking-normal">Shop by type</h2>
        </div>
        <RouterLink to="/products" class="text-sm font-semibold text-[#123e72] hover:text-[#061a33] dark:text-[#7dd3fc]">
          View all products
        </RouterLink>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <CategoryCard v-for="category in categoryOptions" :key="category.slug" :category="category" />
      </div>
    </section>

    <section class="bg-white py-10 dark:bg-slate-900">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">New Arrivals</p>
            <h2 class="mt-2 text-2xl font-bold tracking-normal">Recommended phones</h2>
          </div>
          <RouterLink to="/products" class="text-sm font-semibold text-[#123e72] hover:text-[#061a33] dark:text-[#7dd3fc]">
            Browse catalog
          </RouterLink>
        </div>

        <p v-if="loading" class="text-slate-500">Loading products...</p>

        <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard v-for="product in products.slice(0, 8)" :key="product.id" :product="product" />
        </div>
      </div>
    </section>
  </div>
</template>