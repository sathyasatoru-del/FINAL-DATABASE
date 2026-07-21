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
    categories.value = data.data ?? data;
  } catch (err) {
    error.value =
      err.response?.data?.error ||
      err.response?.data?.message ||
      'Failed to load categories';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchCategories);

// Category Icon
function getCategoryIcon(name) {
  const icons = {
    phone: {
      icon: 'fa-mobile-screen-button',
      color: 'bg-blue-600',
    },

    laptop: {
      icon: 'fa-laptop',
      color: 'bg-purple-600',
    },

    computer: {
      icon: 'fa-desktop',
      color: 'bg-indigo-600',
    },

    tablet: {
      icon: 'fa-tablet-screen-button',
      color: 'bg-cyan-600',
    },

    accessory: {
      icon: 'fa-headphones',
      color: 'bg-pink-600',
    },

    watch: {
      icon: 'fa-clock',
      color: 'bg-orange-600',
    },

    camera: {
      icon: 'fa-camera',
      color: 'bg-red-600',
    },

    default: {
      icon: 'fa-layer-group',
      color: 'bg-slate-600',
    },
  };

  const key = name?.toLowerCase();

  const found = Object.keys(icons).find((item) => key?.includes(item));

  return icons[found] || icons.default;
}

function openEdit(item) {
  editCategory.value = {
    id: item.id,
    name: item.name,
    status: item.status === 'active',
  };

  showEditForm.value = true;
}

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
      categories.value[index] = {
        ...categories.value[index],
        ...(data.data ?? data),
      };
    }

    showEditForm.value = false;
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to save category';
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
    error.value = err.response?.data?.message || 'Failed to delete category';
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

        <p class="text-slate-500 mt-2">Organise your product catalog</p>
      </div>

      <RouterLink
        to="/admin/categories-form"
        class="inline-flex items-center px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:scale-105 transition"
      >
        <i class="fa-solid fa-plus mr-2 text-white"></i>

        <span class="text-white">Add Category</span>
      </RouterLink>
    </div>

    <p
      v-if="error"
      class="mb-5 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold"
    >
      {{ error }}
    </p>

    <p v-if="loading" class="text-slate-500">Loading categories...</p>

    <!-- Category Cards -->

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
      <div
        v-for="item in categories"
        :key="item.id"
        class="group relative bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-7 overflow-hidden"
      >
        <!-- Actions -->

        <div
          class="absolute top-5 right-5 flex gap-2 opacity-0 group-hover:opacity-100 transition"
        >
          <button
            @click="openEdit(item)"
            class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition"
          >
            <i class="fa-solid fa-pen"></i>
          </button>

          <button
            @click="askDeleteCategory(item)"
            class="w-10 h-10 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
          >
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
        <!-- Icon -->

        <div
          class="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
          :class="getCategoryIcon(item.name).color"
        >
          <i
            class="fa-solid text-white text-2xl"
            :class="getCategoryIcon(item.name).icon"
          ></i>
        </div>

        <!-- Category Info -->

        <div class="mt-6">
          <h2 class="text-xl font-bold text-slate-900">
            {{ item.name }}
          </h2>

          <p class="text-sm text-slate-500 mt-1">Product Category</p>
        </div>

        <div class="border-t border-slate-200 my-6"></div>

        <!-- Status -->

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

    <!-- ================= EDIT MODAL ================= -->

    <div
      v-if="showEditForm"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div class="bg-white w-[450px] rounded-3xl p-7 shadow-2xl">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-slate-900">Edit Category</h2>

          <button
            @click="showEditForm = false"
            class="text-slate-400 hover:text-red-500 transition"
          >
            <i class="fa-solid fa-xmark text-xl"> </i>
          </button>
        </div>

        <label class="font-semibold text-slate-700"> Category Name </label>

        <input
          v-model="editCategory.name"
          class="mt-2 w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <!-- Status Toggle -->

        <div class="flex justify-between items-center mt-6 mb-7">
          <span class="font-semibold text-slate-700"> Status </span>

          <button
            @click="editCategory.status = !editCategory.status"
            class="w-14 h-7 rounded-full relative transition"
            :class="editCategory.status ? 'bg-blue-600' : 'bg-gray-300'"
          >
            <span
              class="absolute top-1 w-5 h-5 bg-white rounded-full transition"
              :class="editCategory.status ? 'left-8' : 'left-1'"
            >
            </span>
          </button>
        </div>

        <div class="flex gap-3">
          <button
            @click="showEditForm = false"
            class="w-full py-3 rounded-xl bg-gray-100 hover:bg-gray-200 font-semibold text-slate-700"
          >
            Cancel
          </button>

          <button
            @click="saveCategory"
            :disabled="saving"
            class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold disabled:opacity-60"
          >
            {{ saving ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <!-- ================= DELETE MODAL ================= -->

    <div
      v-if="showDeleteConfirm"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div class="bg-white w-[400px] rounded-3xl p-7 text-center shadow-2xl">
        <div
          class="mx-auto w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-5"
        >
          <i class="fa-solid fa-triangle-exclamation text-red-600 text-2xl">
          </i>
        </div>

        <h2 class="text-xl font-bold text-slate-900">Delete Category?</h2>

        <p class="text-slate-500 mt-3">
          Are you sure you want to delete

          <span class="font-semibold text-slate-700">
            {{ categoryToDelete?.name }}
          </span>

          ?
        </p>

        <div class="flex gap-3 mt-7">
          <button
            @click="
              showDeleteConfirm = false;
              categoryToDelete = null;
            "
            class="w-full py-3 rounded-xl bg-gray-100 hover:bg-gray-200 font-semibold"
          >
            Cancel
          </button>

          <button
            @click="confirmDeleteCategory"
            :disabled="deleting"
            class="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold disabled:opacity-60"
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
