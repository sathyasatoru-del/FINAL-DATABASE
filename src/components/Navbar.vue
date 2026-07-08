<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useThemeStore } from '../stores/theme'

const cartStore = useCartStore()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const isMenuOpen = ref(false)

const links = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function navLinkClass(isActive) {
  return [
    'rounded-lg px-3.5 py-2 text-sm font-semibold transition',
    isActive
      ? 'bg-[#16477d] text-white shadow-sm ring-1 ring-[#7dd3fc]/35 hover:bg-[#1d5a99]'
      : 'text-white/75 hover:bg-[#123e72] hover:text-white',
  ]
}

function mobileLinkClass(isActive) {
  return [
    'rounded-lg px-4 py-3 text-sm font-semibold transition',
    isActive
      ? 'bg-[#16477d] text-white ring-1 ring-[#7dd3fc]/35'
      : 'text-white/75 hover:bg-[#123e72] hover:text-white',
  ]
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-[#061a33]/95 text-white shadow-lg shadow-slate-950/15 backdrop-blur">
    <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
      <RouterLink to="/" class="flex min-w-0 items-center gap-3" @click="isMenuOpen = false">
        <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white text-sm font-black text-[#071f43] shadow-sm">
          PS
        </span>
        <span class="min-w-0">
          <span class="block truncate text-lg font-bold leading-tight tracking-normal">Phone Shop</span>
          <span class="hidden text-xs font-medium text-white/50 sm:block">Smartphones and accessories</span>
        </span>
      </RouterLink>

      <div class="hidden rounded-xl border border-white/10 bg-white/10 p-1 md:flex md:items-center md:gap-1">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          custom
          v-slot="{ href, navigate, isActive }"
        >
          <a :href="href" :class="navLinkClass(isActive)" @click="navigate">
            {{ link.label }}
          </a>
        </RouterLink>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="hidden rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white sm:inline-flex"
          @click="themeStore.toggleTheme"
        >
          {{ themeStore.isDark ? 'Light' : 'Dark' }}
        </button>

        <RouterLink
          to="/cart"
          class="relative rounded-lg bg-[#16477d] px-4 py-2 text-sm font-bold text-[#061a33] shadow-sm transition hover:bg-green-800 sm:inline-flex"
          @click="isMenuOpen = false"
        >
          Cart
          <span
            v-if="cartStore.totalItems"
            class="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full border border-white bg-[#38bdf8] px-1 text-xs font-black text-[#061a33]"
          >
            {{ cartStore.totalItems }}
          </span>
        </RouterLink>

        <RouterLink
          v-if="!authStore.isAuthenticated"
          to="/login"
          class="hidden rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white sm:inline-flex"
        >
          Login
        </RouterLink>

        <button
          v-else
          type="button"
          class="hidden rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white sm:inline-flex"
          @click="authStore.logout"
        >
          Logout
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/80 transition hover:bg-white/15 hover:text-white md:hidden"
          :aria-expanded="isMenuOpen"
          aria-label="Toggle navigation"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="relative h-4 w-5">
            <span
              class="absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition"
              :class="isMenuOpen ? 'translate-y-[7px] rotate-45' : ''"
            ></span>
            <span
              class="absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition"
              :class="isMenuOpen ? 'opacity-0' : ''"
            ></span>
            <span
              class="absolute bottom-0 left-0 h-0.5 w-5 rounded bg-current transition"
              :class="isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''"
            ></span>
          </span>
        </button>
      </div>
    </nav>

    <div v-if="isMenuOpen" class="border-t border-white/10 bg-[#061a33] px-4 pb-4 pt-2 md:hidden">
      <div class="mx-auto grid max-w-7xl gap-2">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          custom
          v-slot="{ href, navigate, isActive }"
        >
          <a
            :href="href"
            :class="mobileLinkClass(isActive)"
            @click="
              navigate($event);
              isMenuOpen = false
            "
          >
            {{ link.label }}
          </a>
        </RouterLink>

        <div class="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
          <button
            type="button"
            class="rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
            @click="themeStore.toggleTheme"
          >
            {{ themeStore.isDark ? 'Light' : 'Dark' }}
          </button>

          <RouterLink
            v-if="!authStore.isAuthenticated"
            to="/login"
            class="rounded-lg border border-white/15 px-4 py-3 text-center text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
            @click="isMenuOpen = false"
          >
            Login
          </RouterLink>

          <button
            v-else
            type="button"
            class="rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
            @click="
              authStore.logout();
              isMenuOpen = false
            "
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
