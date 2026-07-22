<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { productService } from '../../../services/productService';

/* ============================================================
   Data (from API)
============================================================ */

const products = ref([]);
const loading = ref(false);
const error = ref(null);

const categories = ref([]);

/* ============================================================
   Pagination (server-side, from Laravel's paginate())
============================================================ */

const currentPage = ref(1);
const lastPage = ref(1);
const perPage = 10;

/* ============================================================
   Filters
============================================================ */

const search = ref('');
const statusFilter = ref(''); // '' | 'active' | 'inactive'
const categoryFilter = ref(''); // '' | category id

/* ============================================================
   Sorting (client-side, applied on top of the current page)
============================================================ */

const sortKey = ref(''); // '' | 'name' | 'category' | 'price' | 'stock' | 'status'
const sortOrder = ref('asc'); // 'asc' | 'desc'
 
function toggleSort(key) {
  if (sortKey.value === key) {
    // clicking the same header again flips direction, a third click clears it
    if (sortOrder.value === 'asc') {
      sortOrder.value = 'desc';
    } else {
      sortKey.value = '';
      sortOrder.value = 'asc';
    }
  } else {
    sortKey.value = key;
    sortOrder.value = 'asc';
  }
}

function sortIcon(key) {
  if (sortKey.value !== key) return 'fa-sort';
  return sortOrder.value === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
}

async function fetchCategories() {
  try {
    const { data } = await productService.getCategories({ active_only: 1 });
    categories.value = data.data ?? data;
  } catch (err) {
    // non-fatal — category filter just won't populate
  }
}

async function fetchProducts() {
  loading.value = true;
  error.value = null;
  try {
    const { data } = await productService.getProducts({
      per_page: perPage,
      page: currentPage.value,
      ...(statusFilter.value ? { status: statusFilter.value } : {}),
      ...(categoryFilter.value ? { category_id: categoryFilter.value } : {}),
    });

    const paginator = data.data ?? data;
    products.value = paginator.data ?? paginator;
    lastPage.value = paginator.last_page ?? 1;
  } catch (err) {
    error.value =
      err.response?.data?.error ||
      err.response?.data?.message ||
      'Failed to load products';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchCategories();
  fetchProducts();
});

// Refetch when page or filters change. Search is client-applied below since
// the backend doesn't have a text-search param — swap this for a debounced
// server search if you add one later.
watch([currentPage, statusFilter, categoryFilter], fetchProducts);

const filteredProducts = computed(() => {
  let list = products.value;

  if (search.value.trim()) {
    const keyword = search.value.toLowerCase();
    list = list.filter((product) =>
      product.name.toLowerCase().includes(keyword),
    );
  }

  if (!sortKey.value) return list;

  const dir = sortOrder.value === 'asc' ? 1 : -1;
  const sorted = [...list].sort((a, b) => {
    let aVal;
    let bVal;

    switch (sortKey.value) {
      case 'name':
        aVal = a.name?.toLowerCase() ?? '';
        bVal = b.name?.toLowerCase() ?? '';
        break;
      case 'category':
        aVal = a.category?.name?.toLowerCase() ?? '';
        bVal = b.category?.name?.toLowerCase() ?? '';
        break;
      case 'price':
        aVal = Number(a.price) || 0;
        bVal = Number(b.price) || 0;
        break;
      case 'stock':
        aVal = stockValue(a);
        bVal = stockValue(b);
        break;
      case 'status':
        aVal = a.status ?? '';
        bVal = b.status ?? '';
        break;
      default:
        aVal = '';
        bVal = '';
    }

    if (aVal < bVal) return -1 * dir;
    if (aVal > bVal) return 1 * dir;
    return 0;
  });

  return sorted;
});

/* ============================================================
   Helpers
============================================================ */

// Builds the public storage URL from VITE_API_BASE_URL, e.g.
// http://localhost:8000/api -> http://localhost:8000/storage/<path>
function imageUrl(product) {
  if (!product.image) return 'https://placehold.co/56x56?text=No+Image';
  const apiBase = import.meta.env.VITE_API_BASE_URL || '';
  const origin = apiBase.replace(/\/api\/?$/, '');
  return `${origin}/storage/${product.image}`;
}

