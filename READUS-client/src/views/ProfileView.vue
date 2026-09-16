<template>
  <div class="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">Profile Settings</h2>
      <button @click="handleLogout" class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Logout</button>
    </div>

    <div v-if="loading" class="text-center py-10">Loading profile...</div>
    <div v-else class="space-y-6">
      <div class="flex items-center gap-4">
        <div v-if="profile?.avatar_url" class="w-20 h-20 rounded-full bg-gray-200 overflow-hidden">
          <img :src="profile.avatar_url" alt="Avatar" class="w-full h-full object-cover">
        </div>
        <div>
          <h3 class="text-xl font-semibold">{{ profile?.user_id || 'User' }}</h3>
          <p class="text-gray-500">{{ profile?.bio || 'No bio yet' }}</p>
        </div>
      </div>

      <form @submit.prevent="handleUpdate" class="space-y-4 border-t pt-6">
        <div>
          <label class="block text-sm font-medium mb-1">Bio</label>
          <textarea v-model="form.bio" rows="3" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Location</label>
          <input v-model="form.location" type="text" class="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <button type="submit" :disabled="saving" class="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
          {{ saving ? 'Saving...' : 'Update Profile' }}
        </button>
      </form>
      <p v-if="success" class="text-green-600 text-sm">Profile updated successfully!</p>
      <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api/client';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();
const loading = ref(true);
const saving = ref(false);
const error = ref('');
const success = ref(false);
const profile = ref<any>(null);
const form = ref({ bio: '', location: '' });

onMounted(async () => {
  try {
    const { data } = await api.get('/users/me');
    profile.value = data;
    form.value = { bio: data.bio || '', location: data.location || '' };
  } catch {
    router.push('/login');
  } finally {
    loading.value = false;
  }
});

const handleUpdate = async () => {
  saving.value = true;
  error.value = '';
  success.value = false;
  try {
    await api.put('/users/me', { bio: form.value.bio, location: form.value.location });
    profile.value = { ...profile.value, ...form.value };
    success.value = true;
    setTimeout(() => success.value = false, 3000);
  } catch (err: any) {
    error.value = err.response?.data?.detail || 'Failed to update profile';
  } finally {
    saving.value = false;
  }
};

const handleLogout = async () => {
  await auth.logout();
  router.push('/login');
};
</script>
