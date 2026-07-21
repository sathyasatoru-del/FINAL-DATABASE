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
    const { data } = await orderService.getOrders({
      per_page: 10,
    });

    const paginator = data.data ?? data;

    orders.value = paginator.data ?? paginator;
  } catch (err) {
    error.value =
      err.response?.data?.error ||
      err.response?.data?.message ||
      'Failed to load your orders';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchOrders);

function formatDate(dateStr) {
  if (!dateStr) return '—';

  return new Date(dateStr).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function statusClass(status) {
  const map = {
    pending:
      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',

    confirmed:
      'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',

    shipped:
      'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',

    delivered:
      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',

    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return map[status] ?? 'bg-gray-100 text-gray-600';
}
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid gap-8 lg:grid-cols-[320px_1fr]">
      <!-- ================= PROFILE CARD ================= -->

      <div
        class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <!-- Header -->

        <div class="h-28 bg-[#123e72]"></div>

        <div class="px-6 pb-6">
          <!-- Avatar -->

          <div
            class="-mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#123e72] text-4xl font-bold text-white dark:border-slate-900"
          >
            {{ authStore.user?.name?.charAt(0)?.toUpperCase() }}
          </div>

          <h1 class="mt-5 text-2xl font-bold">
            {{ authStore.user?.name }}
          </h1>

          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {{ authStore.user?.email }}
          </p>

          <div class="mt-6 space-y-4">
            <div class="flex items-center gap-3 text-sm">
              <i
                class="fa-solid fa-user text-[#123e72] dark:text-[#7dd3fc]"
              ></i>

              <span> Customer Account </span>
            </div>

            <div class="flex items-center gap-3 text-sm">
              <i
                class="fa-solid fa-bag-shopping text-[#123e72] dark:text-[#7dd3fc]"
              ></i>

              <span> {{ orders.length }} Orders </span>
            </div>

            <div class="flex items-center gap-3 text-sm">
              <i
                class="fa-solid fa-shield-halved text-[#123e72] dark:text-[#7dd3fc]"
              ></i>

              <span> Secure Account </span>
            </div>
          </div>
        </div>
      </div>

      <!-- ================= ORDER HISTORY ================= -->

      <div
        class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="mb-6 flex items-center justify-between">
          <h2 class="text-2xl font-bold">My Orders</h2>

          <i
            class="fa-solid fa-box text-xl text-[#123e72] dark:text-[#7dd3fc]"
          ></i>
        </div>

        <!-- Error -->

        <p
          v-if="error"
          class="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
        >
          {{ error }}
        </p>

        <!-- Loading -->

        <div v-if="loading" class="py-10 text-center text-slate-500">
          <i class="fa-solid fa-spinner animate-spin mr-2"></i>

          Loading orders...
        </div>

        <!-- Empty -->

        <div v-else-if="!orders.length" class="py-12 text-center">
          <i class="fa-solid fa-cart-shopping text-4xl text-slate-300"></i>

          <p class="mt-4 text-slate-500 dark:text-slate-400">
            You haven't placed any orders yet.
          </p>

          <RouterLink
            to="/products"
            class="mt-5 inline-flex rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d5a99]"
          >
           <span class="text-white"> Start Shopping</span>
          </RouterLink>
        </div>

        <!-- Orders -->

        <div v-else class="space-y-4">
          <div
            v-for="order in orders"
            :key="order.id"
            class="rounded-xl border border-slate-200 p-5 transition hover:shadow-md dark:border-slate-700"
          >
            <div
              class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
            >
              <div>
                <div class="flex items-center gap-2">
                  <i
                    class="fa-solid fa-receipt text-[#123e72] dark:text-[#7dd3fc]"
                  ></i>

                  <h3 class="font-bold">Order #{{ order.id }}</h3>
                </div>

                <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  <i class="fa-regular fa-calendar mr-1"></i>

                  {{ formatDate(order.date) }}

                  <span class="mx-2"> • </span>

                  <i class="fa-solid fa-box-open mr-1"></i>

                  {{ order.items?.length ?? 0 }} items
                </p>
              </div>

              <div class="flex items-center gap-3">
                <span
                  :class="statusClass(order.status)"
                  class="rounded-full px-3 py-1 text-xs font-semibold capitalize"
                >
                  {{ order.status }}
                </span>

                <p class="text-lg font-bold">
                  {{ formatPrice(order.total) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
