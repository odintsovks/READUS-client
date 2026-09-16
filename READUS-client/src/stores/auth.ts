import { defineStore } from 'pinia';
import api from '@/api/client';
import type { User, Profile, AuthResponse } from '@/types';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    profile: null as Profile | null,
    token: localStorage.getItem('access_token') || null,
    loading: false,
  }),
  getters: {
    isAuthenticated: (s) => !!s.token,
    isLoggedIn: (s) => !!s.token && !!s.user,
  },
  actions: {
    async login(email: string, password: string) {
      this.loading = true;
      try {
        const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
        this.setToken(data.access_token);
        await this.fetchProfile();
      } finally {
        this.loading = false;
      }
    },

    async register(email: string, password: string, username: string) {
      this.loading = true;
      try {
        const { data } = await api.post<AuthResponse>('/auth/register', { email, password, username });
        this.setToken(data.access_token);
        await this.fetchProfile();
      } finally {
        this.loading = false;
      }
    },

    async logout() {
      try {
        await api.post('/auth/logout');
      } finally {
        this.clearToken();
      }
    },

    async fetchProfile() {
      try {
        const { data } = await api.get('/users/me');
        this.user = data;
        this.profile = data;
      } catch (err) {
        this.clearToken();
        throw err;
      }
    },

    async updateProfile(bio: string, location: string) {
      await api.put('/users/me', { bio, location });
      await this.fetchProfile();
    },

    setToken(token: string) {
      this.token = token;
      localStorage.setItem('access_token', token);
    },

    clearToken() {
      this.token = null;
      this.user = null;
      this.profile = null;
      localStorage.removeItem('access_token');
    },
  },
});
