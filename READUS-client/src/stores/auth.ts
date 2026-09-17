import { defineStore } from 'pinia';
import { authApi, usersApi } from '@/api/endpoints';
import type { User, UserProfile } from '@/types';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    profile: null as UserProfile | null,
    token: localStorage.getItem('access_token') || ''
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isLoggedIn: (state) => !!state.token && !!state.user
  },

  actions: {
    async login(email: string, password: string) {
      const data = await authApi.login({ email, password });
      this.token = data.access_token;
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      await this.fetchProfile();
    },

    async register(email: string, password: string, username: string) {
      const data = await authApi.register({ email, password, username });
      this.token = data.access_token;
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
    },

    async logout() {
      try {
        await authApi.logout();
      } finally {
        this.token = '';
        this.user = null;
        this.profile = null;
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }
    },

    async fetchProfile() {
      const data = await usersApi.me();
      this.user = data;
      this.profile = data;
    },

    async updateProfile(bio: string, location: string) {
      const data = await usersApi.updateMe({ bio, location });
      this.profile = data;
    }
  }
});
