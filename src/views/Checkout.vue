<script setup>
import { reactive, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import { orderService } from '../services/orderService'
import { formatPrice } from '../utils/formatPrice'
import { validateCheckoutForm } from '../utils/validation'

const authStore = useAuthStore()
const cartStore = useCartStore()
const errors = ref({})
const orderPlaced = ref(false)
const placing = ref(false)
const submitError = ref(null)

const form = reactive({
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  phone: '',
  address: '',
  paymentMethod: 'card',
})

async function submitOrder() {
  const validation = validateCheckoutForm(form)
  errors.value = validation.errors

  if (!validation.isValid) {
    return
  }

  placing.value = true
  submitError.value = null

  try {
    // Backend only accepts payment, delivery, and items — name/email come
    // from the authenticated user's token, not the form.
    await orderService.createOrder({
      payment: form.paymentMethod,
      delivery: `${form.address} (Phone: ${form.phone})`,
      items: cartStore.items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
    })

    orderPlaced.value = true
    cartStore.clearCart()
  } catch (err) {
    const data = err.response?.data
    if (data?.error && typeof data.error === 'object') {
      submitError.value = Object.values(data.error).flat().join(' ')
    } else {
      submitError.value = data?.error || data?.message || 'Failed to place order'
    }
  } finally {
    placing.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div v-if="orderPlaced" class="mx-auto max-w-2xl rounded-lg border border-emerald-200 bg-emerald-50 p-8 text-center text-emerald-950">
      <h1 class="text-3xl font-bold tracking-normal">Order placed</h1>
      <p class="mt-3">Thanks, {{ form.name }}. Your order has been received.</p>
      <RouterLink to="/products" class="mt-6 inline-flex rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white">
        Shop more phones
      </RouterLink>
    </div>

    <div v-else-if="cartStore.items.length" class="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
      <form class="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900" @submit.prevent="submitOrder">
        <div class="mb-6">
          <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">Checkout</p>
          <h1 class="mt-2 text-3xl font-bold tracking-normal">Delivery details</h1>
        </div>

        <p v-if="submitError" class="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
          {{ submitError }}
        </p>

        <div class="grid gap-4 sm:grid-cols-2">
          <label class="grid gap-2 text-sm font-semibold">
            Name
            <input v-model="form.name" type="text" class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950" />
            <span v-if="errors.name" class="text-xs text-red-600">{{ errors.name }}</span>
          </label>

          <label class="grid gap-2 text-sm font-semibold">
            Email
            <input v-model="form.email" type="email" class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950" />
            <span v-if="errors.email" class="text-xs text-red-600">{{ errors.email }}</span>
          </label>

          <label class="grid gap-2 text-sm font-semibold">
            Phone
            <input v-model="form.phone" type="tel" class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950" />
            <span v-if="errors.phone" class="text-xs text-red-600">{{ errors.phone }}</span>
          </label>

          <label class="grid gap-2 text-sm font-semibold">
            Payment
            <select v-model="form.paymentMethod" class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950">
              <option value="card">Card</option>
              <option value="cash">Cash on delivery</option>
            </select>
          </label>

          <label class="grid gap-2 text-sm font-semibold sm:col-span-2">
            Address
            <textarea v-model="form.address" rows="4" class="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"></textarea>
            <span v-if="errors.address" class="text-xs text-red-600">{{ errors.address }}</span>
          </label>
        </div>

        <button
          type="submit"
          :disabled="placing"
          class="mt-6 rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99] disabled:opacity-60"
        >
          {{ placing ? 'Placing order...' : 'Place order' }}
        </button>
      </form>

      <aside class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-xl font-bold">Summary</h2>
        <div class="mt-5 grid gap-3">
          <div v-for="item in cartStore.items" :key="item.id" class="flex justify-between gap-4 text-sm">
            <span class="text-slate-500">{{ item.quantity }} x {{ item.name }}</span>
            <span class="font-semibold">{{ formatPrice(item.price * item.quantity) }}</span>
          </div>
          <div class="border-t border-slate-200 pt-3 dark:border-slate-800">
            <div class="flex justify-between font-bold">
              <span>Total</span>
              <span>{{ formatPrice(cartStore.total) }}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <div v-else class="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
      <h1 class="text-2xl font-bold">Nothing to checkout</h1>
      <p class="mt-2 text-slate-500">Your cart is empty.</p>
      <RouterLink to="/products" class="mt-5 inline-flex rounded-lg bg-[#123e72] px-4 py-2.5 text-sm font-semibold text-white">
        <span class="text-white">Browse products</span>
      </RouterLink>
    </div>
  </section>
</template>