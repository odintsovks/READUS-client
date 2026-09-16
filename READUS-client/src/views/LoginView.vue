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
```

#### `src/views/FeedView.vue` (Matches `client.main` + `/feed`)
```vue
<template>
  <div class="max-w-4xl mx-auto mt-8 p-4">
    <h1 class="text-3xl font-bold mb-6">Your Feed</h1>
    <div v-if="loading" class="text-center py-10">Loading...</div>
    <div v-else class="space-y-4">
      <div v-for="item in feed" :key="item.id" class="p-4 border rounded hover:shadow-lg transition">
        <h2 class="text-xl font-semibold">{{ item.title }}</h2>
        <p class="text-gray-600 text-sm mt-1">by {{ item.author.username }} • {{ item.created_at }}</p>
        <p class="mt-2">{{ item.content?.slice(0, 150) }}...</p>
        <div class="mt-3 flex gap-2 text-sm text-gray-500">
          <span>👁 {{ item.view_count }}</span>
          <span>💬 {{ item.reply_count }}</span>
          <span>📊 Score: {{ item.relevance_score }}</span>
        </div>
        <router-link :to="`/discussion/${item.id}`" class="mt-2 inline-block text-blue-600 hover:underline">Read more →</router-link>
      </div>
    </div>
    <button v-if="hasMore" @click="loadMore" class="mt-6 px-4 py-2 bg-gray-100 rounded hover:bg-gray-200">Load More</button>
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
