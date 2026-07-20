<template>
  <header class="flex items-center justify-between border-b border-slate-100 bg-white px-8 py-4">
    <!-- breadcrumb -->
    <nav class="flex items-center gap-1.5 text-sm">
      <template v-for="(crumb, i) in crumbs" :key="i">
        <span :class="i === crumbs.length - 1 ? 'font-semibold text-slate-900' : 'text-slate-400'">
          {{ crumb }}
        </span>
        <svg
          v-if="i < crumbs.length - 1"
          class="h-3.5 w-3.5 text-slate-300"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </template>
    </nav>

    <div class="flex items-center gap-4">
      <!-- dark mode toggle -->
      <button
        type="button"
        class="rounded-full p-2 text-slate-500 hover:bg-slate-100"
        title="Toggle dark mode"
        @click="$emit('toggle-theme')"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none">
          <path
            d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <!-- notifications -->
      <button
        type="button"
        class="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
        title="Notifications"
        @click="$emit('open-notifications')"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none">
          <path
            d="M6 8a6 6 0 1112 0c0 4 1.5 5.5 1.5 5.5H4.5S6 12 6 8z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path d="M9.5 16.5a2.5 2.5 0 005 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span v-if="hasNotifications" class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
      </button>

      <!-- account -->
      <div class="flex items-center gap-2.5">
        <div class="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
          {{ initials }}
        </div>
        <span class="text-sm font-semibold text-slate-800">{{ userName }}</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  crumbs: { type: Array, default: () => ['Dashboard'] },
  // Pass the logged-in admin's name in from your auth store, e.g.
  // <AdminTopbar :user-name="adminAuth.user?.name" />
  userName: { type: String, default: 'Admin' },
  hasNotifications: { type: Boolean, default: false },
})

defineEmits(['toggle-theme', 'open-notifications'])

const initials = computed(() =>
  props.userName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
)
</script>