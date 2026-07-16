<script setup>
import { reactive, ref } from 'vue';
import { RouterLink } from 'vue-router';

const imageInput = ref(null);

const product = reactive({
  name: '',
  brand: '',
  category: '',
  price: '',
  stock: '',
  sku: '',
  status: 'Active',
  description: '',
  image: '',
});

const categories = ['Accessories'];

const uploadImage = (event) => {
  const file = event.target.files[0];

  if (!file) return;

  product.image = URL.createObjectURL(file);
};

const removeImage = () => {
  product.image = '';

  if (imageInput.value) {
    imageInput.value.value = '';
  }
};

const saveProduct = () => {
  console.log(product);

  alert('Product saved successfully!');
};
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
          class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition"
        >
          <i class="fa-solid fa-save mr-2"></i>

          Save Product
        </button>
      </div>
    </div>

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
              v-if="!product.image"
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
              <img :src="product.image" class="w-full h-[420px] object-cover" />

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
                placeholder="Model"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <!-- Brand -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Brand
              </label>

              <input
                v-model="product.brand"
                type="text"
                placeholder="------"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Category -->

            <div>
              <label class="block font-semibold text-slate-700 mb-2">
                Category
              </label>

              <select
                v-model="product.category"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">SmartPhone</option>
                <option v-for="item in categories" :key="item">
                  {{ item }}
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
                placeholder="1199"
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
                placeholder="45"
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
                placeholder="IPH15PM-001"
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
                <option>Active</option>

                <option>Inactive</option>
              </select>
            </div>

            <!-- Description -->

            <div class="md:col-span-2">
              <label class="block font-semibold text-slate-700 mb-2">
                Description
              </label>

              <textarea
                v-model="product.description"
                rows="6"
                placeholder="Write product description..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              ></textarea>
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

          <!-- Brand -->

          <div class="p-5 rounded-2xl bg-slate-50">
            <p class="text-sm text-slate-500">Brand</p>

            <h3 class="font-bold mt-2">
              {{ product.brand || '-' }}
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
          class="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition"
        >
          <i class="fa-solid fa-check mr-2"></i>

          Create Product
        </button>
      </div>
    </form>
  </div>
</template>
