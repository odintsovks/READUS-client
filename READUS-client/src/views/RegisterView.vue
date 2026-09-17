<template>
  <div class="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-center">Create Account</h2>
    <form @submit.prevent="handleRegister" class="space-y-4">
      <input v-model="username" type="text" placeholder="Username" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
      <input v-model="email" type="email" placeholder="Email" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
      <input v-model="password" type="password" placeholder="Password" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" required minlength="8" />
      <input v-model="confirmPassword" type="password" placeholder="Confirm Password" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" required />

      <button type="submit" :disabled="loading" class="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 disabled:opacity-50 transition">
        {{ loading ? 'Creating Account...' : 'Register' }}
      </button>
    </form>
    <p class="mt-6 text-center text-sm">
      Already have an account? <router-link to="/login" class="text-blue-500 hover:underline">Login</router-link>
    </p>
    <p v-if="error" class="mt-4 text-red-500 text-sm text-center">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authApi } from '@/api/endpoints';

const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const loading = ref(false);
const error = ref('');
const router = useRouter();

const handleRegister = async () => {
  error.value = '';
  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match';
    return;
  }

  loading.value = true;
  try {
    await authApi.register({
      username: username.value,
      email: email.value,
      password: password.value
    });
    router.push('/login');
  } catch (err: any) {
    error.value = err.response?.data?.detail || 'Registration failed. Please try again.';
  } finally {
    loading.value = false;
  }
};
</script>
