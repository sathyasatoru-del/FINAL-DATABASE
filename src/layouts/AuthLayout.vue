<template>
  <main class="min-h-screen bg-slate-950 text-white">
    <div class="mx-auto grid min-h-screen max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <section class="space-y-6">
        <RouterLink to="/" class="inline-flex items-center text-sm font-semibold text-[#7dd3fc]">
          Back to Phone Shop
        </RouterLink>
        <div class="space-y-4">
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">Account</p>
          <h1 class="max-w-lg text-4xl font-bold tracking-normal sm:text-5xl">Fast checkout for your next device.</h1>
          <p class="max-w-xl text-base leading-7 text-slate-300">
            Sign in to keep your cart, delivery details, and order history ready whenever you come back.
          </p>
        </div>
      </section>

      <section class="rounded-lg border border-white/10 bg-white p-6 text-slate-950 shadow-2xl shadow-[#061a33]/30 sm:p-8">
        <RouterView />
      </section>
    </div>
  </main>
</template>
