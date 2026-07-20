<script setup>
import { ref, onMounted } from 'vue';
import { userService } from '../../../services/userService';


const users = ref([]);
const loading = ref(false);
const error = ref(null);

const search = ref('');
const roleFilter = ref('');

const currentPage = ref(1);
const lastPage = ref(1);

async function fetchUsers() {
  loading.value = true;
  error.value = null;
  try {
    const { data } = await userService.getUsers({
      per_page: 15,
      page: currentPage.value,
      ...(search.value ? { search: search.value } : {}),
      ...(roleFilter.value ? { role: roleFilter.value } : {}),
    });
    const paginator = data.data ?? data;
    users.value = paginator.data ?? paginator;
    lastPage.value = paginator.last_page ?? 1;
  } catch (err) {
    error.value = err.response?.data?.error || err.response?.data?.message || 'Failed to load users';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchUsers);

let searchTimeout = null;
function onSearchInput() {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    currentPage.value = 1;
    fetchUsers();
  }, 400);
}

function onRoleChange() {
  currentPage.value = 1;
  fetchUsers();
}

function goToPage(page) {
  currentPage.value = page;
  fetchUsers();
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
</script>

<template>
  <div class="min-h-screen bg-[#f5f7fb] p-6 lg:p-8">
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-gray-900">Users</h1>
      <p class="text-slate-500 mt-1">Manage customer and admin accounts</p>
    </div>

    <p v-if="error" class="mb-6 rounded-xl bg-red-50 px-4 py-3 text-red-600 font-semibold">
      {{ error }}
    </p>

    <!-- Search + Filters -->
    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-8">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div class="relative w-full lg:max-w-md">
          <i class="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            v-model="search"
            @input="onSearchInput"
            type="text"
            placeholder="Search by name or email..."
            class="w-full pl-12 pr-5 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <select
          v-model="roleFilter"
          @change="onRoleChange"
          class="px-5 py-3 rounded-2xl font-medium bg-gray-100 text-gray-700 border-0"
        >
          <option value="">All Roles</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </div>

    <p v-if="loading" class="text-slate-500">Loading users...</p>

    <div v-else class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr class="text-left text-sm text-gray-500 uppercase">
              <th class="px-6 py-5">Name</th>
              <th class="px-6 py-5">Email</th>
              <th class="px-6 py-5">Role</th>
              <th class="px-6 py-5">Joined</th>
              <th class="px-6 py-5 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="item in users"
              :key="item.id"
              class="border-b last:border-0 border-gray-100 hover:bg-gray-50 transition-all duration-300"
            >
              <td class="px-6 py-5">
                <div class="flex items-center gap-3">
                  <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                    {{ item.name?.charAt(0)?.toUpperCase() }}
                  </div>
                  <h3 class="font-bold text-gray-900">{{ item.name }}</h3>
                </div>
              </td>

              <td class="px-6 py-5 text-slate-600">{{ item.email }}</td>

              <td class="px-6 py-5">
                <span
                  :class="item.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-50 text-blue-700'"
                  class="px-4 py-2 rounded-full text-sm font-semibold capitalize"
                >
                  {{ item.role }}
                </span>
              </td>

              <td class="px-6 py-5 text-slate-500">{{ formatDate(item.created_at) }}</td>

              <td class="px-6 py-5">
                <div class="flex justify-center">
                  <RouterLink
                    :to="`/admin/users/${item.id}`"
                    class="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center"
                  >
                    <i class="fa-solid fa-eye"></i>
                  </RouterLink>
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
  </div>
</template>