<script setup>
import { ref, onMounted } from 'vue';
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
      per_page: 15,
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
  currentPage.value = page;
  fetchInventories();
}

// Builds the public storage URL, same convention used across the admin
// product pages.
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

/* ============================================================
   Edit Modal
============================================================ */

const showEditModal = ref(false);
const saving = ref(false);

const editForm = ref({
  id: null,
  stock: 0,
  incoming: 0,
  min_threshold: 0,
  status: true,
});

function openEdit(item) {
  editForm.value = {
    id: item.id,
    stock: item.stock,
    incoming: item.incoming,
    min_threshold: item.min_threshold,
    status: item.status === 'active',
  };
  showEditModal.value = true;
}

async function saveInventory() {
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
    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
      <div>
        <h1 class="text-4xl font-bold text-gray-900">Inventory</h1>
        <p class="text-slate-500 mt-1">Track stock levels and incoming shipments</p>
      </div>

      <button
        @click="toggleLowStock"
        :class="[
          lowStockOnly ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 border border-gray-200',
          'px-5 py-3 rounded-2xl font-semibold shadow-sm transition',
        ]"
      >
        <i class="fa-solid fa-triangle-exclamation mr-2"></i>
        {{ lowStockOnly ? 'Showing Low Stock Only' : 'Show Low Stock Only' }}
      </button>
    </div>

    <p v-if="error" class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
      {{ error }}
    </p>

    <p v-if="loading" class="text-slate-500">Loading inventory...</p>

    <div v-else class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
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
            <tr
              v-for="item in inventories"
              :key="item.id"
              class="border-b last:border-0 border-gray-100 hover:bg-gray-50 transition-all duration-300"
            >
              <td class="px-6 py-5">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
                    <img
                      :src="imageUrl(item)"
                      :alt="item.product?.name"
                      class="w-full h-full object-cover"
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
                <span
                  :class="item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'"
                  class="px-4 py-1 rounded-full text-sm font-semibold capitalize"
                >
                  {{ item.status }}
                </span>
                <span
                  v-if="isLowStock(item)"
                  class="ml-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold"
                >
                  Low stock
                </span>
              </td>

              <td class="px-6 py-5">
                <div class="flex justify-center gap-3">
                  <button
                    @click="openEdit(item)"
                    class="w-10 h-10 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white transition-all duration-200"
                  >
                    <i class="fa-solid fa-pen-to-square"></i>
                  </button>

                  <button
                    @click="restock(item)"
                    :disabled="item.incoming === 0 || restockingId === item.id"
                    class="px-4 h-10 rounded-xl bg-green-50 hover:bg-green-600 text-green-700 hover:text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-sm"
                  >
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
    <div v-if="lastPage > 1" class="flex items-center justify-center gap-4 mt-8">
      <div class="flex gap-3">
        <button
          v-for="page in lastPage"
          :key="page"
          @click="goToPage(page)"
          :class="[
            currentPage === page ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            'w-11 h-11 rounded-xl font-semibold transition',
          ]"
        >
          {{ page }}
        </button>
      </div>
    </div>

    <!-- Edit Modal -->
    <div v-if="showEditModal" class="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
      <div class="bg-white w-[420px] rounded-3xl p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold">Edit Inventory</h2>
          <button @click="showEditModal = false" class="text-gray-500 hover:text-red-500">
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
              class="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label class="block mb-2 font-semibold">Incoming</label>
            <input
              v-model.number="editForm.incoming"
              type="number"
              min="0"
              class="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label class="block mb-2 font-semibold">Low Stock Threshold</label>
            <input
              v-model.number="editForm.min_threshold"
              type="number"
              min="0"
              class="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div class="flex justify-between items-center">
            <span class="font-semibold">Status</span>
            <button
              @click="editForm.status = !editForm.status"
              class="w-14 h-7 rounded-full relative transition"
              :class="editForm.status ? 'bg-blue-600' : 'bg-gray-300'"
            >
              <span
                class="absolute top-1 w-5 h-5 bg-white rounded-full transition"
                :class="editForm.status ? 'left-8' : 'left-1'"
              ></span>
            </button>
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button
            @click="showEditModal = false"
            class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition"
          >
            Cancel
          </button>

          <button
            @click="saveInventory"
            :disabled="saving"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
          >
            {{ saving ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>