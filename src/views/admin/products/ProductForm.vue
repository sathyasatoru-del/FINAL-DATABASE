<script setup>
import { reactive, ref, onMounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { productService } from '../../../services/productService';

const router = useRouter();
const imageInput = ref(null);

const categories = ref([]);
const loadingCategories = ref(false);
const saving = ref(false);
const error = ref(null);

// Fields match ProductController@store validation exactly:
// category_id, name, price, status, image, sku, stock, incoming, min_threshold.
// (No brand/description fields — the backend doesn't accept or store them.)
const product = reactive({
  category_id: '',
  name: '',
  price: '',
  status: true, // boolean in the UI, converted to 'active'/'inactive' on submit
  image: null,
  sku: '',
  stock: '',
  incoming: '',
  min_threshold: '',
});

const imagePreview = ref('');
 

async function fetchCategories() {
  loadingCategories.value = true;
  try {
    const { data } = await productService.getCategories({ active_only: 1 });
    categories.value = data.data ?? data;
  } catch (err) {
    error.value = 'Failed to load categories';
  } finally {
    loadingCategories.value = false;
  }
}

onMounted(fetchCategories);

const uploadImage = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  product.image = file;
  imagePreview.value = URL.createObjectURL(file);
};

const removeImage = () => {
  product.image = null;
  imagePreview.value = '';

  if (imageInput.value) {
    imageInput.value.value = '';
  }
};

