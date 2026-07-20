<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { userService } from '../../../services/userService';
import { orderService } from '../../../services/orderService';
import { formatPrice } from '../../../utils/formatPrice';

const route = useRoute();
const user = ref(null);
const loading = ref(false);
const error = ref(null);

const orders = ref([]);
const ordersLoading = ref(false);
const ordersError = ref(null);

async function fetchUser() {
  loading.value = true;
  error.value = null;
  try {
    const { data } = await userService.getUser(route.params.id);
    user.value = data.data ?? data;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to load user';
  } finally {
    loading.value = false;
  }
}

async function fetchOrders() {
  ordersLoading.value = true;
  ordersError.value = null;
  try {
    const { data } = await orderService.getOrders({ user_id: route.params.id, per_page: 10 });
    const paginator = data.data ?? data;
    orders.value = paginator.data ?? paginator;
  } catch (err) {
    ordersError.value = err.response?.data?.error || 'Failed to load order history';
  } finally {
    ordersLoading.value = false;
  }
}

onMounted(() => {
  fetchUser();
  fetchOrders();
});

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
  <div class="min-h-screen bg-[#f5f7fb] p-6 lg:p-8">
    <RouterLink
      to="/admin/users"
      class="inline-flex items-center gap-2 mb-6 px-5 py-3 rounded-2xl bg-white border border-gray-200 hover:bg-gray-50 transition font-semibold"
    >
      <i class="fa-solid fa-arrow-left"></i>
      Back to Users
    </RouterLink>

    <p v-if="error" class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
      {{ error }}
    </p>

    <p v-if="loading" class="text-slate-500">Loading user...</p>

    <div v-else-if="user" class="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-start">
      <!-- Profile card -->
      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <div class="flex items-center gap-5 mb-8">
          <div class="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white text-3xl font-bold">
            {{ user.name?.charAt(0)?.toUpperCase() }}
          </div>
          <div>
            <h1 class="text-3xl font-bold text-gray-900">{{ user.name }}</h1>
            <span
              :class="user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-50 text-blue-700'"
              class="mt-2 inline-block px-4 py-1 rounded-full text-sm font-semibold capitalize"
            >
              {{ user.role }}
            </span>
          </div>
        </div>

        <div class="grid gap-4">
          <div class="rounded-2xl bg-gray-50 p-5">
            <p class="text-sm text-slate-500">Email</p>
            <p class="mt-1 font-bold text-gray-900">{{ user.email }}</p>
          </div>

          <div class="rounded-2xl bg-gray-50 p-5">
            <p class="text-sm text-slate-500">Joined</p>
            <p class="mt-1 font-bold text-gray-900">{{ formatDate(user.created_at) }}</p>
          </div>
        </div>
      </div>

      <!-- Order history -->
      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Order History</h2>

        <p v-if="ordersError" class="mb-4 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
          {{ ordersError }}
        </p>

        <p v-if="ordersLoading" class="text-slate-500">Loading orders...</p>

        <p v-else-if="!orders.length" class="text-slate-500">This user hasn't placed any orders yet.</p>

        <div v-else class="divide-y divide-gray-100">
          <RouterLink
            v-for="order in orders"
            :key="order.id"
            :to="`/admin/orders/${order.id}`"
            class="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0 hover:bg-gray-50 -mx-2 px-2 rounded-xl transition"
          >
            <div>
              <p class="font-bold text-gray-900">Order #{{ order.id }}</p>
              <p class="text-sm text-slate-500">{{ formatDate(order.date) }} &middot; {{ order.items?.length ?? 0 }} items</p>
            </div>

            <div class="flex items-center gap-3">
              <span :class="statusClass(order.status)" class="px-3 py-1 rounded-full text-xs font-semibold capitalize">
                {{ order.status }}
              </span>
              <p class="font-bold text-gray-900">{{ formatPrice(order.total) }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-20">
      <h1 class="text-2xl font-bold text-gray-900">User not found</h1>
    </div>
  </div>
</template>