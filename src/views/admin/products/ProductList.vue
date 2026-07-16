<script setup>
import { ref, computed } from 'vue';

/* ============================================================
   Products Data
============================================================ */

const products = ref([
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'Smartphones',
    price: 1199,
    stock: 45,
    status: 'Active',
    image:
      'https://i.pinimg.com/736x/d3/b8/11/d3b8116e43aceef6e6f49ce02c46112e.jpg',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'Smartphones',
    price: 999,
    stock: 8,
    status: 'Active',
    image:
      'https://i.pinimg.com/736x/e3/68/ef/e368ef3484e0eaf48e36a9f014963d27.jpg',
  },
  {
    id: 3,
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    category: 'Smartphones',
    price: 899,
    stock: 0,
    status: 'Inactive',
    image:
      'https://i.pinimg.com/1200x/4c/e9/4d/4ce94d5e12f770996d2ced36110c91a9.jpg',
  },
  {
    id: 4,
    name: 'iPad Air M2',
    brand: 'Apple',
    category: 'Accessories',
    price: 699,
    stock: 28,
    status: 'Active',
    image:
      'https://i.pinimg.com/1200x/4d/33/79/4d337975a6af0b8bf93cb417b33861f3.jpg',
  },
  {
    id: 5,
    name: 'Redmagic 11 Pro',
    brand: 'Apple',
    category: 'Accessories',
    price: 799,
    stock: 18,
    status: 'Active',
    image:
      'https://i.pinimg.com/736x/ab/96/5c/ab965c1e8eb2d9ead3771f60a186aece.jpg',
  },
  {
    id: 6,
    name: 'iQOO 15',
    brand: 'Apple',
    category: 'Laptops',
    price: 1999,
    stock: 15,
    status: 'Active',
    image:
      'https://i.pinimg.com/736x/0a/db/4b/0adb4b33d3aece8d2aea7c9d2905c7be.jpg',
  },
]);

/* ============================================================
   Filters
============================================================ */

const filters = ref([
  'All',
  'Active',
  'Inactive',
  'Smartphones',
  'Accessories',
]);

const search = ref('');
const activeFilter = ref('All');

/* ============================================================
   Pagination
============================================================ */

const currentPage = ref(1);
const perPage = 5;

/* ============================================================
   Computed Filter Products
============================================================ */

const filteredProducts = computed(() => {
  let list = [...products.value];

  // Search
  if (search.value.trim()) {
    const keyword = search.value.toLowerCase();

    list = list.filter(
      (product) =>
        product.name.toLowerCase().includes(keyword) ||
        product.brand.toLowerCase().includes(keyword),
    );
  }

  // Status Filter
  if (activeFilter.value === 'Active') {
    list = list.filter((product) => product.status === 'Active');
  }

  if (activeFilter.value === 'Inactive') {
    list = list.filter((product) => product.status === 'Inactive');
  }

  // Category Filter
  const categories = ['Smartphones', 'Accessories', 'Tablets', 'Wearables'];

  if (categories.includes(activeFilter.value)) {
    list = list.filter((product) => product.category === activeFilter.value);
  }

  return list;
});

/* ============================================================
   Pagination Computed
============================================================ */

const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / perPage);
});

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * perPage;

  return filteredProducts.value.slice(start, start + perPage);
});

const pageNumbers = computed(() => {
  return Array.from(
    {
      length: totalPages.value,
    },
    (_, index) => index + 1,
  );
});

/* ============================================================
   Methods
============================================================ */

// Change Filter
const changeFilter = (filter) => {
  activeFilter.value = filter;
  currentPage.value = 1;
};

// Delete Product
const deleteProduct = (id) => {
  products.value = products.value.filter((product) => product.id !== id);

  // Remove deleted product from selected checkbox list
  selectedProducts.value = selectedProducts.value.filter(
    (productId) => productId !== id,
  );
};

// Pagination Previous
const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
  }
};

// Pagination Next
const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
  }
};

/* ============================================================
   Helpers
============================================================ */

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
  return status === 'Active'
    ? 'bg-green-100 text-green-700'
    : 'bg-gray-100 text-gray-600';
};

/* ============================================================
   Checkbox Selection
============================================================ */

const selectedProducts = ref([]);

// Select / Unselect one product
const toggleSelect = (id) => {
  if (selectedProducts.value.includes(id)) {
    selectedProducts.value = selectedProducts.value.filter(
      (productId) => productId !== id,
    );
  } else {
    selectedProducts.value.push(id);
  }
};

// Select all products on current page
const selectAll = () => {
  const ids = paginatedProducts.value.map((product) => product.id);

  if (ids.every((id) => selectedProducts.value.includes(id))) {
    selectedProducts.value = selectedProducts.value.filter(
      (id) => !ids.includes(id),
    );
  } else {
    selectedProducts.value = [...new Set([...selectedProducts.value, ...ids])];
  }
};
/* ============================================================
   Edit Product Modal
============================================================ */