async function saveProduct() {
  saving.value = true;
  error.value = null;
  try {
    await productService.createProduct({
      category_id: product.category_id,
      name: product.name,
      price: product.price,
      status: product.status ? 'active' : 'inactive',
      image: product.image,
      sku: product.sku,
      stock: product.stock,
      incoming: product.incoming,
      min_threshold: product.min_threshold,
    });
    router.push('/admin/products');
  } catch (err) {
    const data = err.response?.data;
    // Laravel validation errors come back as an object of field -> [messages]
    if (data?.error && typeof data.error === 'object') {
      error.value = Object.values(data.error).flat().join(' ');
    } else {
      error.value = data?.error || data?.message || 'Failed to create product';
    }
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-100 p-8">
    <!-- ================= HEADER ================= -->

    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-4xl font-bold text-slate-800">Create Product</h1>

        <p class="text-slate-500 mt-2">
          Add a new product to your store inventory
        </p>
      </div>

      <div class="flex gap-3">
        <RouterLink
          to="/admin/products"
          class="px-6 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition"
        >
          <i class="fa-solid fa-arrow-left mr-2"></i>

          Back
        </RouterLink>

        <button
          @click="saveProduct"
          :disabled="saving"
          class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition disabled:opacity-60"
        >
          <i class="fa-solid fa-save mr-2"></i>

          {{ saving ? 'Saving...' : 'Save Product' }}
        </button>
      </div>
    </div>

    <p v-if="error" class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
      {{ error }}
    </p>

    <!-- ================= MAIN CARD ================= -->

    <form
      @submit.prevent="saveProduct"
      class="bg-white rounded-3xl shadow-xl p-8"
    >
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- ================= IMAGE AREA ================= -->

        <div class="lg:col-span-1">
          <div
            class="border-2 border-dashed border-slate-300 rounded-3xl overflow-hidden bg-slate-50"
          >
            <!-- Empty -->

            <div
              v-if="!imagePreview"
              class="h-[420px] flex flex-col items-center justify-center text-center p-6"
            >
              <i
                class="fa-solid fa-cloud-arrow-up text-6xl text-blue-500 mb-5"
              ></i>

              <h3 class="text-xl font-bold text-slate-700">
                Upload Product Image
              </h3>

              <p class="text-slate-500 mt-2 mb-6">PNG, JPG or WEBP</p>

              <input
                ref="imageInput"
                id="imageUpload"
                type="file"
                accept="image/*"
                class="hidden"
                @change="uploadImage"
              />

              <label
                for="imageUpload"
                class="cursor-pointer px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Choose Image
              </label>
            </div>

            <!-- Preview -->

            <div v-else class="relative">
              <img :src="imagePreview" class="w-full h-[420px] object-cover" />

              <button
                type="button"
                @click="removeImage"
                class="absolute top-4 right-4 w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white"
              >
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>

          <!-- Image Info -->

          <div class="mt-5 p-5 rounded-2xl bg-slate-50">
            <h3 class="font-bold text-slate-700">Product Image</h3>

            <p class="text-sm text-slate-500 mt-2">
              Recommended size 1000x1000px
            </p>
          </div>
        </div>

        <!-- ================= PRODUCT FORM ================= -->

        <div class="lg:col-span-2">
          <h2 class="text-2xl font-bold text-slate-800 mb-6">
            Product Information
          </h2>

          <div class="grid md:grid-cols-2 gap-6">
            <!-- Product Name -->

            <div class="md:col-span-2">
              <label class="block font-semibold text-slate-700 mb-2">
                Product Name
              </label>

              <input
                v-model="product.name"
                type="text"
                required
                placeholder="Model"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Category -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Category
              </label>

              <select
                v-model="product.category_id"
                required
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="" disabled>
                  {{ loadingCategories ? 'Loading...' : 'Select category' }}
                </option>
                <option v-for="item in categories" :key="item.id" :value="item.id">
                  {{ item.name }}
                </option>
              </select>
            </div>

            <!-- Price -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Price ($)
              </label>

              <input
                v-model="product.price"
                type="number"
                step="0.01"
                min="0"
                required
                placeholder="1199"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- SKU -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                SKU
              </label>

              <input
                v-model="product.sku"
                type="text"
                required
                placeholder="IPH15PM-001"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Stock -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Stock
              </label>

              <input
                v-model="product.stock"
                type="number"
                min="0"
                required
                placeholder="45"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Incoming -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Incoming Stock
              </label>

              <input
                v-model="product.incoming"
                type="number"
                min="0"
                placeholder="0"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Min Threshold -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Low Stock Threshold
              </label>

              <input
                v-model="product.min_threshold"
                type="number"
                min="0"
                placeholder="5"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Status -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Status
              </label>

              <select
                v-model="product.status"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option :value="true">Active</option>
                <option :value="false">Inactive</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- ================= PREVIEW SECTION ================= -->

      <div class="mt-10 border-t pt-8">
        <h2 class="text-2xl font-bold text-slate-800 mb-6">Product Preview</h2>

        <div class="grid md:grid-cols-4 gap-5">
          <!-- Name -->

          <div class="p-5 rounded-2xl bg-slate-50">
            <p class="text-sm text-slate-500">Product</p>

            <h3 class="font-bold mt-2 truncate">
              {{ product.name || '-' }}
            </h3>
          </div>

          <!-- SKU -->

          <div class="p-5 rounded-2xl bg-slate-50">
            <p class="text-sm text-slate-500">SKU</p>

            <h3 class="font-bold mt-2">
              {{ product.sku || '-' }}
            </h3>
          </div>

          <!-- Price -->

          <div class="p-5 rounded-2xl bg-slate-50">
            <p class="text-sm text-slate-500">Price</p>

            <h3 class="font-bold text-blue-600 mt-2">
              ${{ product.price || 0 }}
            </h3>
          </div>

          <!-- Stock -->

          <div class="p-5 rounded-2xl bg-slate-50">
            <p class="text-sm text-slate-500">Stock</p>

            <h3 class="font-bold mt-2">
              {{ product.stock || 0 }}
            </h3>
          </div>
        </div>
      </div>

      <!-- ================= FOOTER ACTION ================= -->

      <div class="mt-8 flex justify-end gap-4">
        <RouterLink
          to="/admin/products"
          class="px-8 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 transition font-semibold"
        >
          Cancel
        </RouterLink>

        <button
          type="submit"
          :disabled="saving"
          class="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition disabled:opacity-60"
        >
          <i class="fa-solid fa-check mr-2"></i>

          {{ saving ? 'Saving...' : 'Create Product' }}
        </button>
      </div>
    </form>
  </div>
</template>