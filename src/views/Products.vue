<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute } from 'vue-router';
import ProductCard from '../components/ProductCard.vue';
import SearchBar from '../components/SearchBar.vue';
import { useProductStore } from '../stores/product';

const route = useRoute();
const productStore = useProductStore();
const { categories, filteredProducts, searchQuery, selectedCategory, sortBy } =
  storeToRefs(productStore);

onMounted(() => {
  if (route.query.category) {
    productStore.setCategory(route.query.category);
  }
});
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-end">
      <div class="space-y-3">
        <p
          class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]"
        >
          Catalog
        </p>
        <h1 class="text-3xl font-bold tracking-normal">All phones</h1>
        <p class="max-w-2xl text-slate-600 dark:text-slate-300">
          Search, filter, and sort the local starter catalog.
        </p>
      </div>
      <SearchBar v-model="searchQuery" />
    </div>

    <div
      class="mb-8 grid gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-[1fr_auto] md:items-center"
    >
      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          class="rounded-lg px-3 py-2 text-sm font-semibold transition"
          :class="
            selectedCategory === 'all'
              ? 'bg-[#123e72] text-white'
              : 'bg-slate-100 text-slate-700` dark:bg-slate-800 dark:text-slate-200'
          "
          @click="productStore.setCategory('all')"
        >
          All
        </button>
        <button
          v-for="category in categories"
          :key="category.slug"
          type="button"
          class="rounded-lg px-3 py-2 text-sm font-semibold transition"
          :class="
            selectedCategory === category.slug
              ? 'bg-[#123e72] text-white'
              : 'bg-slate-100 text-slate-700  dark:bg-slate-800 dark:text-slate-200'
          "
          @click="productStore.setCategory(category.slug)"
        >
          {{ category.name }}
        </button>
      </div>

      <select
        v-model="sortBy"
        class="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold dark:border-slate-700 dark:bg-slate-950"
      >
        <option value="featured">Featured</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
        <option value="rating">Top rated</option>
      </select>
    </div>

    <div
      v-if="filteredProducts.length"
      class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div
      v-else
      class="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900"
    >
      <h2 class="text-xl font-bold">No phones found</h2>
      <p class="mt-2 text-slate-500 dark:text-slate-400">
        Try a different search or category.
      </p>
      <button
        type="button"
        class="mt-5 rounded-lg bg-[#123e72] px-4 py-2.5 text-sm font-semibold text-white"
        @click="productStore.resetFilters"
      >
        Reset filters
      </button>
    </div>
  </section>
</template>
