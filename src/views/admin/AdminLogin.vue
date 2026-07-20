<template>
  <div class="admin-auth-page">
    <form class="auth-form" @submit.prevent="handleLogin">
      <h1>Admin Login</h1>

      <p v-if="auth.error" class="error-msg">{{ auth.error }}</p>

      <label for="email">Email</label>
      <input id="email" v-model="form.email" type="email" required autocomplete="email" />

      <label for="password">Password</label>
      <input id="password" v-model="form.password" type="password" required autocomplete="current-password" />

      <button type="submit" :disabled="auth.loading">
        {{ auth.loading ? 'Logging in...' : 'Log In' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const auth = useAuthStore();

const form = reactive({
  email: '',
  password: '',
});

async function handleLogin() {
  try {
    await auth.login(form);
    // Same /login endpoint as regular users — enforce admin-only access here.
    if (!auth.isAdmin) {
      auth.error = 'This account does not have admin access.';
      await auth.logout();
      return;
    }
    router.push({ name: 'AdminDashboard' });
  } catch (err) {
    // error message already set on auth.error
  }
}
</script>

<style scoped>
.admin-auth-page {
  display: flex;
  justify-content: center;
  padding: 3rem 1rem;
  background: #f4f5f7;
  min-height: 100vh;
}
.auth-form {
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.error-msg {
  color: #d33;
  font-size: 0.9rem;
}
</style>