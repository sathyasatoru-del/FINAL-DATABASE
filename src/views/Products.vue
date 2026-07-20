<script setup>
import { onMounted, watch } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/product'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchCategories()
  productStore.fetchProducts()
})

// Re-fetch from the server whenever the page changes. Search/category/sort
// filter client-side over whatever page is currently loaded (see the
// filteredProducts getter in stores/product.js).
watch(
  () => productStore.currentPage,
  () => productStore.fetchProducts(),
)

function goToPage(page) {
  productStore.currentPage = page
}
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8 space-y-2">
      <h1 class="text-4xl font-bold tracking-normal">Shop phones</h1>
      <p class="text-slate-500 dark:text-slate-400">Browse the full catalog</p>
    </div>

    <!-- Filters -->
    <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <input
        :value="productStore.searchQuery"
        @input="productStore.setSearchQuery($event.target.value)"
        type="text"
        placeholder="Search products..."
        class="h-11 w-full max-w-sm rounded-lg border border-slate-200 px-4 dark:border-slate-700 dark:bg-slate-900"
      />

      <div class="flex flex-wrap gap-3">
        <select
          :value="productStore.selectedCategory"
          @change="productStore.setCategory($event.target.value)"
          class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="all">All categories</option>
          <option v-for="cat in productStore.categoryOptions" :key="cat.slug" :value="cat.name">
            {{ cat.name }} ({{ cat.count }})
          </option>
        </select>

        <select
          :value="productStore.sortBy"
          @change="productStore.setSort($event.target.value)"
          class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="name">Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
    </div>

    <p v-if="productStore.error" class="mb-6 rounded-lg bg-red-50 px-4 py-3 font-semibold text-red-600">
      {{ productStore.error }}
    </p>

    <p v-if="productStore.loading" class="text-slate-500">Loading products...</p>

    <template v-else>
      <div v-if="productStore.filteredProducts.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ProductCard v-for="item in productStore.filteredProducts" :key="item.id" :product="item" />
      </div>

      <p v-else class="text-slate-500">No products match your filters.</p>
    </template>

    <!-- Pagination -->
    <div v-if="productStore.lastPage > 1" class="mt-10 flex items-center justify-center gap-3">
      <button
        v-for="page in productStore.lastPage"
        :key="page"
        @click="goToPage(page)"
        :class="[
          productStore.currentPage === page
            ? 'bg-[#123e72] text-white'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200',
          'h-10 w-10 rounded-lg font-semibold transition',
        ]"
      >
        {{ page }}
      </button>
    </div>
  </section>
</template>