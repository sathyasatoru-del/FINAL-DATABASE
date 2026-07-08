<template>
  <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div class="space-y-4">
        <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">About</p>
        <h1 class="text-4xl font-bold tracking-normal">Built as a clean Vue phone shop starter.</h1>
        <p class="text-base leading-7 text-slate-600 dark:text-slate-300">
          This project includes a routed storefront, product catalog, cart state, auth state, theme state, and service files ready to connect to a backend API.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <article class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p class="text-3xl font-bold text-[#123e72] dark:text-[#7dd3fc]">6</p>
          <h2 class="mt-3 font-bold">Starter products</h2>
          <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Local product data powers the first version without waiting for an API.</p>
        </article>
        <article class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p class="text-3xl font-bold text-[#123e72] dark:text-[#7dd3fc]">10</p>
          <h2 class="mt-3 font-bold">App views</h2>
          <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Every route from home to checkout has a matching Vue view.</p>
        </article>
        <article class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:col-span-2">
          <p class="text-3xl font-bold text-[#123e72] dark:text-[#7dd3fc]">Pinia</p>
          <h2 class="mt-3 font-bold">State management included</h2>
          <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Cart, auth, product filters, and theme state are separated into dedicated stores.
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
