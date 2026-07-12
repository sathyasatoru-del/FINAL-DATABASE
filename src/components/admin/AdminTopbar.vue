<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header
    class="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8"
  >
    <!-- Left -->
    <div class="flex items-center gap-2 text-sm">
      <RouterLink
        to="/admin"
        class="text-gray-500 hover:text-blue-600 transition"
      >
        Dashboard
      </RouterLink>

      <i class="fa-solid fa-chevron-right text-xs text-gray-400"></i>

      <span class="font-semibold text-gray-900">
        Dashboard
      </span>
    </div>

    <!-- Right -->
    <div class="flex items-center gap-6">

      <!-- Search -->
      <div class="relative">
        <i
          class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        ></i>

        <input
          type="text"
          placeholder="Search anything..."
          class="w-80 h-11 rounded-full border border-gray-200 bg-gray-50 pl-11 pr-5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
        />
      </div>

      <!-- Dark Mode -->
      <button
        class="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
      >
        <i class="fa-regular fa-moon text-gray-600 text-lg"></i>
      </button>

      <!-- Notification -->
      <button
        class="relative w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
      >
        <i class="fa-regular fa-bell text-gray-600 text-lg"></i>

        <span
          class="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white"
        ></span>
      </button>

      <!-- Profile -->
      <button class="flex items-center gap-3">
        <div
          class="w-11 h-11 rounded-full bg-blue-600 text-white font-semibold flex items-center justify-center"
        >
          JW
        </div>

        <span class="font-semibold text-gray-800">
          James Wilson
        </span>

        <i class="fa-solid fa-chevron-down text-xs text-gray-500"></i>
      </button>

    </div>
  </header>
</template>