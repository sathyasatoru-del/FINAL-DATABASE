<script setup>
import heroImage from '../assets/images/hero.jpg'
</script>

<template>
  <section class="bg-white dark:bg-slate-950">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center lg:px-8 lg:py-16">
      <div class="space-y-6">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#123e72] dark:text-[#7dd3fc]">New arrivals</p>
        <div class="space-y-4">
          <h1 class="max-w-2xl text-4xl font-bold tracking-normal text-slate-950 dark:text-white sm:text-5xl">
            Phone Shop
          </h1>
          <p class="max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Compare handpicked phones, add your favorites to the cart, and move through checkout with a clean Vue flow.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <RouterLink to="/products" class="rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold transition hover:bg-[#1d5a99]">
            <span class="text-white">Browse phones</span>
          </RouterLink>
          <RouterLink to="/about" class="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900">
            About store
          </RouterLink>
        </div>
      </div>

      <div class="relative min-h-72 overflow-hidden rounded-lg bg-slate-950 p-8">
        <div class="absolute inset-x-0 bottom-0 h-24 bg-[#123e72]/20"></div>
        <img :src="heroImage" alt="Layered smartphone display concept" class="relative mx-auto h-72 object-contain" />
      </div>
    </div>
  </section>
</template>