function stockValue(product) {
  return product.inventory?.stock ?? 0;
}

const stockColor = (stock) => {
  if (stock === 0) return 'text-red-600';
  if (stock <= 10) return 'text-orange-500';
  return 'text-green-600';
};

const stockLabel = (stock) => {
  if (stock === 0) return 'Out of stock';
  if (stock <= 10) return 'Low stock';
  return 'High stock';
};

const statusClass = (status) => {
  return status === 'active'
    ? 'bg-green-100 text-green-700'
    : 'bg-gray-100 text-gray-600';
};

/* ============================================================
   Checkbox Selection + Bulk Delete
============================================================ */

const selectedProducts = ref([]);

const toggleSelect = (id) => {
  if (selectedProducts.value.includes(id)) {
    selectedProducts.value = selectedProducts.value.filter(
      (productId) => productId !== id,
    );
  } else {
    selectedProducts.value.push(id);
  }
};

const isAllSelected = computed(() => {
  return (
    filteredProducts.value.length > 0 &&
    filteredProducts.value.every((product) =>
      selectedProducts.value.includes(product.id),
    )
  );
});

const selectAll = () => {
  const ids = filteredProducts.value.map((product) => product.id);
  if (ids.every((id) => selectedProducts.value.includes(id))) {
    selectedProducts.value = selectedProducts.value.filter(
      (id) => !ids.includes(id),
    );
  } else {
    selectedProducts.value = [...new Set([...selectedProducts.value, ...ids])];
  }
};

const bulkDeleting = ref(false);
const showBulkDeleteConfirm = ref(false);

async function confirmBulkDelete() {
  bulkDeleting.value = true;
  try {
    // Backend has no bulk-delete endpoint, so fire individual DELETE calls.
    await Promise.all(
      selectedProducts.value.map((id) => productService.deleteProduct(id)),
    );
    products.value = products.value.filter(
      (product) => !selectedProducts.value.includes(product.id),
    );
    selectedProducts.value = [];
    showBulkDeleteConfirm.value = false;
  } catch (err) {
    error.value =
      err.response?.data?.error || 'Failed to delete one or more products';
  } finally {
    bulkDeleting.value = false;
  }
}

/* ============================================================
   Single Delete (with confirmation)
============================================================ */

const showDeleteConfirm = ref(false);
const productToDelete = ref(null);
const deleting = ref(false);

function askDeleteProduct(item) {
  productToDelete.value = item;
  showDeleteConfirm.value = true;
}

async function confirmDeleteProduct() {
  if (!productToDelete.value) return;
  deleting.value = true;
  try {
    await productService.deleteProduct(productToDelete.value.id);
    products.value = products.value.filter(
      (product) => product.id !== productToDelete.value.id,
    );
    selectedProducts.value = selectedProducts.value.filter(
      (id) => id !== productToDelete.value.id,
    );
    showDeleteConfirm.value = false;
    productToDelete.value = null;
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to delete product';
  } finally {
    deleting.value = false;
  }
}

/* ============================================================
   Edit Product Modal
============================================================ */

const showEditModal = ref(false);
const saving = ref(false);
const imageInput = ref(null);

const editForm = ref({
  id: null,
  name: '',
  category_id: '',
  price: 0,
  status: true,
  image: null, // File, only set if the admin picks a new one
});

const imagePreview = ref('');

const editProduct = (product) => {
  editForm.value = {
    id: product.id,
    name: product.name,
    category_id: product.category_id ?? product.category?.id ?? '',
    price: product.price,
    status: product.status === 'active',
    image: null,
  };
  imagePreview.value = imageUrl(product);
  showEditModal.value = true;
};

const onImageChange = (event) => {
  const file = event.target.files[0];
  if (!file) return;
  editForm.value.image = file;
  imagePreview.value = URL.createObjectURL(file);
};

