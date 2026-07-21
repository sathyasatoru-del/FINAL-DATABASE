<script setup>
import { ref, computed, onMounted } from "vue";
import { orderService } from "../../../services/orderService";
import { formatPrice } from "../../../utils/formatPrice";

const orders = ref([]);
const loading = ref(false);
const error = ref(null);

const statusFilter = ref("");
const currentPage = ref(1);
const lastPage = ref(1);

const statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const updatingId = ref(null);

// NOTE: OrderController@index has no server-side status filter — it only
// scopes by user_id/admin role — so this filters client-side over whatever
// page is currently loaded. Add a `status` query param to the backend's
// index() if you want this to filter across all pages instead of just
// the current one.
const filteredOrders = computed(() => {
  if (!statusFilter.value) return orders.value;
  return orders.value.filter((order) => order.status === statusFilter.value);
});

async function fetchOrders() {
  loading.value = true;
  error.value = null;
  try {
    const { data } = await orderService.getOrders({
      per_page: 10,
      page: currentPage.value,
    });
    const paginator = data.data ?? data;
    orders.value = paginator.data ?? paginator;
    lastPage.value = paginator.last_page ?? 1;
  } catch (err) {
    error.value =
      err.response?.data?.error ||
      err.response?.data?.message ||
      "Failed to load orders";
  } finally {
    loading.value = false;
  }
}

onMounted(fetchOrders);

function goToPage(page) {
  currentPage.value = page;
  fetchOrders();
}

async function quickUpdateStatus(order, newStatus) {
  if (newStatus === order.status) return;
  updatingId.value = order.id;
  error.value = null;
  try {
    const { data } = await orderService.updateStatus(order.id, newStatus);
    const updated = data.data ?? data;
    order.status = updated.status ?? newStatus;
  } catch (err) {
    error.value = err.response?.data?.error || "Failed to update order status";
  } finally {
    updatingId.value = null;
  }
}

const statusDot = {
  pending: "bg-amber-500",
  confirmed: "bg-blue-500",
  shipped: "bg-violet-500",
  delivered: "bg-emerald-500",
  cancelled: "bg-rose-500",
};

const statusText = {
  pending: "text-amber-700",
  confirmed: "text-blue-700",
  shipped: "text-violet-700",
  delivered: "text-emerald-700",
  cancelled: "text-rose-700",
};

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function visiblePages() {
  // Keep pagination compact: current ± 2, always show first/last
  const pages = [];
  const total = lastPage.value;
  const cur = currentPage.value;
  const start = Math.max(1, cur - 2);
  const end = Math.min(total, cur + 2);
  if (start > 1) pages.push(1, start > 2 ? "…" : null);
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total) pages.push(end < total - 1 ? "…" : null, total);
  return pages.filter((p) => p !== null);
}
</script>

