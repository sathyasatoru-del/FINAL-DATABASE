<script setup>
import { ref } from 'vue';

const categories = ref([
  {
    id: 1,
    name: 'Smartphones',
    products: 124,
    status: true,
    color: 'bg-blue-500',
  },
  {
    id: 2,
    name: 'Accessories',
    products: 67,
    status: true,
    color: 'bg-violet-500',
  },
  {
    id: 3,
    name: 'Tablets',
    products: 23,
    status: true,
    color: 'bg-teal-500',
  },
  {
    id: 4,
    name: 'Wearables',
    products: 18,
    status: true,
    color: 'bg-orange-500',
  },
  {
    id: 5,
    name: 'Cases & Covers',
    products: 89,
    status: true,
    color: 'bg-pink-500',
  },
  {
    id: 6,
    name: 'Chargers',
    products: 34,
    status: false,
    color: 'bg-slate-500',
  },
]);

const showEditForm = ref(false);

const editCategory = ref({
  id: null,
  name: '',
  status: true,
});

const openEdit = (item) => {
  editCategory.value = {
    id: item.id,
    name: item.name,
    status: item.status,
  };

  showEditForm.value = true;
};

const saveCategory = () => {
  const index = categories.value.findIndex(
    (item) => item.id === editCategory.value.id,
  );

  if (index !== -1) {
    categories.value[index].name = editCategory.value.name;
    categories.value[index].status = editCategory.value.status;
  }

  showEditForm.value = false;
};

const deleteCategory = (id) => {
  categories.value = categories.value.filter((item) => item.id !== id);
};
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
        class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-lg duration-300"
      >
        <div class="text-white">
          <i class="fa-solid fa-plus"></i>
          Add Category
        </div>
      </RouterLink>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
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

          <!-- Edit Category Modal -->
          <div
            v-if="showEditForm"
            class="fixed inset-0 bg-black/20 flex items-center justify-center z-50"
          >
            <div class="bg-white w-[450px] rounded-3xl p-6">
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
                  class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>

          <!-- Delete -->
          <button
            class="w-10 h-10 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-all duration-200"
            @click="deleteCategory(item.id)"
          >
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>

        <!-- Icon -->
        <div
          :class="[item.color]"
          class="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
        >
          <i class="fa-solid fa-tag text-white text-2xl"></i>
        </div>

        <!-- Name -->
        <div class="mt-6">
          <h2 class="text-2xl font-bold text-slate-900">
            {{ item.name }}
          </h2>

          <p class="text-slate-500 mt-1">{{ item.products }} products</p>
        </div>

        <div class="border-t border-slate-200 my-6"></div>

        <div class="flex justify-between items-center">
          <span
            v-if="item.status"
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

          <span class="text-slate-500 font-mono text-sm">
            {{ item.slug }}
          </span>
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
