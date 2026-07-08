<template>
  <footer class="border-t border-white/10 bg-[#061a33] text-white">
    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
      <div class="space-y-3">
        <div class="flex items-center gap-3">
          <span class="grid h-10 w-10 place-items-center rounded-lg bg-white text-sm font-bold text-[#071f43]">PS</span>
          <p class="text-lg font-bold">Phone Shop</p>
        </div>
        <p class="max-w-md text-sm leading-6 text-white/70">
          A clean Vue starter for browsing phones, managing a cart, and checking out.
        </p>
      </div>

      <div class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">Shop</p>
        <div class="grid gap-2 text-sm text-white/72">
          <RouterLink to="/products" class="transition hover:text-white">All Products</RouterLink>
          <RouterLink to="/cart" class="transition hover:text-white">Cart</RouterLink>
          <RouterLink to="/checkout" class="transition hover:text-white">Checkout</RouterLink>
        </div>
      </div>

      <div class="space-y-3">
        <p class="text-sm font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">Company</p>
        <div class="grid gap-2 text-sm text-white/72">
          <RouterLink to="/about" class="transition hover:text-white">About</RouterLink>
          <RouterLink to="/contact" class="transition hover:text-white">Contact</RouterLink>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>Phone Shop starter project</p>
        <p>Vue, Pinia, and Vue Router</p>
      </div>
    </div>
  </footer>
</template>
