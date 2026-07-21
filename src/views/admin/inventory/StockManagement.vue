<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { inventoryService } from '../../../services/inventoryService';

const inventories = ref([]);
const loading = ref(false);
const error = ref(null);

const currentPage = ref(1);
const lastPage = ref(1);
const lowStockOnly = ref(false);

async function fetchInventories() {
  loading.value = true;
  error.value = null;
  try {
    const { data } = await inventoryService.getInventories({
      per_page: 10,
      page: currentPage.value,
      ...(lowStockOnly.value ? { low_stock: 1 } : {}),
    });
    const paginator = data.data ?? data;
    inventories.value = paginator.data ?? paginator;
    lastPage.value = paginator.last_page ?? 1;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to load inventory';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchInventories);

function toggleLowStock() {
  lowStockOnly.value = !lowStockOnly.value;
  currentPage.value = 1;
  fetchInventories();
}

function goToPage(page) {
  if (page < 1 || page > lastPage.value || page === currentPage.value) return;
  currentPage.value = page;
  fetchInventories();
}

// Compact page list: first, last, current +/-1, with ellipsis gaps.
const pageList = computed(() => {
  const total = lastPage.value;
  const current = currentPage.value;
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = new Set([1, 2, total - 1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  const result = [];
  let prev = null;
  for (const p of sorted) {
    if (prev !== null && p - prev > 1) result.push('...');
    result.push(p);
    prev = p;
  }
  return result;
});

function imageUrl(item) {
  const path = item.product?.image;
  if (!path) return 'https://placehold.co/56x56?text=No+Image';
  const apiBase = import.meta.env.VITE_API_BASE_URL || '';
  const origin = apiBase.replace(/\/api\/?$/, '');
  return `${origin}/storage/${path}`;
}

function isLowStock(item) {
  return item.stock <= item.min_threshold;
}

// Scoped to current page only — API is paginated, no reliable global count here.
const pageStats = computed(() => {
  const total = inventories.value.length;
  const low = inventories.value.filter(isLowStock).length;
  const active = inventories.value.filter((i) => i.status === 'active').length;
  return { total, low, active };
});

/* ============================================================
   Edit Modal
============================================================ */

const showEditModal = ref(false);
const saving = ref(false);
const editErrors = ref({});

const editForm = ref({
  id: null,
  stock: 0,
  incoming: 0,
  min_threshold: 0,
  status: true,
});

function openEdit(item) {
  editErrors.value = {};
  editForm.value = {
    id: item.id,
    stock: item.stock,
    incoming: item.incoming,
    min_threshold: item.min_threshold,
    status: item.status === 'active',
  };
  showEditModal.value = true;
}

function closeEdit() {
  if (saving.value) return;
  showEditModal.value = false;
}

function validateEditForm() {
  const errors = {};
  if (editForm.value.stock === '' || editForm.value.stock < 0) errors.stock = 'Stock cannot be negative';
  if (editForm.value.incoming === '' || editForm.value.incoming < 0) errors.incoming = 'Incoming cannot be negative';
  if (editForm.value.min_threshold === '' || editForm.value.min_threshold < 0)
    errors.min_threshold = 'Threshold cannot be negative';
  editErrors.value = errors;
  return Object.keys(errors).length === 0;
}

async function saveInventory() {
  if (!validateEditForm()) return;

  saving.value = true;
  error.value = null;
  try {
    const { data } = await inventoryService.updateInventory(editForm.value.id, {
      stock: editForm.value.stock,
      incoming: editForm.value.incoming,
      min_threshold: editForm.value.min_threshold,
      status: editForm.value.status ? 'active' : 'inactive',
    });

    const updated = data.data ?? data;
    const index = inventories.value.findIndex((item) => item.id === editForm.value.id);
    if (index !== -1) {
      inventories.value[index] = { ...inventories.value[index], ...updated };
    }

    showEditModal.value = false;
  } catch (err) {
    const respData = err.response?.data;
    if (respData?.error && typeof respData.error === 'object') {
      error.value = Object.values(respData.error).flat().join(' ');
    } else {
      error.value = respData?.error || respData?.message || 'Failed to update inventory';
    }
  } finally {
    saving.value = false;
  }
}

function onKeydown(e) {
  if (e.key === 'Escape' && showEditModal.value) closeEdit();
}
onMounted(() => document.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));

/* ============================================================
   Restock
============================================================ */

const restockingId = ref(null);

async function restock(item) {
  restockingId.value = item.id;
  error.value = null;
  try {
    const { data } = await inventoryService.restock(item.id);
    const updated = data.data ?? data;
    const index = inventories.value.findIndex((i) => i.id === item.id);
    if (index !== -1) {
      inventories.value[index] = { ...inventories.value[index], ...updated };
    }
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to restock';
  } finally {
    restockingId.value = null;
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f5f7fb] p-6 lg:p-8">
    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
      <div>
        <h1 class="text-4xl font-bold text-gray-900">Inventory</h1>
        <p class="text-slate-500 mt-1">Track stock levels and incoming shipments</p>
      </div>

      <button
        @click="toggleLowStock"
        :class="[
          lowStockOnly ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 border border-gray-200',
          'px-5 py-3 rounded-2xl font-semibold shadow-sm transition hover:shadow-md active:scale-[0.98]',
        ]"
      >
        <i class="fa-solid fa-triangle-exclamation mr-2"></i>
        {{ lowStockOnly ? 'Showing Low Stock Only' : 'Show Low Stock Only' }}
      </button>
    </div>

    <!-- Quick stats -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-4 flex items-center justify-between">
        <div>
          <p class="text-sm text-slate-500 font-medium">On this page</p>
          <p class="text-2xl font-bold text-gray-900">{{ pageStats.total }}</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
          <i class="fa-solid fa-boxes-stacked"></i>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-4 flex items-center justify-between">
        <div>
          <p class="text-sm text-slate-500 font-medium">Low stock</p>
          <p class="text-2xl font-bold text-orange-600">{{ pageStats.low }}</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-4 flex items-center justify-between">
        <div>
          <p class="text-sm text-slate-500 font-medium">Active</p>
          <p class="text-2xl font-bold text-green-600">{{ pageStats.active }}</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
          <i class="fa-solid fa-circle-check"></i>
        </div>
      </div>
    </div>

    <transition name="fade">
      <p v-if="error" class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold flex items-center justify-between">
        <span><i class="fa-solid fa-circle-exclamation mr-2"></i>{{ error }}</span>
        <button @click="error = null" class="text-red-500 hover:text-red-700">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </p>
    </transition>

    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr class="text-left text-sm text-gray-500 uppercase">
              <th class="px-6 py-5">Product</th>
              <th class="px-6 py-5">SKU</th>
              <th class="px-6 py-5">Stock</th>
              <th class="px-6 py-5">Incoming</th>
              <th class="px-6 py-5">Threshold</th>
              <th class="px-6 py-5">Status</th>
              <th class="px-6 py-5 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            <template v-if="loading">
              <tr v-for="n in 6" :key="`skeleton-${n}`" class="border-b last:border-0 border-gray-100">
                <td class="px-6 py-5">
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gray-100 animate-pulse"></div>
                    <div class="h-4 w-32 rounded bg-gray-100 animate-pulse"></div>
                  </div>
                </td>
                <td class="px-6 py-5"><div class="h-4 w-16 rounded bg-gray-100 animate-pulse"></div></td>
                <td class="px-6 py-5"><div class="h-4 w-10 rounded bg-gray-100 animate-pulse"></div></td>
                <td class="px-6 py-5"><div class="h-4 w-10 rounded bg-gray-100 animate-pulse"></div></td>
                <td class="px-6 py-5"><div class="h-4 w-10 rounded bg-gray-100 animate-pulse"></div></td>
                <td class="px-6 py-5"><div class="h-6 w-16 rounded-full bg-gray-100 animate-pulse"></div></td>
                <td class="px-6 py-5">
                  <div class="flex justify-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-gray-100 animate-pulse"></div>
                    <div class="w-20 h-10 rounded-xl bg-gray-100 animate-pulse"></div>
                  </div>
                </td>
              </tr>
            </template>

            <tr v-else-if="inventories.length === 0">
              <td colspan="7" class="px-6 py-16 text-center">
                <div class="flex flex-col items-center gap-3 text-slate-400">
                  <i class="fa-solid fa-box-open text-4xl"></i>
                  <p class="font-semibold text-slate-500">
                    {{ lowStockOnly ? 'No low stock items right now' : 'No inventory items found' }}
                  </p>
                  <button v-if="lowStockOnly" @click="toggleLowStock" class="text-blue-600 font-semibold hover:underline">
                    Clear filter
                  </button>
                </div>
              </td>
            </tr>

            <tr
              v-else
              v-for="item in inventories"
              :key="item.id"
              class="border-b last:border-0 border-gray-100 hover:bg-gray-50 transition-all duration-300"
            >
              <td class="px-6 py-5">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-xl overflow-hidden border border-gray-200 bg-gray-100 shrink-0">
                    <img
                      :src="imageUrl(item)"
                      :alt="item.product?.name"
                      class="w-full h-full object-cover"
                      loading="lazy"
                      @error="($event) => ($event.target.src = 'https://placehold.co/56x56?text=No+Image')"
                    />
                  </div>
                  <h3 class="font-bold text-gray-900">{{ item.product?.name ?? '—' }}</h3>
                </div>
              </td>

              <td class="px-6 py-5 text-slate-500 font-mono text-sm">{{ item.sku }}</td>

              <td class="px-6 py-5">
                <span :class="isLowStock(item) ? 'text-red-600' : 'text-green-600'" class="font-bold">
                  {{ item.stock }}
                </span>
              </td>

              <td class="px-6 py-5 text-slate-700">{{ item.incoming }}</td>
              <td class="px-6 py-5 text-slate-500">{{ item.min_threshold }}</td>

              <td class="px-6 py-5">
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    :class="item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'"
                    class="px-4 py-1 rounded-full text-sm font-semibold capitalize"
                  >
                    {{ item.status }}
                  </span>
                  <span
                    v-if="isLowStock(item)"
                    class="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold whitespace-nowrap"
                  >
                    Low stock
                  </span>
                </div>
              </td>

              <td class="px-6 py-5">
                <div class="flex justify-center gap-3">
                  <button
                    @click="openEdit(item)"
                    aria-label="Edit inventory"
                    class="w-10 h-10 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white transition-all duration-200"
                  >
                    <i class="fa-solid fa-pen-to-square"></i>
                  </button>

                  <button
                    @click="restock(item)"
                    :disabled="item.incoming === 0 || restockingId === item.id"
                    class="px-4 h-10 rounded-xl bg-green-50 hover:bg-green-600 text-green-700 hover:text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-sm whitespace-nowrap"
                  >
                    <i v-if="restockingId === item.id" class="fa-solid fa-spinner fa-spin mr-1"></i>
                    {{ restockingId === item.id ? 'Restocking...' : 'Restock' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="!loading && lastPage > 1" class="flex items-center justify-center gap-2 mt-8">
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        aria-label="Previous page"
        class="w-11 h-11 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        <i class="fa-solid fa-chevron-left"></i>
      </button>

      <template v-for="(page, idx) in pageList" :key="idx">
        <span v-if="page === '...'" class="w-11 h-11 flex items-center justify-center text-gray-400">…</span>
        <button
          v-else
          @click="goToPage(page)"
          :class="[
            currentPage === page ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            'w-11 h-11 rounded-xl font-semibold transition',
          ]"
        >
          {{ page }}
        </button>
      </template>

      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === lastPage"
        aria-label="Next page"
        class="w-11 h-11 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        <i class="fa-solid fa-chevron-right"></i>
      </button>
    </div>

    <!-- Edit Modal -->
    <transition name="fade">
      <div v-if="showEditModal" class="fixed inset-0 bg-black/20 flex items-center justify-center z-50" @click.self="closeEdit">
        <div class="bg-white w-[420px] max-w-[90vw] rounded-3xl p-6 shadow-xl">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold">Edit Inventory</h2>
            <button @click="closeEdit" class="text-gray-500 hover:text-red-500">
              <i class="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block mb-2 font-semibold">Stock</label>
              <input
                v-model.number="editForm.stock"
                type="number"
                min="0"
                :class="editErrors.stock ? 'border-red-400 focus:ring-red-400' : 'focus:ring-blue-500'"
                class="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2"
              />
              <p v-if="editErrors.stock" class="mt-1 text-sm text-red-500">{{ editErrors.stock }}</p>
            </div>

            <div>
              <label class="block mb-2 font-semibold">Incoming</label>
              <input
                v-model.number="editForm.incoming"
                type="number"
                min="0"
                :class="editErrors.incoming ? 'border-red-400 focus:ring-red-400' : 'focus:ring-blue-500'"
                class="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2"
              />
              <p v-if="editErrors.incoming" class="mt-1 text-sm text-red-500">{{ editErrors.incoming }}</p>
            </div>

            <div>
              <label class="block mb-2 font-semibold">Low Stock Threshold</label>
              <input
                v-model.number="editForm.min_threshold"
                type="number"
                min="0"
                :class="editErrors.min_threshold ? 'border-red-400 focus:ring-red-400' : 'focus:ring-blue-500'"
                class="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2"
              />
              <p v-if="editErrors.min_threshold" class="mt-1 text-sm text-red-500">{{ editErrors.min_threshold }}</p>
            </div>

            <div class="flex justify-between items-center">
              <span class="font-semibold">Status</span>
              <button
                @click="editForm.status = !editForm.status"
                class="w-14 h-7 rounded-full relative transition"
                :class="editForm.status ? 'bg-blue-600' : 'bg-gray-300'"
              >
                <span
                  class="absolute top-1 w-5 h-5 bg-white rounded-full transition-all"
                  :class="editForm.status ? 'left-8' : 'left-1'"
                ></span>
              </button>
            </div>
          </div>

          <div class="flex gap-3 mt-6">
            <button
              @click="closeEdit"
              :disabled="saving"
              class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              @click="saveInventory"
              :disabled="saving"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
            >
              <i v-if="saving" class="fa-solid fa-spinner fa-spin mr-2"></i>
              {{ saving ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>