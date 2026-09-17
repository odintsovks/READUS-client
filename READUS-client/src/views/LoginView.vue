<template>
  <div class="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow">
    <h2 class="text-2xl font-bold mb-4">Login</h2>
    <form @submit.prevent="handleLogin">
      <input v-model="email" type="email" placeholder="Email" class="w-full p-2 border rounded mb-3" required />
      <input v-model="password" type="password" placeholder="Password" class="w-full p-2 border rounded mb-3" required />
      <button :disabled="loading" class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50">
        {{ loading ? 'Logging in...' : 'Login' }}
      </button>
    </form>
    <p class="mt-4 text-sm">No account? <router-link to="/register" class="text-blue-500">Register</router-link></p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const email = ref('');
const password = ref('');
const loading = ref(false);
const router = useRouter();
const auth = useAuthStore();

const handleLogin = async () => {
  loading.value = true;
  try { await auth.login(email.value, password.value); router.push('/feed'); }
  catch (e) { alert('Invalid credentials'); }
  finally { loading.value = false; }
};
</script>
