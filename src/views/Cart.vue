<script setup>
import CartItem from '../components/CartItem.vue'
import { useCartStore } from '../stores/cart'
import { formatPrice } from '../utils/formatPrice'

const cartStore = useCartStore()
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">Cart</p>
        <h1 class="mt-2 text-3xl font-bold tracking-normal">Your cart</h1>
      </div>
      <RouterLink to="/products" class="text-sm font-semibold text-[#123e72] hover:text-[#061a33] dark:text-[#7dd3fc]">
        Continue shopping
      </RouterLink>
    </div>

    <div v-if="cartStore.items.length" class="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
      <div class="grid gap-4">
        <CartItem v-for="item in cartStore.items" :key="item.id" :item="item" />
      </div>

      <aside class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-xl font-bold">Order summary</h2>
        <div class="mt-5 grid gap-3 text-sm">
          <div class="flex justify-between">
            <span class="text-slate-500">Subtotal</span>
            <span class="font-semibold">{{ formatPrice(cartStore.subtotal) }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Shipping</span>
            <span class="font-semibold">{{ formatPrice(cartStore.shippingFee) }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Tax</span>
            <span class="font-semibold">{{ formatPrice(cartStore.tax) }}</span>
          </div>
          <div class="border-t border-slate-200 pt-3 dark:border-slate-800">
            <div class="flex justify-between text-base">
              <span class="font-bold">Total</span>
              <span class="font-bold">{{ formatPrice(cartStore.total) }}</span>
            </div>
          </div>
        </div>
        <RouterLink to="/checkout" class="mt-5 flex w-full justify-center rounded-lg bg-[#123e72] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99]">
          <span class="text-white">Proceed to checkout</span>
        </RouterLink>
      </aside>
    </div>

    <div v-else class="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
      <h2 class="text-xl font-bold">Your cart is empty</h2>
      <p class="mt-2 text-slate-500 dark:text-slate-400">Add a phone to start an order.</p>
      <RouterLink to="/products" class="mt-5 inline-flex rounded-lg bg-[#123e72] px-4 py-2.5 text-sm font-semibold text-white">
        <span class="text-white">Shop phones</span>
      </RouterLink>
    </div>
  </section>
</template>
