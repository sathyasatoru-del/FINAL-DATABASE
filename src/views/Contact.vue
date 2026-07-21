<script setup>
import { reactive, ref } from 'vue';

const sent = ref(false);

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
});

function submitMessage() {
  sent.value = true;

  form.name = '';
  form.email = '';
  form.phone = '';
  form.message = '';
}
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <!-- Left Contact Information -->
      <div class="space-y-5">
        <p
          class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]"
        >
          Contact Us
        </p>

        <h1 class="text-4xl font-bold tracking-tight">
          Need help with your phone or order?
        </h1>

        <p class="text-base leading-7 text-slate-600 dark:text-slate-300">
          Our customer support team is ready to help you choose the right
          smartphone, accessories, and provide assistance with your orders.
        </p>

        <!-- Contact Information -->
        <div class="grid gap-5 text-sm text-slate-600 dark:text-slate-300">
          <!-- Email -->
          <div class="flex items-start gap-4">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#123e72] dark:bg-slate-800 dark:text-[#7dd3fc]"
            >
              <i class="fa-solid fa-envelope"></i>
            </div>

            <div>
              <p class="font-semibold text-slate-950 dark:text-white">Email</p>

              <p>sathyasatoru@gmail.com.com</p>
            </div>
          </div>

          <!-- Phone -->
          <div class="flex items-start gap-4">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#123e72] dark:bg-slate-800 dark:text-[#7dd3fc]"
            >
              <i class="fa-solid fa-phone"></i>
            </div>

            <div>
              <p class="font-semibold text-slate-950 dark:text-white">Phone</p>

              <p>+855 12829114</p>
            </div>
          </div>

          <!-- Location -->
          <div class="flex items-start gap-4">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#123e72] dark:bg-slate-800 dark:text-[#7dd3fc]"
            >
              <i class="fa-solid fa-location-dot"></i>
            </div>

            <div>
              <p class="font-semibold text-slate-950 dark:text-white">
                Store Location
              </p>

              <p>Phnom Penh, Cambodia</p>
            </div>
          </div>

          <!-- Business Hours -->
          <div class="flex items-start gap-4">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#123e72] dark:bg-slate-800 dark:text-[#7dd3fc]"
            >
              <i class="fa-solid fa-clock"></i>
            </div>

            <div>
              <p class="font-semibold text-slate-950 dark:text-white">
                Business Hours
              </p>

              <p>Monday - Sunday, 8:00 AM - 8:00 PM</p>
            </div>
          </div>
        </div>

        <!-- Support Services -->
        <div class="mt-6 rounded-xl bg-slate-50 p-5 dark:bg-slate-900">
          <h2 class="font-bold">We can help you with</h2>

          <ul class="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li class="flex items-center gap-3">
              <i
                class="fa-solid fa-mobile-screen text-[#123e72] dark:text-[#7dd3fc]"
              ></i>

              Smartphone recommendations
            </li>

            <li class="flex items-center gap-3">
              <i
                class="fa-solid fa-tags text-[#123e72] dark:text-[#7dd3fc]"
              ></i>

              Product availability and pricing
            </li>

            <li class="flex items-center gap-3">
              <i
                class="fa-solid fa-truck text-[#123e72] dark:text-[#7dd3fc]"
              ></i>

              Order and delivery support
            </li>

            <li class="flex items-center gap-3">
              <i
                class="fa-solid fa-shield-halved text-[#123e72] dark:text-[#7dd3fc]"
              ></i>

              Warranty and accessories information
            </li>
          </ul>
        </div>
      </div>

      <!-- Right Contact Form -->
      <form
        class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        @submit.prevent="submitMessage"
      >
        <!-- Success Message -->
        <div
          v-if="sent"
          class="mb-5 flex items-center gap-3 rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"
        >
          <i class="fa-solid fa-circle-check"></i>

          Thank you! Your message has been sent successfully.
        </div>

        <h2 class="mb-6 text-2xl font-bold">Send Us A Message</h2>

        <div class="grid gap-5">
          <!-- Name -->
          <label class="grid gap-2 text-sm font-semibold">
            Full Name

            <div class="relative">
              <i
                class="fa-solid fa-user absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              ></i>

              <input
                v-model="form.name"
                type="text"
                placeholder="Enter your name"
                class="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 outline-none focus:border-[#123e72] dark:border-slate-700 dark:bg-slate-950"
                required
              />
            </div>
          </label>

          <!-- Email -->
          <label class="grid gap-2 text-sm font-semibold">
            Email Address

            <div class="relative">
              <i
                class="fa-solid fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              ></i>

              <input
                v-model="form.email"
                type="email"
                placeholder="example@gmail.com"
                class="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 outline-none focus:border-[#123e72] dark:border-slate-700 dark:bg-slate-950"
                required
              />
            </div>
          </label>

          <!-- Phone -->
          <label class="grid gap-2 text-sm font-semibold">
            Phone Number

            <div class="relative">
              <i
                class="fa-solid fa-phone absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              ></i>

              <input
                v-model="form.phone"
                type="text"
                placeholder="+855 xx xxx xxx"
                class="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 outline-none focus:border-[#123e72] dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </label>

          <!-- Message -->
          <label class="grid gap-2 text-sm font-semibold">
            Message

            <textarea
              v-model="form.message"
              rows="5"
              placeholder="Write your message..."
              class="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[#123e72] dark:border-slate-700 dark:bg-slate-950"
              required
            ></textarea>
          </label>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[#123e72] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99]"
        >
          <i class="fa-solid fa-paper-plane"></i>

          Send Message
        </button>
      </form>
    </div>
    <!-- Customer Review Section -->
<div
  id="review"
  class="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
>
  <div class="flex items-center gap-3">
    <div
      class="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-50 text-yellow-500 dark:bg-slate-800"
    >
      <i class="fa-solid fa-star"></i>
    </div>

    <div>
      <h2 class="text-xl font-bold">
        Recommend Us
      </h2>

      <p class="text-sm text-slate-600 dark:text-slate-300">
        Share your experience with Phone Shop
      </p>
    </div>
  </div>


  <!-- Rating -->
  <div class="mt-5">
    <p class="mb-2 text-sm font-semibold">
      Your Rating
    </p>

    <div class="flex gap-2 text-2xl text-yellow-400">
      <button
        v-for="star in 5"
        :key="star"
        type="button"
        class="transition hover:scale-110"
      >
        ★
      </button>
    </div>
  </div>


  <!-- Comment -->
  <div class="mt-5">
    <label class="grid gap-2 text-sm font-semibold">
      Your Review

      <textarea
        rows="4"
        placeholder="Tell us about your experience..."
        class="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[#123e72] dark:border-slate-700 dark:bg-slate-950"
      ></textarea>
    </label>
  </div>


  <!-- Submit -->
  <button
    class="mt-5 flex items-center gap-2 rounded-lg bg-[#123e72] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99]"
  >
    <i class="fa-solid fa-star"></i>

    Submit Review
  </button>


  <!-- Average Rating -->
  <div
    class="mt-6 flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800"
  >
    <div class="text-3xl font-bold">
      4.9
    </div>

    <div>
      <div class="text-yellow-400">
        ★★★★★
      </div>

      <p class="text-sm text-slate-600 dark:text-slate-300">
        Based on 245 customer reviews
      </p>
    </div>
  </div>

</div>
  </section>
  
</template>
