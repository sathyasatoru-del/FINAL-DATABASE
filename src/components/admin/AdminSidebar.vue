<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()

async function handleLogout() {
  await auth.logout()
  router.push('/login')
}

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
    class="fixed top-0 left-0 w-[280px] h-screen bg-white border-r border-gray-200 flex flex-col"
  >
    <!-- Logo -->
    <div class="border-b border-gray-200 px-5 py-4">
      <div class="flex items-center gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600"
        >
          <i class="fa-solid fa-mobile-screen text-white"></i>
        </div>

        <div>
          <h2 class="text-xl font-bold text-gray-900">
            PhoneShop
          </h2>
          <p class="text-xs text-gray-500">
            Admin Console
          </p>
        </div>
      </div>
    </div>

    <!-- Menu -->
    <div class="flex-1 overflow-y-auto px-4 py-5">
      <p class="mb-4 px-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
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
            class="group flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all"
            :class="
              isExactActive
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            "
          >
            <i
              :class="[
                menu.icon,
                'w-5 text-center',
                isExactActive
                  ? 'text-white'
                  : 'text-gray-500 group-hover:text-blue-600',
              ]"
            ></i>

            <span
              :class="
                isExactActive
                  ? 'text-white'
                  : 'group-hover:text-blue-600'
              "
            >
              {{ menu.name }}
            </span>
          </a>
        </RouterLink>
      </nav>
    </div>

    <!-- Footer -->
    <div class="border-t border-gray-200 p-5">
      <div class="mb-3 flex items-center gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white"
        >
          <i class="fa-solid fa-user"></i>
        </div>

        <div>
          <p class="font-semibold">
            {{ auth.user?.name || 'Admin' }}
          </p>
          <p class="text-xs text-gray-500">
            {{ auth.user?.email || 'Administrator' }}
          </p>
        </div>
      </div>

      <button
        @click="handleLogout"
        class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-gray-600 transition hover:bg-gray-100 hover:text-red-500"
      >
        <i class="fa-solid fa-right-from-bracket"></i>
        <span>Sign Out</span>
      </button>
    </div>
  </aside>
</template>