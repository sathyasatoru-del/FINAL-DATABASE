<script setup>
import { reactive, ref } from 'vue'

const sent = ref(false)
const form = reactive({
  name: '',
  email: '',
  message: '',
})

function submitMessage() {
  sent.value = true
}
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <div class="space-y-4">
        <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]">Contact</p>
        <h1 class="text-4xl font-bold tracking-normal">Questions about a phone or order?</h1>
        <p class="text-base leading-7 text-slate-600 dark:text-slate-300">
          Send a message from this starter form. It is ready to connect to your backend contact endpoint.
        </p>
        <div class="grid gap-3 text-sm text-slate-600 dark:text-slate-300">
          <p><span class="font-semibold text-slate-950 dark:text-white">Email:</span> support@phoneshop.test</p>
          <p><span class="font-semibold text-slate-950 dark:text-white">Hours:</span> Monday to Friday, 9:00 to 18:00</p>
        </div>
      </div>

      <form class="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900" @submit.prevent="submitMessage">
        <div v-if="sent" class="mb-5 rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
          Message ready. Connect this form to an API when your backend is available.
        </div>

        <div class="grid gap-4">
          <label class="grid gap-2 text-sm font-semibold">
            Name
            <input v-model="form.name" type="text" class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950" required />
          </label>
          <label class="grid gap-2 text-sm font-semibold">
            Email
            <input v-model="form.email" type="email" class="h-11 rounded-lg border border-slate-200 px-3 dark:border-slate-700 dark:bg-slate-950" required />
          </label>
          <label class="grid gap-2 text-sm font-semibold">
            Message
            <textarea v-model="form.message" rows="5" class="rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" required></textarea>
          </label>
        </div>

        <button type="submit" class="mt-6 rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99]">
          Send message
        </button>
      </form>
    </div>
  </section>
</template>