<template>
  <div class="min-h-screen bg-[#F5F6FA] p-6 lg:p-10 font-[system-ui]">
    <div class="max-w-[1400px] mx-auto">
      <!-- Header -->
      <div
        class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8"
      >
        <div>
          <p
            class="text-xs font-semibold tracking-[0.14em] uppercase text-blue-600 mb-1"
          >
            Orders
          </p>
          <h1 class="text-3xl font-bold text-slate-900 tracking-tight">
            All orders
          </h1>
          <p class="text-slate-500 mt-1 text-sm">
            {{ filteredOrders.length }}
            {{ filteredOrders.length === 1 ? "order" : "orders" }} on this page
          </p>
        </div>

        <div class="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
          <button
            @click="statusFilter = ''"
            :class="[
              statusFilter === ''
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100',
              'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
            ]"
          >
            All
          </button>
          <button
            v-for="s in statuses"
            :key="s"
            @click="statusFilter = s"
            :class="[
              statusFilter === s
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100',
              'px-3.5 py-2 rounded-lg text-sm font-medium capitalize transition-colors',
            ]"
          >
            {{ s }}
          </button>
        </div>
      </div>

      <!-- Error -->
      <div
        v-if="error"
        class="mb-6 flex items-center gap-3 rounded-xl bg-rose-50 border border-rose-100 px-4 py-3.5 text-rose-700 text-sm font-medium"
      >
        <i class="fa-solid fa-circle-exclamation"></i>
        {{ error }}
      </div>

      <!-- Table card -->
      <div
        class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
      >
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-[11px] text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th class="px-6 py-4 font-semibold">Order</th>
                <th class="px-6 py-4 font-semibold">Customer</th>
                <th class="px-6 py-4 font-semibold">Date</th>
                <th class="px-6 py-4 font-semibold">Items</th>
                <th class="px-6 py-4 font-semibold">Total</th>
                <th class="px-6 py-4 font-semibold">Status</th>
                <th class="px-6 py-4 font-semibold text-center">View</th>
              </tr>
            </thead>

            <tbody>
              <!-- Loading skeleton -->
              <template v-if="loading">
                <tr v-for="n in 6" :key="n" class="border-b border-slate-50">
                  <td class="px-6 py-5" colspan="7">
                    <div class="h-4 bg-slate-100 rounded-full animate-pulse w-full max-w-md"></div>
                  </td>
                </tr>
              </template>

              <!-- Empty state -->
              <tr v-else-if="filteredOrders.length === 0">
                <td colspan="7" class="px-6 py-16 text-center">
                  <i class="fa-regular fa-folder-open text-3xl text-slate-300 mb-3 block"></i>
                  <p class="text-slate-500 font-medium">No orders match this filter</p>
                  <p class="text-slate-400 text-sm mt-1">Try selecting a different status above.</p>
                </td>
              </tr>

              <!-- Rows -->
              <tr
                v-else
                v-for="order in filteredOrders"
                :key="order.id"
                class="border-b last:border-0 border-slate-50 hover:bg-slate-50/70 transition-colors"
              >
                <td class="px-6 py-4 font-semibold text-slate-900">
                  #{{ order.id }}
                </td>

                <td class="px-6 py-4 text-slate-600">
                  {{ order.user?.name ?? "—" }}
                </td>

                <td class="px-6 py-4 text-slate-500">
                  {{ formatDate(order.date) }}
                </td>

                <td class="px-6 py-4 text-slate-600">
                  {{ order.items?.length ?? 0 }}
                </td>

                <td class="px-6 py-4 font-semibold text-slate-900">
                  {{ formatPrice(order.total) }}
                </td>

                <td class="px-6 py-4">
                  <div class="relative inline-flex items-center">
                    <span
                      class="pointer-events-none absolute left-3 w-1.5 h-1.5 rounded-full"
                      :class="statusDot[order.status] ?? 'bg-slate-400'"
                    ></span>
                    <select
                      :value="order.status"
                      @change="quickUpdateStatus(order, $event.target.value)"
                      :disabled="updatingId === order.id"
                      :class="[statusText[order.status] ?? 'text-slate-600', 'bg-slate-50 border border-slate-200']"
                      class="pl-6 pr-8 py-1.5 rounded-full text-xs font-semibold capitalize outline-none disabled:opacity-40 appearance-none cursor-pointer hover:border-slate-300 transition-colors"
                    >
                      <option
                        v-for="s in statuses"
                        :key="s"
                        :value="s"
                        class="capitalize text-slate-700"
                      >
                        {{ s }}
                      </option>
                    </select>
                    <i
                      v-if="updatingId === order.id"
                      class="fa-solid fa-circle-notch fa-spin text-[10px] text-slate-400 ml-2"
                    ></i>
                  </div>
                </td>

                <td class="px-6 py-4">
                  <div class="flex justify-center">
                    <RouterLink
                      :to="{
                        name: 'admin-order-detail',
                        params: { id: order.id },
                      }"
                      class="w-9 h-9 rounded-lg bg-slate-50 text-slate-500 hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center"
                    >
                      <i class="fa-solid fa-arrow-right text-xs "></i>
                    </RouterLink>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="lastPage > 1" class="flex items-center justify-center gap-2 mt-8">
        <button
          @click="goToPage(Math.max(1, currentPage - 1))"
          :disabled="currentPage === 1"
          class="w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        >
          <i class="fa-solid fa-chevron-left text-xs"></i>
        </button>

        <template v-for="page in visiblePages()" :key="page">
          <span v-if="page === '…'" class="w-9 h-9 flex items-center justify-center text-slate-400 text-sm">
            …
          </span>
          <button
            v-else
            @click="goToPage(page)"
            :class="[
              currentPage === page
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50',
              'w-9 h-9 rounded-lg text-sm font-medium transition-colors',
            ]"
          >
            {{ page }}
          </button>
        </template>

        <button
          @click="goToPage(Math.min(lastPage, currentPage + 1))"
          :disabled="currentPage === lastPage"
          class="w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        >
          <i class="fa-solid fa-chevron-right text-xs"></i>
        </button>
      </div>

    </div>
    
  </div>
  
</template>