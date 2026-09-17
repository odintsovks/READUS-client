<template>
  <div class="bg-gradient-to-br from-blue-50 to-indigo-100">
    <main class="max-w-6xl mx-auto px-6 py-16 sm:py-24 text-center">
      <h2 class="text-5xl font-extrabold text-gray-900 mb-6">Where Ideas Come Alive</h2>
      <p class="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
        Join thousands of developers, creators, and thinkers in structured discussions.
        Share knowledge, get feedback, and build your personal feed.
      </p>
      <div class="flex justify-center gap-6">
        <router-link v-if="!authStore.isAuthenticated" to="/register" class="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition">
          Get Started Free
        </router-link>
        <router-link v-else to="/feed" class="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition">
          Open Feed
        </router-link>
      </div>

      <div class="mt-20 grid md:grid-cols-3 gap-8 text-left">
        <div class="p-6 bg-white rounded-xl shadow-sm">
          <div class="text-3xl mb-3">📚</div>
          <h3 class="text-xl font-semibold mb-2">Organized Branches</h3>
          <p class="text-gray-600">Discussions are neatly categorized for focused conversations.</p>
        </div>
        <div class="p-6 bg-white rounded-xl shadow-sm">
          <div class="text-3xl mb-3">⚡</div>
          <h3 class="text-xl font-semibold mb-2">Smart Feed</h3>
          <p class="text-gray-600">AI-ranked content tailored to your reading history and interests.</p>
        </div>
        <div class="p-6 bg-white rounded-xl shadow-sm">
          <div class="text-3xl mb-3">🔒</div>
          <h3 class="text-xl font-semibold mb-2">Moderated & Safe</h3>
          <p class="text-gray-600">AI-powered content filtering keeps discussions constructive.</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

onMounted(() => {
  if (authStore.isAuthenticated) {
    router.push('/feed');
  }
});
</script>
