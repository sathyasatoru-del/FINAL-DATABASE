<script setup>
import { computed, ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart';
import { useProductStore } from '../stores/product';
import { formatPrice } from '../utils/formatPrice';
import { clamp } from '../utils/helpers';

const route = useRoute();
const router = useRouter()
const cartStore = useCartStore();
const productStore = useProductStore();
const quantity = ref(1);

const product = computed(() => productStore.currentProduct);
const stock = computed(() => product.value?.inventory?.stock ?? 0);

// Builds the public storage URL from VITE_API_BASE_URL, matching the
// convention used on the admin product pages.
function imageUrl(item) {
  if (!item?.image) return 'https://placehold.co/600x600?text=No+Image';
  const apiBase = import.meta.env.VITE_API_BASE_URL || '';
  const origin = apiBase.replace(/\/api\/?$/, '');
  return `${origin}/storage/${item.image}`;
}

async function load() {
  quantity.value = 1;
  await productStore.fetchProduct(route.params.id);
}

onMounted(load);
watch(() => route.params.id, load);

function addToCart() {
  if (!product.value) return;

  cartStore.addItem(
    product.value,
    clamp(Number(quantity.value) || 1, 1, stock.value),
  );
}
function buyNow() {
  if (!product.value) return

  cartStore.addItem(
    product.value,
    clamp(Number(quantity.value) || 1, 1, stock.value)
  )

  router.push('/cart')
}
</script>

<template>
  <section
    v-if="productStore.loading"
    class="mx-auto max-w-3xl px-4 py-20 text-center"
  >
    <p class="text-slate-500">Loading product...</p>
  </section>

  <section
    v-else-if="product"
    class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
  >
    <RouterLink
      to="/products"
      class="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#123e72] hover:text-[#061a33] dark:text-[#7dd3fc]"
    >
      &larr; Back to products
    </RouterLink>

    <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div class="rounded-lg bg-white p-8 dark:bg-slate-900">
        <img
          :src="imageUrl(product)"
          :alt="product.name"
          class="mx-auto h-96 object-contain"
        />
      </div>

      <div class="space-y-6">
        <div class="space-y-3">
          <p
            class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]"
          >
            {{ product.category?.name }}
          </p>
          <h1 class="text-4xl font-bold tracking-normal">{{ product.name }}</h1>
        </div>

        <div class="grid gap-3 sm:grid-cols-2">
          <div
            class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <p class="text-sm text-slate-500">SKU</p>
            <p class="mt-1 font-bold">{{ product.inventory?.sku ?? '—' }}</p>
          </div>
          <div
            class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <p class="text-sm text-slate-500">Stock</p>
            <p class="mt-1 font-bold">{{ stock }} left</p>
          </div>
        </div>

        <div
          class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div
            class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
          >
            <p class="text-3xl font-bold">{{ formatPrice(product.price) }}</p>
            <div class="flex flex-wrap items-center gap-3">
              <input
                v-model.number="quantity"
                type="number"
                min="1"
                :max="stock"
                :disabled="stock === 0"
                class="h-12 w-20 rounded-lg border border-slate-200 bg-white px-3 text-center dark:border-slate-700 dark:bg-slate-950"
              />

              <button
                type="button"
                :disabled="stock === 0"
                class="rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99] disabled:cursor-not-allowed disabled:opacity-50"
                @click="addToCart"
              >
                <i class="fas fa-cart-shopping mr-2"></i>
                {{ stock === 0 ? 'Out of stock' : 'Add to cart' }}
              </button>

              <button
                type="button"
                :disabled="stock === 0"
                class="rounded-lg  bg-[#123e72] text-white  px-5 py-3 text-sm font-semibold text-[#123e72] transition hover:bg-[#1d5a99]  disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#7dd3fc] "
                @click="buyNow"
              >
                <i class="fas fa-bolt mr-2"></i>
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section v-else class="mx-auto max-w-3xl px-4 py-20 text-center">
    <h1 class="text-3xl font-bold">Product not found</h1>
    <p class="mt-3 text-slate-600 dark:text-slate-300">
      That phone is not in the current catalog.
    </p>
    <RouterLink
      to="/products"
      class="mt-6 inline-flex rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white"
    >
      Back to products
    </RouterLink>
  </section>
</template>
