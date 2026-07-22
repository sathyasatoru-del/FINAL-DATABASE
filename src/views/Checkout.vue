<script setup>
import { reactive, ref, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { orderService } from '../services/orderService';
import { formatPrice } from '../utils/formatPrice';
import { validateCheckoutForm } from '../utils/validation';

const authStore = useAuthStore();
const cartStore = useCartStore();

const errors = ref({});
const orderPlaced = ref(false);
const placing = ref(false);
const submitError = ref(null);

const selectedCard = ref('visa');

// Checkout form
const form = reactive({
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  phone: '',
  address: '',

  paymentMethod: 'card',

  // Card information
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
});

// Format card number
const formattedCardNumber = computed(() => {
  if (!form.cardNumber) return '';

  return form.cardNumber
    .replace(/\s/g, '')
    .replace(/(.{4})/g, '$1 ')
    .trim();
});

// Detect card type
function detectCardType() {
  const number = form.cardNumber.replace(/\s/g, '');

  if (number.startsWith('4')) {
    selectedCard.value = 'visa';
  } else if (
    number.startsWith('51') ||
    number.startsWith('52') ||
    number.startsWith('53') ||
    number.startsWith('54') ||
    number.startsWith('55')
  ) {
    selectedCard.value = 'mastercard';
  } else if (number.startsWith('34') || number.startsWith('37')) {
    selectedCard.value = 'amex';
  }
}

// Allow only number card input
function handleCardInput(event) {
  form.cardNumber = event.target.value.replace(/\D/g, '').substring(0, 16);

  detectCardType();
}

// Submit order
async function submitOrder() {
  const validation = validateCheckoutForm(form);

  errors.value = validation.errors;

  if (!validation.isValid) {
    return;
  }

  placing.value = true;
  submitError.value = null;

  try {
    await orderService.createOrder({
      payment: form.paymentMethod,

      delivery: `${form.address} (Phone: ${form.phone})`,

      items: cartStore.items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
    });

    orderPlaced.value = true;

    cartStore.clearCart();
  } catch (err) {
    const data = err.response?.data;

    if (data?.error && typeof data.error === 'object') {
      submitError.value = Object.values(data.error).flat().join(' ');
    } else {
      submitError.value =
        data?.error || data?.message || 'Failed to place order';
    }
  } finally {
    placing.value = false;
  }
}
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div
      v-if="orderPlaced"
      class="mx-auto max-w-2xl rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
    >
      <i class="fas fa-circle-check text-5xl text-emerald-600"></i>

      <h1 class="mt-4 text-3xl font-bold text-emerald-900">
        Order Placed Successfully
      </h1>

      <p class="mt-3 text-emerald-800">
        Thanks, {{ form.name }}. Your order has been received.
      </p>

      <RouterLink
        to="/products"
        class="mt-6 inline-flex rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
      >
        <span class="text-white">Shop More Phones</span>
      </RouterLink>
    </div>

    <div
      v-else-if="cartStore.items.length"
      class="grid gap-8 lg:grid-cols-[1fr_380px]"
    >
      <!-- CHECKOUT FORM -->
      <form
        @submit.prevent="submitOrder"
        class="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="mb-8">
          <p class="text-sm font-bold uppercase tracking-widest text-[#123e72]">
            Checkout
          </p>

          <h1 class="mt-2 text-3xl font-bold">Payment & Delivery</h1>
        </div>

        <!-- ERROR -->
        <div
          v-if="submitError"
          class="mb-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600"
        >
          <i class="fas fa-triangle-exclamation mr-2"></i>
          {{ submitError }}
        </div>

        <!-- CUSTOMER INFORMATION -->

        <h2 class="mb-4 text-xl font-bold">
          <i class="fas fa-user mr-2 text-[#123e72]"></i>
          Customer Information
        </h2>

        <div class="grid gap-5 sm:grid-cols-2">
          <label class="grid gap-2 text-sm font-semibold">
            Full Name

            <input
              v-model="form.name"
              type="text"
              class="h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-[#123e72]"
            />

            <span v-if="errors.name" class="text-xs text-red-600">
              {{ errors.name }}
            </span>
          </label>

          <label class="grid gap-2 text-sm font-semibold">
            Email

            <input
              v-model="form.email"
              type="email"
              class="h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-[#123e72]"
            />

            <span v-if="errors.email" class="text-xs text-red-600">
              {{ errors.email }}
            </span>
          </label>

          <label class="grid gap-2 text-sm font-semibold">
            Phone

            <input
              v-model="form.phone"
              type="tel"
              placeholder="012 345 678"
              class="h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-[#123e72]"
            />
          </label>

          <label class="grid gap-2 text-sm font-semibold">
            Payment Method

            <select
              v-model="form.paymentMethod"
              class="h-12 rounded-xl border px-4"
            >
              <option value="card">Credit / Debit Card</option>
            </select>
          </label>
        </div>

        <!-- VISA CARD -->

        <div class="mt-8">
          <h2 class="mb-4 text-xl font-bold">
            <i class="fas fa-credit-card mr-2 text-[#123e72]"></i>

            Card Information
          </h2>

          <!-- CARD PREVIEW -->

          <div
            class="mb-6 rounded-3xl bg-gradient-to-r from-[#123e72] to-[#1d5a99] p-6 text-white shadow-xl"
          >
            <div class="flex justify-between">
              <span class="text-sm opacity-80"> CARD </span>

              <i
                v-if="selectedCard === 'visa'"
                class="fab fa-cc-visa text-4xl"
              ></i>

              <i
                v-else-if="selectedCard === 'mastercard'"
                class="fab fa-cc-mastercard text-4xl"
              ></i>

              <i v-else class="fab fa-cc-amex text-4xl"></i>
            </div>

            <p class="mt-8 text-2xl tracking-widest">
              {{ formattedCardNumber || '•••• •••• •••• ••••' }}
            </p>

            <div class="mt-6 flex justify-between text-sm">
              <div>
                <p class="opacity-70">CARD HOLDER</p>

                <p>
                  {{ form.cardName || 'YOUR NAME' }}
                </p>
              </div>

              <div>
                <p class="opacity-70">EXPIRE</p>

                <p>
                  {{ form.expiry || 'MM/YY' }}
                </p>
              </div>
            </div>
          </div>

          <div class="grid gap-5">
            <label class="grid gap-2 text-sm font-semibold">
              Card Holder Name

              <input
                v-model="form.cardName"
                type="text"
                placeholder="ROS MONYCHEYSATTIA"
                class="h-12 rounded-xl border px-4"
              />
            </label>

            <label class="grid gap-2 text-sm font-semibold">
              Card Number

              <input
                :value="formattedCardNumber"
                @input="handleCardInput"
                maxlength="19"
                placeholder="4242 4242 4242 4242"
                class="h-12 rounded-xl border px-4 tracking-widest"
              />
            </label>

            <div class="grid gap-5 sm:grid-cols-2">
              <label class="grid gap-2 text-sm font-semibold">
                Expiry Date

                <input
                  v-model="form.expiry"
                  placeholder="MM/YY"
                  class="h-12 rounded-xl border px-4"
                />
              </label>

              <label class="grid gap-2 text-sm font-semibold">
                CVV

                <input
                  v-model="form.cvv"
                  maxlength="3"
                  placeholder="123"
                  class="h-12 rounded-xl border px-4"
                />
              </label>
            </div>
          </div>
        </div>
        <!-- DELIVERY ADDRESS -->

        <div class="mt-8">
          <h2 class="mb-4 text-xl font-bold">
            <i class="fas fa-location-dot mr-2 text-[#123e72]"></i>
            Delivery Address
          </h2>

          <label class="grid gap-2 text-sm font-semibold">
            Address

            <textarea
              v-model="form.address"
              rows="4"
              placeholder="Street, City, Province..."
              class="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-[#123e72]"
            ></textarea>

            <span v-if="errors.address" class="text-xs text-red-600">
              {{ errors.address }}
            </span>
          </label>
        </div>

        <!-- SUBMIT BUTTON -->

        <button
          type="submit"
          :disabled="placing"
          class="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#123e72] py-4 font-bold text-white transition hover:bg-[#1d5a99] disabled:opacity-60"
        >
          <i v-if="!placing" class="fas fa-lock"></i>

          <i v-else class="fas fa-spinner fa-spin"></i>

          {{ placing ? 'Processing Payment...' : 'Place Order' }}
        </button>
      </form>

      <!-- ORDER SUMMARY -->

      <aside
        class="sticky top-5 h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 class="flex items-center gap-2 text-2xl font-bold">
          <i class="fas fa-bag-shopping text-[#123e72]"></i>

          Order Summary
        </h2>

        <div class="mt-6 space-y-4">
          <div
            v-for="item in cartStore.items"
            :key="item.id"
            class="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"
          >
            <p class="font-bold">
              {{ formatPrice(item.price * item.quantity) }}
            </p>
          </div>
        </div>

        <!-- PRICE -->

        <div class="mt-6 border-t pt-5 dark:border-slate-700">
          <div class="flex justify-between text-slate-500">
            <span> Subtotal </span>

            <span>
              {{ formatPrice(cartStore.total) }}
            </span>
          </div>

          <div class="mt-3 flex justify-between text-slate-500">
            <span> Delivery </span>

            <span class="text-green-600"> Free </span>
          </div>

          <div class="mt-5 flex justify-between text-xl font-bold">
            <span> Total </span>

            <span class="text-[#123e72]">
              {{ formatPrice(cartStore.total) }}
            </span>
          </div>
        </div>

        <!-- PAYMENT SECURITY -->

        <div class="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
          <i class="fas fa-shield-halved mr-2"></i>

          Secure payment protected by encryption.
        </div>
      </aside>
    </div>

    <!-- EMPTY CART -->

    <div
      v-else
      class="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900"
    >
      <i class="fas fa-cart-shopping text-6xl text-slate-400"></i>

      <h1 class="mt-5 text-3xl font-bold">Your Cart is Empty</h1>

      <p class="mt-2 text-slate-500">Add some phones before checkout.</p>

      <RouterLink
        to="/products"
        class="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123e72] px-6 py-3 font-semibold text-white hover:bg-[#1d5a99]"
      >
        <i class="fas fa-mobile-screen"></i>

        Browse Products
      </RouterLink>
    </div>
  </section>
</template>
