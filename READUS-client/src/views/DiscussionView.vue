<template>
  <div class="max-w-4xl mx-auto mt-8 p-4">
    <h1 class="text-3xl font-bold">{{ discussion?.title }}</h1>
    <div class="mt-4 prose max-w-none" v-html="discussion?.content_html || discussion?.content"></div>

    <div class="mt-8 border-t pt-4">
      <h2 class="text-xl font-semibold mb-4">Messages ({{ messages.length }})</h2>
      <div v-for="msg in messages" :key="msg.id" class="mb-4 p-3 border rounded bg-gray-50">
        <p class="font-medium">{{ msg.author.username }} • {{ msg.created_at }}</p>
        <p class="mt-1" v-html="msg.content_html || msg.content"></p>
        <div class="mt-2 flex gap-3 text-sm text-gray-500">
          <button @click="toggleReaction(msg.id, 1)" :class="msg.my_reactions?.includes(1) ? 'text-blue-500' : ''">👍 {{ msg.like_count }}</button>
          <button @click="toggleReaction(msg.id, 2)" :class="msg.my_reactions?.includes(2) ? 'text-red-500' : ''">👎 {{ msg.dislike_count }}</button>
        </div>
      </div>

      <form @submit.prevent="postReply" class="mt-6">
        <textarea v-model="replyContent" class="w-full p-3 border rounded" rows="3" placeholder="Write a reply..." required></textarea>
        <button type="submit" class="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Post Reply</button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '@/api/client';
import type { Discussion, Message } from '@/types';

const route = useRoute();
const discussion = ref<Discussion | null>(null);
const messages = ref<Message[]>([]);
const replyContent = ref('');

onMounted(async () => {
  const res = await api.get(`/discussions/${route.params.id}`);
  discussion.value = res.data;
  const msgs = await api.get(`/discussions/${route.params.id}/messages`);
  messages.value = msgs.data;
  // Track analytics event
  await api.post('/analytics/events', { user_id: 'current-user', event_type: 'VIEW_DISCUSSION', entity_id: route.params.id, page_url: `/discussion/${route.params.id}` });
});

const postReply = async () => {
  await api.post('/messages', {
    discussion_id: route.params.id,
    parent_message_id: null,
    content: replyContent.value
  });
  replyContent.value = '';
  // Refetch messages
  const msgs = await api.get(`/discussions/${route.params.id}/messages`);
  messages.value = msgs.data;
};

const toggleReaction = async (msgId: string, type: number) => {
  await api.post(`/messages/${msgId}/reactions`, { type });
  // Optimistic UI update or refetch
};
</script>
