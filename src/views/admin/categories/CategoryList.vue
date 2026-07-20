<script setup>
import { ref, onMounted } from 'vue';
import categoryService from '../../../services/categoryService';

const categories = ref([]);
const loading = ref(false);
const error = ref(null);

const showEditForm = ref(false);
const saving = ref(false);

const showDeleteConfirm = ref(false);
const categoryToDelete = ref(null);
const deleting = ref(false);

const editCategory = ref({
  id: null,
  name: '',
  status: true,
});

async function fetchCategories() {
  loading.value = true;
  error.value = null;
  try {
    const { data } = await categoryService.getAll();
    // Adjust this line if your API wraps the list, e.g. `data.data`
    categories.value = data.data ?? data;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to load categories';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchCategories);

const openEdit = (item) => {
  editCategory.value = {
    id: item.id,
    name: item.name,
    status: item.status === 'active', // convert 'active'/'inactive' string to boolean for the toggle UI
  };

  showEditForm.value = true;
};

async function saveCategory() {
  saving.value = true;
  try {
    const { data } = await categoryService.update(editCategory.value.id, {
      name: editCategory.value.name,
      status: editCategory.value.status ? 'active' : 'inactive',
    });

    const index = categories.value.findIndex(
      (item) => item.id === editCategory.value.id,
    );

    if (index !== -1) {
      // Use the server's response so slug/products/etc. stay in sync,
      // falling back to the local edit if the API returns nothing usable.
      categories.value[index] = { ...categories.value[index], ...(data.data ?? data ?? editCategory.value) };
    }

    showEditForm.value = false;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to save category';
  } finally {
    saving.value = false;
  }
}

function askDeleteCategory(item) {
  categoryToDelete.value = item;
  showDeleteConfirm.value = true;
}

async function confirmDeleteCategory() {
  if (!categoryToDelete.value) return;
  deleting.value = true;
  try {
    await categoryService.delete(categoryToDelete.value.id);
    categories.value = categories.value.filter(
      (item) => item.id !== categoryToDelete.value.id,
    );
    showDeleteConfirm.value = false;
    categoryToDelete.value = null;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to delete category';
  } finally {
    deleting.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f5f7fb] p-8">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-4xl font-bold text-slate-900">Categories</h1>

        <p class="text-slate-500 mt-1">Organise your product catalog</p>
      </div>

      <RouterLink
          to="/admin/categories-form"
          class="inline-flex items-center px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          <i class="fa-solid fa-plus mr-2 text-white"></i>
          <span class="text-white">Add Category</span>
        </RouterLink>
    </div>

    <p v-if="error" class="mb-4 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
      {{ error }}
    </p>

    <p v-if="loading" class="text-slate-500">Loading categories...</p>

    <!-- Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
      <!-- Card -->
      <div
        v-for="item in categories"
        :key="item.id"
        class="relative bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl duration-300 p-6"
      >
        <!-- Action Buttons -->
        <div class="absolute top-5 right-5 flex gap-2">
          <!-- Edit -->
          <button
            @click="openEdit(item)"
            class="w-10 h-10 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white transition-all duration-200 flex items-center justify-center"
          >
            <i class="fa-solid fa-pen-to-square"></i>
          </button>

          <!-- Delete -->
          <button
            class="w-10 h-10 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-all duration-200"
            @click="askDeleteCategory(item)"
          >
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>

        <!-- Icon -->
        <div
          class="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md bg-blue-600"
        >
          <i class="fa-solid fa-layer-group text-white text-2xl"></i>
        </div>

        <!-- Name -->
        <div class="mt-6">
          <h2 class="text-2xl font-bold text-slate-900">
            {{ item.name }}
          </h2>
        </div>

        <div class="border-t border-slate-200 my-6"></div>

        <div class="flex justify-between items-center">
          <span
            v-if="item.status === 'active'"
            class="px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold"
          >
            Active
          </span>

          <span
            v-else
            class="px-4 py-1 rounded-full bg-gray-100 text-gray-500 text-sm font-semibold"
          >
            Inactive
          </span>
        </div>
      </div>
    </div>

    <!-- Edit Category Modal (moved outside the v-for so it isn't duplicated per card) -->
    <div
      v-if="showEditForm"
      class="fixed inset-0 bg-black/20 flex items-center justify-center z-50"
    >
      <div class="bg-white w-112.5 rounded-3xl p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold">Edit Category</h2>

          <button
            @click="showEditForm = false"
            class="text-gray-500 hover:text-red-500"
          >
            <i class="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <label class="block mb-2 font-semibold"> Category Name </label>

        <input
          v-model="editCategory.name"
          class="w-full border rounded-xl px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <!-- Status Toggle -->
        <div class="flex justify-between items-center mb-6">
          <span class="font-semibold"> Status </span>

          <button
            @click="editCategory.status = !editCategory.status"
            class="w-14 h-7 rounded-full relative transition"
            :class="editCategory.status ? 'bg-blue-600' : 'bg-gray-300'"
          >
            <span
              class="absolute top-1 w-5 h-5 bg-white rounded-full transition"
              :class="editCategory.status ? 'left-8' : 'left-1'"
            ></span>
          </button>
        </div>

        <div class="flex gap-3">
          <button
            @click="showEditForm = false"
            class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition"
          >
            Cancel
          </button>

          <button
            @click="saveCategory"
            :disabled="saving"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
          >
            {{ saving ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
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

        <h2 class="text-xl font-bold text-slate-900">Delete Category?</h2>

        <p class="mt-2 text-slate-500">
          Are you sure you want to delete
          <span class="font-semibold text-slate-700">{{ categoryToDelete?.name }}</span>?
          This action cannot be undone.
        </p>

        <div class="mt-6 flex gap-3">
          <button
            @click="showDeleteConfirm = false; categoryToDelete = null"
            :disabled="deleting"
            class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            @click="confirmDeleteCategory"
            :disabled="deleting"
            class="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
          >
            {{ deleting ? 'Deleting...' : 'Delete' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
button {
  transition: all 0.25s ease;
}
</style>