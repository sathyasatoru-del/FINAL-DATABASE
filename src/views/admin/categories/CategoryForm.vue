<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import categoryService from '../../../services/categoryService';

const router = useRouter();

const category = ref({
  name: '',
  status: true,
});

const saving = ref(false);
const error = ref(null);

async function submitCategory() {
  saving.value = true;
  error.value = null;
  try {
    await categoryService.create({
      name: category.value.name,
      status: category.value.status ? 'active' : 'inactive',
    });
    router.push('/admin/category');
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to create category';
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-6 md:p-10">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
    >
      <div>
        <h1 class="text-3xl font-bold text-[#011837]">Add Category</h1>

        <p class="text-gray-500 mt-2">Create a new product category</p>
      </div>

      <RouterLink
        to="/admin/category"
        class="flex items-center gap-2 px-5 py-3 rounded-xl bg-white shadow hover:bg-gray-100 transition font-semibold"
      >
        <i class="fa-solid fa-arrow-left"></i>
        Back
      </RouterLink>
    </div>

    <!-- Form Card -->
    <div class="bg-white rounded-3xl shadow-xl p-6 md:p-8 max-w-4xl mx-auto">
      <p v-if="error" class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
        {{ error }}
      </p>

      <form @submit.prevent="submitCategory" class="space-y-7">
        <!-- Category Name -->
        <div>
          <label class="block font-semibold mb-2"> Category Name </label>

          <div class="relative">
            <i class="fa-solid fa-tag absolute left-4 top-4 text-gray-400"></i>

            <input
              v-model="category.name"
              type="text"
              required
              placeholder="Enter category name"
              class="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </div>

        <!-- Status -->
        <div
          class="flex items-center justify-between bg-gray-50 rounded-2xl p-5"
        >
          <div>
            <h3 class="font-semibold text-lg">Status</h3>

            <p class="text-sm text-gray-500">Enable or disable this category</p>
          </div>

          <label class="relative inline-flex cursor-pointer">
            <input
              type="checkbox"
              v-model="category.status"
              class="sr-only peer"
            />

            <div
              class="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition"
            ></div>

            <div
              class="absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition peer-checked:translate-x-7"
            ></div>
          </label>
        </div>

        <!-- Buttons -->
        <div class="flex justify-end gap-4 pt-4">
          <RouterLink
            to="/admin/category"
            class="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 font-semibold transition"
          >
            Cancel
          </RouterLink>

          <button
            type="submit"
            :disabled="saving"
            class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition disabled:opacity-60"
          >
            <i class="fa-solid fa-save mr-2"></i>

            {{ saving ? 'Saving...' : 'Save Category' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>