<script setup>
import { RouterLink } from 'vue-router'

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
]
</script>

<template>
  <aside
    class="w-[280px] h-screen bg-white border-r border-gray-200 flex flex-col justify-between"
  >
    <!-- Logo -->
    <div>
      <div class="px-5 py-3 border-b border-gray-200">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center"
          >
            <i class="fa-solid fa-mobile-screen text-white text-base"></i>
          </div>

          <div>
            <h2 class="text-2xl font-semibold text-gray-900 leading-none">
              PhoneShop
            </h2>

            <p class="mt-1 text-xs text-gray-500">
              Admin Console
            </p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="px-4 py-5">
        <p
          class="px-2 mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400"
        >
          Navigation
        </p>

        <nav class="space-y-1">
          <RouterLink
            v-for="menu in menus"
            :key="menu.name"
            :to="menu.to"
            custom
            v-slot="{ navigate, isExactActive }"
          >
            <a
              @click="navigate"
              class="group flex items-center gap-3 rounded-xl px-4 py-2.5 transition-all duration-200 cursor-pointer"
              :class="
                isExactActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              "
            >
              <i
                :class="[
                  menu.icon,
                  'w-5 text-center text-[15px]',
                  isExactActive
                    ? 'text-white'
                    : 'text-gray-500 group-hover:text-blue-600',
                ]"
              ></i>

              <span
                class="text-[15px] font-medium"
                :class="
                  isExactActive
                    ? 'text-white'
                    : 'text-gray-600 group-hover:text-blue-600'
                "
              >
                {{ menu.name }}
              </span>
            </a>
          </RouterLink>
        </nav>
      </div>
    </div>

    <!-- Bottom -->
    <div class="border-t border-gray-200 p-5">
      <div class="flex items-center gap-3 mb-2">
        <div
          class="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white"
        >
          <i class="fa-solid fa-user text-sm"></i>
        </div>

        <div>
          <p class="text-sm font-semibold text-gray-900">
            Admin
          </p>

          <p class="text-xs text-gray-500">
            Administrator
          </p>
        </div>
      </div>

      <button
        class="w-full flex items-center gap-3 rounded-lg px-3 py-1 text-gray-600 transition hover:bg-gray-100 hover:text-red-500"
      >
        <i class="fa-solid fa-right-from-bracket text-sm"></i>

        <span class="text-sm font-medium">
          Sign Out
        </span>
      </button>
    </div>
  </aside>
</template>