async function updateProduct() {
  saving.value = true;
  error.value = null;
  try {
    const { data } = await productService.updateProduct(editForm.value.id, {
      name: editForm.value.name,
      category_id: editForm.value.category_id,
      price: editForm.value.price,
      status: editForm.value.status ? 'active' : 'inactive',
      image: editForm.value.image,
    });

    const updated = data.data ?? data;
    const index = products.value.findIndex(
      (product) => product.id === editForm.value.id,
    );
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updated };
    }

    showEditModal.value = false;
  } catch (err) {
    const respData = err.response?.data;
    if (respData?.error && typeof respData.error === 'object') {
      error.value = Object.values(respData.error).flat().join(' ');
    } else {
      error.value =
        respData?.error || respData?.message || 'Failed to update product';
    }
  } finally {
    saving.value = false;
  }
}

const closeEditModal = () => {
  showEditModal.value = false;
};
</script>

<template>
  <div class="min-h-screen bg-[#f5f7fb] p-6 lg:p-8">
    <!-- Header -->
    <div
      class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8"
    >
      <div>
        <h1 class="text-4xl font-bold text-gray-900">Products</h1>
      </div>

      <div class="flex flex-wrap gap-3">
        <button
          v-if="selectedProducts.length"
          @click="showBulkDeleteConfirm = true"
          class="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg transition-all duration-300"
        >
          <i class="fa-solid fa-trash mr-2"></i>
          Delete Selected ({{ selectedProducts.length }})
        </button>

        <RouterLink
          to="/admin/products-form"
          class="inline-flex items-center px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          <i class="fa-solid fa-plus mr-2 text-white"></i>
          <span class="text-white">Add Product</span>
        </RouterLink>
      </div>
    </div>

    <p
      v-if="error"
      class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold"
    >
      {{ error }}
    </p>

    <!-- Search + Filters Card -->
    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8">
      <div
        class="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5"
      >
        <div class="relative w-full xl:max-w-md">
          <i
            class="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          ></i>
          <input
            v-model="search"
            type="text"
            placeholder="Search by name..."
            class="w-full pl-12 pr-5 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div class="flex flex-wrap gap-3">
          <div class="flex flex-wrap items-center gap-4">

  <!-- Status Filter -->
  <div class="relative">
    <i
      class="fas fa-toggle-on absolute left-4 top-1/2 -translate-y-1/2 text-blue-500"
    ></i>

    <select
      v-model="statusFilter"
      class="w-52 appearance-none rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-10 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:border-blue-500 hover:shadow-lg focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
    >
      <option value="">All Statuses</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select>

    <i
      class="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs"
    ></i>
  </div>

  <!-- Category Filter -->
  <div class="relative">
    <i
      class="fas fa-layer-group absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500"
    ></i>

    <select
      v-model="categoryFilter"
      class="w-60 appearance-none rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-10 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:border-indigo-500 hover:shadow-lg focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100"
    >
      <option value="">All Categories</option>

      <option
        v-for="cat in categories"
        :key="cat.id"
        :value="cat.id"
      >
        {{ cat.name }}
      </option>
    </select>

    <i
      class="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs"
    ></i>
  </div>

