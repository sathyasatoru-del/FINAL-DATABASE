<template>
  <footer class="border-t border-white/10 bg-[#061a33] text-white">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <!-- Brand -->
        <div class="space-y-4 lg:col-span-2">
          <div class="flex items-center gap-3">
            <span
              class="grid h-11 w-11 place-items-center rounded-2xl bg-white text-sm font-bold text-[#071f43] shadow-lg"
            >
              PS
            </span>

            <div>
              <p class="text-lg font-bold tracking-wide">Phone Shop</p>
              <p class="text-xs text-white/50">
                Modern mobile shopping experience
              </p>
            </div>
          </div>

          <p class="max-w-xl text-sm leading-6 text-white/70">
            A clean Vue starter for browsing phones, managing your cart, and
            checking out with ease.
          </p>

          <!-- Rating -->
          <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p class="text-sm font-semibold text-[#7dd3fc]">Recommend Us</p>

            <p class="mt-1 text-sm text-white/70">
              Love our service? Rate your experience.
            </p>

            <div class="mt-3 flex items-center gap-1">
              <span
                v-for="star in 5"
                :key="star"
                class="text-xl text-yellow-400"
              >
                ★
              </span>

              <span class="ml-2 text-sm text-white/60"> 4.9/5 </span>
            </div>

            <RouterLink
              to="/contact#review"
              class="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#123e72] px-4 py-2 text-sm font-semibold transition hover:bg-[#0b2a52]"
            >
              <i class="fa-solid fa-star text-yellow-300"></i>
              Leave Review
            </RouterLink>
          </div>
        </div>

        <!-- Shop -->
        <div class="space-y-4">
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]"
          >
            Shop
          </p>

          <div class="flex flex-col gap-3 text-sm text-white/70">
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
        <div class="space-y-4">
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]"
          >
            Company
          </p>

          <div class="flex flex-col gap-3 text-sm text-white/70">
            <RouterLink to="/about" class="transition hover:text-white">
              About
            </RouterLink>

            <RouterLink to="/contact" class="transition hover:text-white">
              Contact
            </RouterLink>

            <RouterLink to="/info" class="transition hover:text-white">
              Info
            </RouterLink>
          </div>
        </div>

        <!-- Contact -->
        <div class="space-y-4">
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]"
          >
            Contact
          </p>

          <div class="space-y-3 text-sm text-white/70">
            <div class="flex items-center gap-3">
              <i class="fa-solid fa-location-dot text-[#7dd3fc]"></i>
              <span> Phnom Penh, Cambodia </span>
            </div>

            <div class="flex items-center gap-3">
              <i class="fa-solid fa-phone text-[#7dd3fc]"></i>
              <span> +855 12829114 </span>
            </div>

            <div class="flex items-center gap-3">
              <i class="fa-solid fa-envelope text-[#7dd3fc]"></i>
              <span> sathyasatoru@gmail.com </span>
            </div>

            <div class="flex items-center gap-3">
              <i class="fa-solid fa-clock text-[#7dd3fc]"></i>
              <span> Mon - Sun: 8AM - 8PM </span>
            </div>
          </div>

          <RouterLink
            to="/contact"
            class="inline-flex items-center gap-2 rounded-xl border border-[#7dd3fc]/30 px-4 py-2 text-sm font-semibold text-[#7dd3fc] transition hover:bg-[#0b2a52] hover:text-[#061a33]"
          >
            <i class="fa-solid fa-paper-plane"></i>
            Contact Us
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Bottom -->
    <div class="border-t border-white/10">
      <div
        class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
      >
        <p>© 2026 Phone Shop. All rights reserved.</p>

        <!-- Social -->
        <div class="flex items-center gap-3">
          <span class="text-white/50"> Follow us </span>

          <a
            href="#"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/10"
          >
            <i class="fa-brands fa-facebook-f"></i>
          </a>

          <a
            href="#"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/10"
          >
            <i class="fa-brands fa-x-twitter"></i>
          </a>

          <a
            href="#"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/10"
          >
            <i class="fa-brands fa-instagram"></i>
          </a>

          <a
            href="#"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/10"
          >
            <i class="fa-brands fa-tiktok"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
