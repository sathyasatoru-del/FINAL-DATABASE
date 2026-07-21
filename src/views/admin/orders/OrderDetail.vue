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

const statuses = ['confirmed', 'pending', 'shipped', 'delivered', 'cancelled'];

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

const statusStyles = {
  confirmed: { badge: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200', dot: 'bg-blue-500' },
  pending: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200', dot: 'bg-amber-500' },
  shipped: { badge: 'bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-200', dot: 'bg-violet-500' },
  delivered: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200', dot: 'bg-emerald-500' },
  cancelled: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200', dot: 'bg-rose-500' },
};

function statusStyle(status) {
  return statusStyles[status] ?? { badge: 'bg-gray-100 text-gray-600 ring-1 ring-inset ring-gray-200', dot: 'bg-gray-400' };
}

const paymentIcons = {
  card: 'fa-credit-card',
  cash: 'fa-money-bill-wave',
  paypal: 'fa-brands fa-paypal',
};

function paymentIcon(method) {
  return paymentIcons[method] ?? 'fa-wallet';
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
    <div class="max-w-6xl mx-auto">
      <RouterLink
        to="/admin/orders"
        class="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-2xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm transition text-sm font-semibold text-gray-700"
      >
        <i class="fa-solid fa-arrow-left text-xs"></i>
        Back to Orders
      </RouterLink>

      <transition name="fade">
        <p v-if="error" class="mb-6 flex items-center gap-2 rounded-2xl bg-red-50 border border-red-100 px-4 py-3 text-red-600 font-medium text-sm">
          <i class="fa-solid fa-circle-exclamation"></i>
          {{ error }}
        </p>
      </transition>

      <!-- Loading skeleton -->
      <div v-if="loading" class="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start animate-pulse">
        <div class="space-y-6">
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-40"></div>
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-64"></div>
        </div>
        <div class="space-y-6">
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-28"></div>
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-28"></div>
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-24"></div>
        </div>
      </div>

      <div v-else-if="order" class="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
        <!-- Main -->
        <div class="space-y-6">
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 lg:p-7">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-1">
              <div>
                <p class="text-xs font-semibold tracking-wide text-slate-400 uppercase mb-1">Order</p>
                <h1 class="text-2xl lg:text-3xl font-bold text-gray-900">#{{ order.id }}</h1>
                <p class="text-sm text-slate-500 mt-1.5 flex items-center gap-1.5">
                  <i class="fa-regular fa-calendar text-slate-400"></i>
                  {{ formatDate(order.date) }}
                </p>
              </div>

              <div class="relative">
                <span
                  class="absolute left-3.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                  :class="statusStyle(order.status).dot"
                ></span>
                <select
                  :value="order.status"
                  @change="updateStatus($event.target.value)"
                  :disabled="updating"
                  :class="statusStyle(order.status).badge"
                  class="pl-7 pr-8 py-2 rounded-full text-sm font-semibold capitalize border-0 outline-none disabled:opacity-50 appearance-none cursor-pointer transition"
                >
                  <option v-for="s in statuses" :key="s" :value="s" class="capitalize bg-white text-gray-700">
                    {{ s }}
                  </option>
                </select>
                <i class="fa-solid fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[10px] pointer-events-none opacity-60"></i>
              </div>
            </div>

            <div class="h-px bg-gray-100 my-5"></div>

            <h2 class="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">
              Items ({{ order.items?.length ?? 0 }})
            </h2>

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

                <div class="flex-1 min-w-0">
                  <h3 class="font-semibold text-gray-900 truncate">{{ item.product?.name ?? 'Deleted product' }}</h3>
                  <p class="text-sm text-slate-500 mt-0.5">{{ formatPrice(item.price) }} &times; {{ item.quantity }}</p>
                </div>

                <p class="font-bold text-gray-900 shrink-0">{{ formatPrice(item.price * item.quantity) }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <aside class="space-y-6">
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <h2 class="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Customer</h2>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm shrink-0">
                {{ (order.user?.name ?? '?').charAt(0).toUpperCase() }}
              </div>
              <div class="min-w-0">
                <p class="font-semibold text-gray-900 truncate">{{ order.user?.name ?? '—' }}</p>
                <p class="text-sm text-slate-500 truncate">{{ order.user?.email ?? '—' }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <h2 class="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Payment &amp; Delivery</h2>
            <div class="space-y-3 text-sm">
              <div class="flex items-center justify-between">
                <span class="text-slate-500 flex items-center gap-2">
                  <i :class="paymentIcon(order.payment)" class="fa-solid text-slate-400 w-4"></i>
                  Payment
                </span>
                <span class="font-semibold text-gray-900 capitalize">{{ order.payment }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-500 flex items-center gap-2">
                  <i class="fa-solid fa-truck text-slate-400 w-4"></i>
                  Delivery
                </span>
                <span class="font-semibold text-gray-900 capitalize">{{ order.delivery }}</span>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-gray-900 to-gray-700 rounded-3xl shadow-sm p-6 text-white">
            <h2 class="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-2">Total</h2>
            <p class="text-3xl font-bold">{{ formatPrice(order.total) }}</p>
          </div>
        </aside>
      </div>

      <div v-else class="text-center py-24 bg-white rounded-3xl border border-gray-100">
        <i class="fa-regular fa-face-frown text-4xl text-slate-300 mb-4 block"></i>
        <h1 class="text-xl font-bold text-gray-900">Order not found</h1>
        <p class="text-slate-500 mt-1 text-sm">It may have been removed, or the link is incorrect.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

select {
  background-image: none;
}
</style>