</div>
        </div>
      </div>
    </div>

    <p v-if="loading" class="text-slate-500 mb-6">Loading products...</p>

    <!-- Product Table Card -->
    <div
      v-else
      class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr class="text-left text-sm text-gray-500 uppercase">
              <th class="px-6 py-5 w-14">
                <input
                  type="checkbox"
                  :checked="isAllSelected"
                  @change="selectAll"
                  class="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
              </th>
              <th
                class="px-6 py-5 cursor-pointer select-none hover:text-gray-700"
                @click="toggleSort('name')"
              >
                Product
                <i :class="['fa-solid', sortIcon('name'), 'ml-1']"></i>
              </th>
              <th
                class="px-6 py-5 cursor-pointer select-none hover:text-gray-700"
                @click="toggleSort('category')"
              >
                Category
                <i :class="['fa-solid', sortIcon('category'), 'ml-1']"></i>
              </th>
              <th
                class="px-6 py-5 cursor-pointer select-none hover:text-gray-700"
                @click="toggleSort('price')"
              >
                Price
                <i :class="['fa-solid', sortIcon('price'), 'ml-1']"></i>
              </th>
              <th
                class="px-6 py-5 cursor-pointer select-none hover:text-gray-700"
                @click="toggleSort('stock')"
              >
                Stock
                <i :class="['fa-solid', sortIcon('stock'), 'ml-1']"></i>
              </th>
              <th
                class="px-6 py-5 cursor-pointer select-none hover:text-gray-700"
                @click="toggleSort('status')"
              >
                Status
                <i :class="['fa-solid', sortIcon('status'), 'ml-1']"></i>
              </th>
              <th class="px-6 py-5 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="item in filteredProducts"
              :key="item.id"
              class="border-b last:border-0 border-gray-100 hover:bg-gray-50 transition-all duration-300"
            >
              <td class="px-6 py-5">
                <input
                  type="checkbox"
                  :checked="selectedProducts.includes(item.id)"
                  @change="toggleSelect(item.id)"
                  class="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
              </td>

              <td class="px-6 py-5">
                <div class="flex items-center gap-4">
                  <div
                    class="w-14 h-14 rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
                  >
                    <img
                      :src="imageUrl(item)"
                      :alt="item.name"
                      class="w-full h-full object-cover"
                      @error="
                        ($event) =>
                          ($event.target.src =
                            'https://placehold.co/56x56?text=No+Image')
                      "
                    />
                  </div>
                  <div>
                    <h3 class="font-bold text-gray-900">{{ item.name }}</h3>
                    <p class="text-sm text-gray-500 mt-1">
                      {{ item.inventory?.sku }}
                    </p>
                  </div>
                </div>
              </td>

              <td class="px-6 py-5">
                <span
                  class="px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm"
                >
                  {{ item.category?.name ?? '—' }}
                </span>
              </td>

              <td class="px-6 py-5">
                <span class="font-bold text-gray-900">
                  ${{ Number(item.price).toLocaleString() }}
                </span>
              </td>

              <td class="px-6 py-5">
                <div class="flex flex-col">
                  <span :class="[stockColor(stockValue(item)), 'font-bold']">
                    {{ stockValue(item) }}
                  </span>
                  <span class="text-xs text-gray-400">
                    {{ stockLabel(stockValue(item)) }}
                  </span>
                </div>
              </td>

              <td class="px-6 py-5">
                <span
                  :class="[
                    statusClass(item.status),
                    'px-4 py-2 rounded-full text-sm font-semibold capitalize',
                  ]"
                >
                  {{ item.status }}
                </span>
              </td>

              <td class="px-6 py-5">
                <div class="flex justify-center gap-3">
                  <button
                    @click="editProduct(item)"
                    class="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white hover:scale-110 hover:shadow-lg transition-all duration-300 flex items-center justify-center"
                  >
                    <i class="fa-solid fa-pen"></i>
                  </button>

                  <button
                    @click="askDeleteProduct(item)"
                    class="w-10 h-10 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-all duration-200"
                  >
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <!-- Pagination (server-side) -->
    <div
      v-if="lastPage > 1"
      class="flex items-center justify-center gap-4 mt-8 pb-8"
    >
      <button
        @click="currentPage > 1 && currentPage--"
        :disabled="currentPage === 1"
        class="px-5 py-3 rounded-2xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        <i class="fa-solid fa-chevron-left mr-2"></i>
        Previous
      </button>

      <div class="flex gap-3">
        <button
          v-for="page in lastPage"
          :key="page"
          @click="currentPage = page"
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

      <button
        @click="currentPage < lastPage && currentPage++"
        :disabled="currentPage === lastPage"
        class="px-5 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        Next
        <i class="fa-solid fa-chevron-right ml-2"></i>
      </button>
    </div>
  </div>

  <!-- Edit Product Modal -->
  <div
    v-if="showEditModal"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
  >
    <div
      class="w-150 rounded-3xl bg-white p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
    >
      <div class="mb-6 flex items-center justify-between">
        <h2 class="text-2xl font-bold text-gray-900">Edit Product</h2>
        <button
          @click="closeEditModal"
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="space-y-5">
        <div>
          <label class="font-semibold text-gray-700">Product Name</label>
          <input
            v-model="editForm.name"
            class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label class="font-semibold text-gray-700">Category</label>
          <select
            v-model="editForm.category_id"
            class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3"
          >
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>

        <div>
          <label class="font-semibold text-gray-700">Product Image</label>
          <div class="mt-3 flex items-center gap-5">
            <div
              class="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-100"
            >
              <img
                v-if="imagePreview"
                :src="imagePreview"
                class="h-full w-full object-cover"
              />
              <i v-else class="fa-regular fa-image text-3xl text-gray-400"></i>
            </div>
            <div class="flex-1">
              <input
                ref="imageInput"
                type="file"
                accept="image/*"
                @change="onImageChange"
                class="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white hover:file:bg-blue-700"
              />
              <p class="mt-2 text-xs text-gray-500">
                JPG, PNG or WEBP — leave blank to keep the current image
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="font-semibold">Price</label>
            <input
              type="number"
              step="0.01"
              v-model="editForm.price"
              class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3"
            />
          </div>

          <div>
            <label class="font-semibold">Status</label>
            <select
              v-model="editForm.status"
              class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3"
            >
              <option :value="true">Active</option>
              <option :value="false">Inactive</option>
            </select>
          </div>
        </div>

        <p class="text-xs text-gray-400">
          Stock, SKU, and incoming quantities are managed from the Inventory
          page, not here.
        </p>
      </div>

      <div class="mt-8 flex justify-end gap-3">
        <button
          @click="closeEditModal"
          class="rounded-xl bg-gray-100 px-6 py-3 font-semibold hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          @click="updateProduct"
          :disabled="saving"
          class="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {{ saving ? 'Saving...' : 'Save Changes' }}
        </button>
      </div>
    </div>
  </div>

  <!-- Single Delete Confirmation -->
  <div
    v-if="showDeleteConfirm"
    class="fixed inset-0 bg-black/20 flex items-center justify-center z-50"
  >
    <div class="bg-white w-96 rounded-3xl p-6 text-center">
      <div
        class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-100"
      >
        <i class="fa-solid fa-triangle-exclamation text-2xl text-red-600"></i>
      </div>
      <h2 class="text-xl font-bold text-slate-900">Delete Product?</h2>
      <p class="mt-2 text-slate-500">
        Are you sure you want to delete
        <span class="font-semibold text-slate-700">{{
          productToDelete?.name
        }}</span
        >? This action cannot be undone.
      </p>
      <div class="mt-6 flex gap-3">
        <button
          @click="
            showDeleteConfirm = false;
            productToDelete = null;
          "
          :disabled="deleting"
          class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          @click="confirmDeleteProduct"
          :disabled="deleting"
          class="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
        >
          {{ deleting ? 'Deleting...' : 'Delete' }}
        </button>
      </div>
    </div>
  </div>

  <!-- Bulk Delete Confirmation -->
  <div
    v-if="showBulkDeleteConfirm"
    class="fixed inset-0 bg-black/20 flex items-center justify-center z-50"
  >
    <div class="bg-white w-96 rounded-3xl p-6 text-center">
      <div
        class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-100"
      >
        <i class="fa-solid fa-triangle-exclamation text-2xl text-red-600"></i>
      </div>
      <h2 class="text-xl font-bold text-slate-900">
        Delete {{ selectedProducts.length }} Products?
      </h2>
      <p class="mt-2 text-slate-500">This action cannot be undone.</p>
      <div class="mt-6 flex gap-3">
        <button
          @click="showBulkDeleteConfirm = false"
          :disabled="bulkDeleting"
          class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          @click="confirmBulkDelete"
          :disabled="bulkDeleting"
          class="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
        >
          {{ bulkDeleting ? 'Deleting...' : 'Delete All' }}
        </button>
      </div>
    </div>
  </div>
</template>