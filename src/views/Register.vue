<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const auth = useAuthStore();

const form = reactive({
  name: "",
  email: "",
  password: "",
  password_confirmation: "",
});

async function handleRegister() {
  try {
    await auth.register(form);
    router.push("/login");
  } catch (err) {
    // error message already set on auth.error
  }
}
</script>

<template>
  <form class="space-y-5" @submit.prevent="handleRegister">
    <div>
      <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72]">
        Register
      </p>
      <h1 class="mt-2 text-3xl font-bold tracking-normal">Create account</h1>
    </div>

    <label class="grid gap-2 text-sm font-semibold">
      Name
      <input
        v-model="form.name"
        type="text"
        class="h-11 rounded-lg border border-slate-200 px-3"
        required
      />
    </label>

    <label class="grid gap-2 text-sm font-semibold">
      Email
      <input
        v-model="form.email"
        type="email"
        class="h-11 rounded-lg border border-slate-200 px-3"
        required
      />
    </label>
    <label class="grid gap-2 text-sm font-semibold">
      Password
      <input
        v-model="form.password"
        type="password"
        class="h-11 rounded-lg border border-slate-200 px-3"
        required
        minlength="6"
      />
    </label>

    <label class="grid gap-2 text-sm font-semibold">
      Confirm Password
      <input
        v-model="form.password_confirmation"
        type="password"
        class="h-11 rounded-lg border border-slate-200 px-3"
        required
        minlength="6"
      />
    </label>

    <button
      type="submit"
      class="w-full rounded-lg bg-[#123e72] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d5a99]"
    >
      Register
    </button>

    <p class="text-center text-sm text-slate-500">
      Already have an account?
      <RouterLink to="/login" class="font-semibold text-[#123e72]"
        >Login</RouterLink
      >
    </p>
  </form>
</template>
