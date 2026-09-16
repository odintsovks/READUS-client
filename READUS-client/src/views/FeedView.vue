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
import { ref, onMounted } from 'vue';
import { useFeedStore } from '@/stores/feed';

const feedStore = useFeedStore();
const feed = ref(feedStore.items);
const loading = ref(false);
const hasMore = ref(true);

const loadMore = async () => {
  loading.value = true;
  await feedStore.fetchFeed(feedStore.cursor);
  hasMore.value = feedStore.hasMore;
  feed.value = [...feedStore.items];
  loading.value = false;
};

onMounted(() => { loadMore(); });
</script>
