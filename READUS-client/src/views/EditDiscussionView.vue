<template>
  <div class="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6">{{ isEdit ? 'Edit Discussion' : 'Create New Discussion' }}</h2>

    <form @submit.prevent="handleSubmit" class="space-y-5">
      <div>
        <label class="block text-sm font-medium mb-1">Branch</label>
        <select v-model="form.branch_id" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" required>
          <option value="" disabled>Select a branch</option>
          <option v-for="branch in branches" :key="branch.id" :value="branch.id">{{ branch.name }}</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Title</label>
        <input v-model="form.title" type="text" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" required />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Content</label>
        <textarea v-model="form.content" rows="6" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" required></textarea>
      </div>

      <div v-if="!isEdit">
        <label class="block text-sm font-medium mb-1">First Message (optional)</label>
        <textarea v-model="form.message_content" rows="4" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
      </div>

      <div class="flex gap-4">
        <button type="submit" :disabled="loading" class="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
          {{ loading ? 'Saving...' : isEdit ? 'Update' : 'Create' }}
        </button>
        <router-link to="/feed" class="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">Cancel</router-link>
      </div>
      <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/api/client';
import type { Branch, Discussion } from '@/types';

const route = useRoute();
const router = useRouter();
const isEdit = computed(() => !!route.params.id);

const loading = ref(false);
const error = ref('');
const branches = ref<Branch[]>([]);
const discussion = ref<Discussion | null>(null);

const form = ref({
  branch_id: '',
  title: '',
  content: '',
  message_content: ''
});

onMounted(async () => {
  try {
    const { data } = await api.get('/branches');
    branches.value = data;

    if (isEdit.value) {
      const { data: disc } = await api.get(`/discussions/${route.params.id}`);
      discussion.value = disc;
      form.value = {
        branch_id: disc.branch_id,
        title: disc.title,
        content: disc.content,
        message_content: ''
      };
    }
  } catch (err: any) {
    error.value = 'Failed to load form data';
  }
});

const handleSubmit = async () => {
  loading.value = true;
  error.value = '';
  try {
    if (isEdit.value) {
      await api.put(`/discussions/${route.params.id}`, {
        title: form.value.title,
        content: form.value.content
      });
    } else {
      await api.post('/discussions', {
        branch_id: form.value.branch_id,
        title: form.value.title,
        content: form.value.content,
        message_content: form.value.message_content
      });
    }
    router.push(`/discussion/${isEdit.value ? route.params.id : 'new'}`);
  } catch (err: any) {
    error.value = err.response?.data?.detail || 'Failed to save discussion';
  } finally {
    loading.value = false;
  }
};
</script>
