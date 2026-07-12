<script setup>
import { RouterLink } from 'vue-router';

const menus = [
  {
    name: 'Dashboard',
    icon: 'fa-solid fa-table-columns',
    to: '/admin',
  },
  {
    name: 'Products',
    icon: 'fa-solid fa-cube',
    to: '/admin/products',
  },
  {
    name: 'Categories',
    icon: 'fa-solid fa-tags',
    to: '/admin/category',
  },
  {
    name: 'Orders',
    icon: 'fa-solid fa-cart-shopping',
    to: '/admin/orders',

    badgeColor: 'blue',
  },
  {
    name: 'Users',
    icon: 'fa-solid fa-users',
    to: '/admin/users',
  },
  {
    name: 'Inventory',
    icon: 'fa-regular fa-clipboard',
    to: '/admin/inventory',
    badgeColor: 'orange',
  },
  {
    name: 'Banner Manager',
    icon: 'fa-regular fa-image',
    to: '/admin/banner',
  },
  {
    name: 'Site Settings',
    icon: 'fa-solid fa-gear',
    to: '/admin/settings',
  },
];
</script>

<template>
  <aside
    class="w-[280px] min-h-screen bg-white border-r border-gray-200 flex flex-col justify-between"
  >
    <!-- Logo -->
    <div>
      <div class="px-6 py-7 border-b border-gray-200">
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-md"
          >
            <i class="fa-solid fa-mobile-screen text-lg"></i>
          </div>

          <div>
            <h2 class="text-2xl font-bold text-gray-900">PhoneShop</h2>
            <p class="text-sm text-gray-500">Admin Console</p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="px-6 py-6">
        <p
          class="mb-5 text-xs font-bold uppercase tracking-widest text-gray-400"
        >
          Navigation
        </p>

        <nav class="space-y-2">
          <RouterLink
            v-for="menu in menus"
            :key="menu.name"
            :to="menu.to"
            custom
            v-slot="{ navigate, isExactActive }"
          >
            <a
              @click="navigate"
              class="group flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-200 cursor-pointer"
              :class="
                isExactActive
                  ? 'bg-blue-500 text-whit shshadow-lg'
                  : 'text-gray-600 hover:bg-blue-200 hover:text-blue-600'
              "
            >
              <div class="flex items-center gap-4">
                <i
                  :class="[
                    menu.icon,
                    'w-5 text-center transition-colors',
                    isExactActive
                      ? 'text-white'
                      : 'text-gray-500 group-hover:text-blue-600',
                  ]"
                ></i>

                <span
        :class="[
          'font-medium',
          isExactActive ? 'text-white' : 'text-gray-600 group-hover:text-blue-600'
        ]"
      >
        {{ menu.name }}
      </span>
              </div>
            </a>
          </RouterLink>
        </nav>
      </div>
    </div>

    <!-- Bottom -->
    <div class="border-t border-gray-200 p-6">
      <div class="mb-5 flex items-center gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white"
        >
          <i class="fa-solid fa-circle-user text-lg"></i>
        </div>

        <div>
          <p class="font-semibold text-gray-900">Admin</p>
          <p class="text-sm text-gray-500">Administrator</p>
        </div>
      </div>

      <button
        class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-gray-600 transition-all hover:bg-red-50 hover:text-red-600"
      >
        <i class="fa-solid fa-right-from-bracket"></i>
        <span class="font-medium">Sign Out</span>
      </button>
    </div>
  </aside>
</template>
