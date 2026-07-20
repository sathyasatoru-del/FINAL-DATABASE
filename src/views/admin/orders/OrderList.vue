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
      per_page: 15,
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

function statusClass(status) {
  const map = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return map[status] ?? "bg-gray-100 text-gray-600";
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
</script>

<template>
  <div class="min-h-screen bg-[#f5f7fb] p-6 lg:p-8">
    <div
      class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8"
    >
      <div>
        <h1 class="text-4xl font-bold text-gray-900">Orders</h1>
        <p class="text-slate-500 mt-1">Track and manage customer orders</p>
      </div>

      <select
        v-model="statusFilter"
        class="px-5 py-3 rounded-2xl font-medium bg-white border border-gray-200 text-gray-700"
      >
        <option value="">All Statuses</option>
        <option v-for="s in statuses" :key="s" :value="s" class="capitalize">
          {{ s }}
        </option>
      </select>
    </div>

    <p
      v-if="error"
      class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold"
    >
      {{ error }}
    </p>

    <p v-if="loading" class="text-slate-500">Loading orders...</p>

    <div
      v-else
      class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr class="text-left text-sm text-gray-500 uppercase">
              <th class="px-6 py-5">Order</th>
              <th class="px-6 py-5">Customer</th>
              <th class="px-6 py-5">Date</th>
              <th class="px-6 py-5">Items</th>
              <th class="px-6 py-5">Total</th>
              <th class="px-6 py-5">Status</th>
              <th class="px-6 py-5 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="order in filteredOrders"
              :key="order.id"
              class="border-b last:border-0 border-gray-100 hover:bg-gray-50 transition-all duration-300"
            >
              <td class="px-6 py-5 font-bold text-gray-900">#{{ order.id }}</td>

              <td class="px-6 py-5 text-slate-600">
                {{ order.user?.name ?? "—" }}
              </td>

              <td class="px-6 py-5 text-slate-500">
                {{ formatDate(order.date) }}
              </td>

              <td class="px-6 py-5 text-slate-600">
                {{ order.items?.length ?? 0 }}
              </td>

              <td class="px-6 py-5 font-bold text-gray-900">
                {{ formatPrice(order.total) }}
              </td>

              <td class="px-6 py-5">
                <select
                  :value="order.status"
                  @change="quickUpdateStatus(order, $event.target.value)"
                  :disabled="updatingId === order.id"
                  :class="statusClass(order.status)"
                  class="px-3 py-2 rounded-full text-sm font-semibold capitalize border-0 outline-none disabled:opacity-50"
                >
                  <option
                    v-for="s in statuses"
                    :key="s"
                    :value="s"
                    class="capitalize"
                  >
                    {{ s }}
                  </option>
                </select>
              </td>

              <td class="px-6 py-5">
                <div class="flex justify-center">
                  <RouterLink
                    :to="{
                      name: 'admin-order-detail',
                      params: { id: order.id },
                    }"
                    class="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center"
                  >
                    <i class="fa-solid fa-eye"></i>
                  </RouterLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div
      v-if="lastPage > 1"
      class="flex items-center justify-center gap-4 mt-8"
    >
      <div class="flex gap-3">
        <button
          v-for="page in lastPage"
          :key="page"
          @click="goToPage(page)"
          :class="[
            currentPage === page
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            'w-11 h-11 rounded-xl font-semibold transition',
          ]"
        >
          {{ page }}
        </button>
      </div>
    </div>
  </div>
</template>
