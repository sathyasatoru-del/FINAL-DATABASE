<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { orderService } from '../services/orderService';
import { formatPrice } from '../utils/formatPrice';

const authStore = useAuthStore();

const orders = ref([]);
const loading = ref(false);
const error = ref(null);

async function fetchOrders() {
  loading.value = true;
  error.value = null;
  try {
    // No user_id filter needed — the backend automatically scopes
    // non-admin requests to the logged-in user's own orders.
    const { data } = await orderService.getOrders({ per_page: 10 });
    const paginator = data.data ?? data;
    orders.value = paginator.data ?? paginator;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to load your orders';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchOrders);

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function statusClass(status) {
  const map = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };
  return map[status] ?? 'bg-gray-100 text-gray-600';
}
</script>

<template>
  <section class="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
      <!-- Profile card -->
      <div class="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-[#123e72] text-white text-2xl font-bold">
          {{ authStore.user?.name?.charAt(0)?.toUpperCase() }}
        </div>
        <h1 class="mt-4 text-xl font-bold tracking-normal">{{ authStore.user?.name }}</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400">{{ authStore.user?.email }}</p>
      </div>

      <!-- Order history -->
      <div class="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-2xl font-bold tracking-normal mb-6">Your Orders</h2>

        <p v-if="error" class="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
          {{ error }}
        </p>

        <p v-if="loading" class="text-slate-500">Loading your orders...</p>

        <div v-else-if="!orders.length" class="text-center py-10">
          <p class="text-slate-500 dark:text-slate-400">You haven't placed any orders yet.</p>
          <RouterLink to="/products" class="mt-4 inline-flex rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white">
            Start shopping
          </RouterLink>
        </div>

        <div v-else class="divide-y divide-slate-100 dark:divide-slate-800">
          <div
            v-for="order in orders"
            :key="order.id"
            class="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div>
              <p class="font-bold">Order #{{ order.id }}</p>
              <p class="text-sm text-slate-500 dark:text-slate-400">
                {{ formatDate(order.date) }} &middot; {{ order.items?.length ?? 0 }} items
              </p>
            </div>

            <div class="flex items-center gap-3">
              <span :class="statusClass(order.status)" class="px-3 py-1 rounded-full text-xs font-semibold capitalize">
                {{ order.status }}
              </span>
              <p class="font-bold">{{ formatPrice(order.total) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>