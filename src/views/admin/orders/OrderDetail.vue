<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { orderService } from '../../../services/orderService';
import { formatPrice } from '../../../utils/formatPrice';

const route = useRoute();
const order = ref(null);
const loading = ref(false);
const error = ref(null);
const updating = ref(false);

const statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

async function fetchOrder() {
  loading.value = true;
  error.value = null;
  try {
    const { data } = await orderService.getOrder(route.params.id);
    order.value = data.data ?? data;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to load order';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchOrder);

async function updateStatus(newStatus) {
  if (!order.value || newStatus === order.value.status) return;
  updating.value = true;
  error.value = null;
  try {
    const { data } = await orderService.updateStatus(order.value.id, newStatus);
    const updated = data.data ?? data;
    order.value.status = updated.status ?? newStatus;
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to update order status';
  } finally {
    updating.value = false;
  }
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

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Same storage-URL convention used across product pages.
function imageUrl(product) {
  if (!product?.image) return 'https://placehold.co/56x56?text=No+Image';
  const apiBase = import.meta.env.VITE_API_BASE_URL || '';
  const origin = apiBase.replace(/\/api\/?$/, '');
  return `${origin}/storage/${product.image}`;
}
</script>

<template>
  <div class="min-h-screen bg-[#f5f7fb] p-6 lg:p-8">
    <RouterLink
      to="/admin/orders"
      class="inline-flex items-center gap-2 mb-6 px-5 py-3 rounded-2xl bg-white border border-gray-200 hover:bg-gray-50 transition font-semibold"
    >
      <i class="fa-solid fa-arrow-left"></i>
      Back to Orders
    </RouterLink>

    <p v-if="error" class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
      {{ error }}
    </p>

    <p v-if="loading" class="text-slate-500">Loading order...</p>

    <div v-else-if="order" class="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
      <!-- Main -->
      <div class="space-y-6">
        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">Order #{{ order.id }}</h1>
              <p class="text-slate-500 mt-1">Placed on {{ formatDate(order.date) }}</p>
            </div>

            <select
              :value="order.status"
              @change="updateStatus($event.target.value)"
              :disabled="updating"
              :class="statusClass(order.status)"
              class="px-4 py-2 rounded-full text-sm font-semibold capitalize border-0 outline-none disabled:opacity-50"
            >
              <option v-for="s in statuses" :key="s" :value="s" class="capitalize">{{ s }}</option>
            </select>
          </div>

          <div class="divide-y divide-gray-100">
            <div
              v-for="item in order.items"
              :key="item.id"
              class="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div class="w-14 h-14 rounded-xl overflow-hidden border border-gray-200 bg-gray-100 shrink-0">
                <img
                  :src="imageUrl(item.product)"
                  :alt="item.product?.name"
                  class="w-full h-full object-cover"
                  @error="($event) => ($event.target.src = 'https://placehold.co/56x56?text=No+Image')"
                />
              </div>

              <div class="flex-1">
                <h3 class="font-bold text-gray-900">{{ item.product?.name ?? 'Deleted product' }}</h3>
                <p class="text-sm text-slate-500">{{ formatPrice(item.price) }} &times; {{ item.quantity }}</p>
              </div>

              <p class="font-bold text-gray-900">{{ formatPrice(item.price * item.quantity) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <aside class="space-y-6">
        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h2 class="text-lg font-bold text-gray-900 mb-4">Customer</h2>
          <p class="font-semibold text-gray-900">{{ order.user?.name ?? '—' }}</p>
          <p class="text-sm text-slate-500">{{ order.user?.email ?? '—' }}</p>
        </div>

        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h2 class="text-lg font-bold text-gray-900 mb-4">Payment &amp; Delivery</h2>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between">
              <span class="text-slate-500">Payment</span>
              <span class="font-semibold text-gray-900 capitalize">{{ order.payment }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Delivery</span>
              <span class="font-semibold text-gray-900 capitalize">{{ order.delivery }}</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h2 class="text-lg font-bold text-gray-900 mb-4">Total</h2>
          <p class="text-3xl font-bold text-gray-900">{{ formatPrice(order.total) }}</p>
        </div>
      </aside>
    </div>

    <div v-else class="text-center py-20">
      <h1 class="text-2xl font-bold text-gray-900">Order not found</h1>
    </div>
  </div>
</template>