const showEditModal = ref(false);

const editForm = ref({
  id: null,
  name: '',
  brand: '',
  category: '',
  price: 0,
  stock: 0,
  status: '',
  image: '',
});

const imagePreview = ref('');

// Open Edit Modal
const editProduct = (product) => {
  editForm.value = { ...product };
  imagePreview.value = product.image;
  showEditModal.value = true;
};

// Save Edit
const updateProduct = () => {
  const index = products.value.findIndex(
    (product) => product.id === editForm.value.id,
  );

  if (index !== -1) {
    products.value[index] = {
      ...products.value[index],
      ...editForm.value,
    };
  }

  showEditModal.value = false;
};

// Close Modal
const closeEditModal = () => {
  showEditModal.value = false;
};
const onImageChange = (event) => {
  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = (e) => {
    imagePreview.value = e.target.result;
    editForm.value.image = e.target.result;
  };

  reader.readAsDataURL(file);
};

// Check all selected
const isAllSelected = computed(() => {
  return (
    paginatedProducts.value.length > 0 &&
    paginatedProducts.value.every((product) =>
      selectedProducts.value.includes(product.id),
    )
  );
});

// Delete selected products
const deleteSelected = () => {
  products.value = products.value.filter(
    (product) => !selectedProducts.value.includes(product.id),
  );

  selectedProducts.value = [];
};
</script>
<template>
  <!-- ============================================================
       Page Wrapper
  ============================================================= -->
  <div class="min-h-screen bg-[#f5f7fb] p-6 lg:p-8">
    <!-- ============================================================
         Header
    ============================================================= -->
    <div
      class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8"
    >
      <div>
        <h1 class="text-4xl font-bold text-gray-900">Products</h1>
      </div>

      <div class="flex flex-wrap gap-3">
        <!-- Delete Selected -->
        <button
          v-if="selectedProducts.length"
          @click="deleteSelected"
          class="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg transition-all duration-300"
        >
          <i class="fa-solid fa-trash mr-2"></i>
          Delete Selected ({{ selectedProducts.length }})
        </button>

        <!-- Add Product -->
        <RouterLink
          to="/admin/products-form"
          class="inline-flex items-center px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          <i class="fa-solid fa-plus mr-2 text-white"></i>
          <span class="text-white">Add Product</span>
        </RouterLink>
      </div>
    </div>

    <!-- ============================================================
         Search + Filters Card
    ============================================================= -->
    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-12">
      <div
        class="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5"
      >
        <!-- Search -->
        <div class="relative w-full xl:max-w-md">
          <i
            class="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          ></i>

          <input
            v-model="search"
            type="text"
            placeholder="Search by name or brand..."
            class="w-full pl-12 pr-5 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <!-- Filter Pills -->
        <div class="flex flex-wrap gap-3">
          <button
            v-for="filter in filters"
            :key="filter"
            @click="changeFilter(filter)"
            :class="[
              activeFilter === filter
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              'px-5 py-2 rounded-full font-medium transition-all duration-300',
            ]"
          >
            {{ filter }}
          </button>
        </div>
      </div>
    </div>

    <!-- ============================================================
         Product Table Card
    ============================================================= -->
    <div
      class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div class="overflow-x-auto">
        <table class="w-full">
          <!-- Table Header -->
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

              <th class="px-6 py-5">Product</th>

              <th class="px-6 py-5">Category</th>

              <th class="px-6 py-5">Price</th>

              <th class="px-6 py-5">Stock</th>

              <th class="px-6 py-5">Status</th>

              <th class="px-6 py-5 text-center">Actions</th>
            </tr>
          </thead>

          <!-- ============================================================
               Table Body
          ============================================================= -->
          <tbody>
            <tr
              v-for="item in paginatedProducts"
              :key="item.id"
              class="border-b last:border-0 border-gray-100 hover:bg-gray-50 transition-all duration-300"
            >
              <!-- Checkbox -->
              <td class="px-6 py-5">
                <input
                  type="checkbox"
                  :checked="selectedProducts.includes(item.id)"
                  @change="toggleSelect(item.id)"
                  class="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
              </td>

              <!-- Product -->
              <td class="px-6 py-5">
                <div class="flex items-center gap-4">
                  <!-- Avatar -->
                  <!-- Product Image -->
                  <div
                    class="w-14 h-14 rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
                  >
                    <img
                      :src="item.image"
                      :alt="item.name"
                      class="w-full h-full object-cover"
                      @error="
                        ($event) =>
                          ($event.target.src =
                            'https://placehold.co/56x56?text=No+Image')
                      "
                    />
                  </div>

                  <!-- Name -->
                  <div>
                    <h3 class="font-bold text-gray-900">
                      {{ item.name }}
                    </h3>

                    <p class="text-sm text-gray-500 mt-1">
                      {{ item.brand }}
                    </p>
                  </div>
                </div>
              </td>

              <!-- Category -->
              <td class="px-6 py-5">
                <span
                  class="px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm"
                >
                  {{ item.category }}
                </span>
              </td>

              <!-- Price -->
              <td class="px-6 py-5">
                <span class="font-bold text-gray-900">
                  ${{ item.price.toLocaleString() }}
                </span>
              </td>

              <!-- Stock -->
              <td class="px-6 py-5">
                <div class="flex flex-col">
                  <span :class="[stockColor(item.stock), 'font-bold']">
                    {{ item.stock }}
                  </span>

                  <span class="text-xs text-gray-400">
                    {{ stockLabel(item.stock) }}
                  </span>
                </div>
              </td>

              <!-- Status -->
              <td class="px-6 py-5">
                <span
                  :class="[
                    statusClass(item.status),
                    'px-4 py-2 rounded-full text-sm font-semibold',
                  ]"
                >
                  {{ item.status }}
                </span>
              </td>

              <!-- Actions -->
              <td class="px-6 py-5">
                <div class="flex justify-center gap-3">
                  <!-- Edit -->
                  <button
                    @click="editProduct(item)"
                    class="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white hover:scale-110 hover:shadow-lg transition-all duration-300 flex items-center justify-center"
                  >
                    <i class="fa-solid fa-pen"></i>
                  </button>

                  <!-- Delete -->
                  <button
                    @click="deleteProduct(item.id)"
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
  </div>
  <!-- Pagination -->
  <div
    v-if="totalPages > 1"
    class="flex items-center justify-center gap-4 mt-0"
  >
    <!-- Previous -->
    <button
      @click="previousPage"
      :disabled="currentPage === 1"
      class="px-5 py-3 rounded-2xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      <i class="fa-solid fa-chevron-left mr-2"></i>
      Previous
    </button>

    <!-- Page Numbers -->
    <div class="flex gap-3">
      <button
        v-for="page in pageNumbers"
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

    <!-- Next -->
    <button
      @click="nextPage"
      :disabled="currentPage === totalPages"
      class="px-5 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      Next
      <i class="fa-solid fa-chevron-right ml-2"></i>
    </button>
  </div>
  <!-- ============================================================
     Edit Product Modal
