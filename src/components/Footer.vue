<template>
  <footer class="border-t border-white/10 bg-[#061a33] text-white">
    <div
      class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8"
    >
      <!-- Brand -->
      <div class="space-y-3">
        <div class="flex items-center gap-3">
          <span
            class="grid h-10 w-10 place-items-center rounded-lg bg-white text-sm font-bold text-[#071f43]"
          >
            PS
          </span>
          <p class="text-lg font-bold">Phone Shop</p>
        </div>

        <p class="max-w-md text-sm leading-6 text-white/70">
          A clean Vue starter for browsing phones, managing a cart, and checking
          out.
        </p>

        <!-- Recommend Us -->
        <div class="pt-3">
          <p class="text-sm font-semibold text-[#7dd3fc]">Recommend Us</p>

          <p class="mt-1 text-sm text-white/70">
            Love our service? Rate your experience.
          </p>

          <div class="mt-3 flex items-center gap-1">
            <button
              v-for="star in 5"
              :key="star"
              class="text-xl text-yellow-400 transition hover:scale-110"
            >
              ★
            </button>

            <span class="ml-2 text-sm text-white/60"> 4.9/5 </span>
          </div>

          <RouterLink
            to="/contact#review"
            class="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#123e72] px-4 py-2 text-sm font-semibold text-[#061a33] transition hover:bg-[#0b2a52]"
          >
            <i class="fa-solid fa-star text-yellow-500"></i>
            Leave Review
          </RouterLink>
        </div>
      </div>

      <!-- Shop -->
      <div class="space-y-3">
        <p
          class="text-sm font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]"
        >
          Shop
        </p>

        <div class="grid gap-2 text-sm text-white/72">
          <RouterLink to="/products" class="transition hover:text-white">
            All Products
          </RouterLink>

          <RouterLink to="/cart" class="transition hover:text-white">
            Cart
          </RouterLink>

          <RouterLink to="/checkout" class="transition hover:text-white">
            Checkout
          </RouterLink>
        </div>
      </div>

      <!-- Company -->
      <div class="space-y-3">
        <p
          class="text-sm font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]"
        >
          Company
        </p>

        <div class="grid gap-2 text-sm text-white/72">
          <RouterLink to="/about" class="transition hover:text-white">
            About
          </RouterLink>

          <RouterLink to="/contact" class="transition hover:text-white">
            Contact
          </RouterLink>

          <RouterLink to="/info" class="transition hover:text-white">
            info
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Bottom -->
    <div class="border-t border-white/10">
      <div
        class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
      >
        <p>Phone Shop starter project</p>
        <p>Vue, Pinia, and Vue Router</p>
      </div>
    </div>
  </footer>
</template>
