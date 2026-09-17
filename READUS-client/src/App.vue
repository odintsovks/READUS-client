<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();

const handleLogout = async () => {
  await auth.logout();
  router.push('/');
};
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-gray-200 shadow-sm">
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <router-link to="/" class="text-2xl font-extrabold tracking-tight text-blue-700 hover:text-blue-800">
          READUS
        </router-link>

        <div class="flex items-center gap-1 sm:gap-2">
          <template v-if="auth.isAuthenticated">
            <router-link
              to="/feed"
              class="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900 transition"
              active-class="!bg-blue-50 !text-blue-700"
            >
              Feed
            </router-link>
            <router-link
              to="/profile"
              class="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900 transition"
              active-class="!bg-blue-50 !text-blue-700"
            >
              Profile
            </router-link>
            <button
              @click="handleLogout"
              class="ml-1 px-3 py-2 text-sm font-medium text-gray-500 rounded-md hover:bg-red-50 hover:text-red-600 transition"
            >
              Logout
            </button>
          </template>
          <template v-else>
            <router-link
              to="/login"
              class="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900 transition"
            >
              Login
            </router-link>
            <router-link
              to="/register"
              class="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm transition"
            >
              Register
            </router-link>
          </template>
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <RouterView />
    </main>

    <footer class="py-6 text-center text-sm text-gray-400">
      READUS — where ideas come alive
    </footer>
  </div>
</template>