============================================================ -->
  <div
    v-if="showEditModal"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
  >
    <div class="w-[600px] rounded-3xl bg-white p-8 shadow-2xl">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <h2 class="text-2xl font-bold text-gray-900">Edit Product</h2>

        <button
          @click="closeEditModal"
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <!-- Form -->
      <div class="space-y-5">
        <!-- Product Name -->
        <div>
          <label class="font-semibold text-gray-700"> Product Name </label>

          <input
            v-model="editForm.name"
            class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Brand -->
        <div>
          <label class="font-semibold text-gray-700"> Brand </label>

          <input
            v-model="editForm.brand"
            class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Category -->
        <div>
          <label class="font-semibold text-gray-700"> Category </label>

          <select
            v-model="editForm.category"
            class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3"
          >
            <option>Smartphones</option>
            <option>Accessories</option>
          </select>
        </div>

        <!-- Product Image -->
        <div>
          <label class="font-semibold text-gray-700"> Product Image </label>

          <div class="mt-3 flex items-center gap-5">
            <!-- Preview -->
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

            <!-- Upload -->
            <div class="flex-1">
              <input
                type="file"
                accept="image/*"
                @change="onImageChange"
                class="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white hover:file:bg-blue-700"
              />

              <p class="mt-2 text-xs text-gray-500">JPG, PNG or WEBP</p>
            </div>
          </div>
        </div>

        <!-- Price & Stock -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="font-semibold"> Price </label>

            <input
              type="number"
              v-model="editForm.price"
              class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3"
            />
          </div>

          <div>
            <label class="font-semibold"> Stock </label>

            <input
              type="number"
              v-model="editForm.stock"
              class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3"
            />
          </div>
        </div>

        <!-- Status -->
        <div>
          <label class="font-semibold"> Status </label>

          <select
            v-model="editForm.status"
            class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      <!-- Footer -->
      <div class="mt-8 flex justify-end gap-3">
        <button
          @click="closeEditModal"
          class="rounded-xl bg-gray-100 px-6 py-3 font-semibold hover:bg-gray-200"
        >
          Cancel
        </button>

        <button
          @click="updateProduct"
          class="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Save Changes
        </button>
      </div>
    </div>
  </div>
</template>
