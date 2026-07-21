<script setup>
import { onMounted, watch } from 'vue';
import ProductCard from '../components/ProductCard.vue';
import { useProductStore } from '../stores/product';

const productStore = useProductStore();

onMounted(() => {
  productStore.fetchCategories();
  productStore.fetchProducts();
});

// Re-fetch from the server whenever the page changes. Search/category/sort
// filter client-side over whatever page is currently loaded (see the
// filteredProducts getter in stores/product.js).
watch(
  () => productStore.currentPage,
  () => productStore.fetchProducts(),
);

function goToPage(page) {
  if (page < 1 || page > productStore.lastPage) return;
  productStore.currentPage = page;
}
</script>

<template>
  <section class="min-h-screen bg-white py-16 dark:bg-slate-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Hero -->
      <div class="mb-16 text-center">
        <p
          class="text-sm font-bold uppercase tracking-[0.3em] text-[#123e72] dark:text-blue-400"
        >
          Premium Collection
        </p>

        <h1
          class="mt-4 text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl"
        >
          Shop Smartphones
        </h1>

        <p
          class="mx-auto mt-5 max-w-2xl text-lg text-slate-500 dark:text-slate-400"
        >
          Discover the latest smartphones from Apple, Samsung, Google, Xiaomi
          and other premium brands.
        </p>
      </div>

      <!-- Search Glass Card -->
      <div
        class="sticky top-20 z-20 mb-12 rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80"
      >
        <div class="flex flex-col gap-5 lg:flex-row">
          <!-- Search -->
          <div class="relative flex-1">
            <i
              class="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            ></i>

            <input
              :value="productStore.searchQuery"
              @input="productStore.setSearchQuery($event.target.value)"
              placeholder="Search your favorite phone..."
              class="h-14 w-full rounded-2xl bg-slate-100 pl-14 pr-5 text-lg outline-none transition focus:ring-2 focus:ring-[#123e72] dark:bg-slate-800"
            />
          </div>

          <!-- Category -->
          <div class="relative">
            <select
              :value="productStore.selectedCategory"
              @change="productStore.setCategory($event.target.value)"
              class="h-14 appearance-none rounded-2xl bg-slate-100 px-5 pr-12 text-slate-700 outline-none transition focus:ring-2 focus:ring-[#123e72] dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All Product</option>

              <option
                v-for="cat in productStore.categoryOptions"
                :key="cat.slug"
                :value="cat.name"
              >
                {{ cat.name }}
              </option>
            </select>

            <!-- Custom Arrow -->
            <i
              class="fas fa-chevron-down pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-sm text-slate-500 transition dark:text-slate-300"
            ></i>
          </div>

          <!-- Sort -->

          <div class="relative">
            <!-- Sort Icon -->
            <i
              class="fas fa-fire absolute left-5 top-1/2 -translate-y-1/2 text-[#123e72] dark:text-blue-400"
            ></i>

            <select
              :value="productStore.sortBy"
              @change="productStore.setSort($event.target.value)"
              class="h-14 appearance-none rounded-2xl bg-slate-100 pl-12 pr-12 text-slate-700 outline-none transition focus:ring-2 focus:ring-[#123e72] dark:bg-slate-800 dark:text-white"
            >
              <option value="name">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            <!-- Dropdown Arrow -->
            <i
              class="fas fa-chevron-down pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-300"
            ></i>
          </div>
        </div>
      </div>

      <!-- Result -->
      <div class="mb-8 flex items-center justify-between">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
          Latest Products
        </h2>

        <p class="text-slate-500">
          {{ productStore.filteredProducts.length }}
          Products
        </p>
      </div>

      <!-- Loading -->
      <div
        v-if="productStore.loading"
        class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div
          v-for="i in 8"
          :key="i"
          class="h-[420px] animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800"
        ></div>
      </div>

      <!-- Products -->

      <div v-else class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in productStore.filteredProducts"
          :key="item.id"
          class="group rounded-3xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          <ProductCard :product="item" />
        </div>
      </div>

      <!-- Pagination -->

      <div v-if="productStore.lastPage > 1" class="mt-16 flex justify-center">
        <div
          class="flex gap-2 rounded-full border bg-white p-2 shadow-lg dark:bg-slate-900"
        >
          <button
            v-for="page in productStore.lastPage"
            :key="page"
            @click="goToPage(page)"
            :class="[
              'h-11 w-11 rounded-full font-semibold transition',
              productStore.currentPage === page
                ? 'bg-[#123e72] text-white'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800',
            ]"
          >
            {{ page }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
