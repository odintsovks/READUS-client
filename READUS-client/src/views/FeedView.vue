<template>
  <div class="max-w-4xl mx-auto mt-8 p-4">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold">Your Feed</h1>
      <router-link to="/discussion/new" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">+ New Post</router-link>
    </div>
    <div v-if="loading" class="text-center py-10">Loading...</div>
    <div v-else class="space-y-4">
      <div v-for="item in feed" :key="item.id" class="p-4 border rounded hover:shadow-lg transition">
        <h2 class="text-xl font-semibold">{{ item.title }}</h2>
        <p class="text-gray-600 text-sm mt-1">by {{ item.author.username }} • {{ item.created_at }}</p>
        <div v-if="item.content_html || item.content" class="prose prose-sm mt-2 line-clamp-4" v-html="item.content_html || item.content"></div>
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
