import { defineStore } from 'pinia';
import api from '@/api/client';
import type { Branch, Discussion, Message } from '@/types';

export const useDiscussionsStore = defineStore('discussions', {
  state: () => ({
    branches: [] as Branch[],
    discussions: [] as Discussion[],
    currentDiscussion: null as Discussion | null,
    messages: [] as Message[],
    loading: false,
    error: '',
  }),
  getters: {
    isLoading: (s) => s.loading,
    hasDiscussions: (s) => s.discussions.length > 0,
  },
  actions: {
    async fetchBranches() {
      try {
        const { data } = await api.get('/branches');
        this.branches = data;
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to load branches';
      }
    },

    async fetchDiscussions(branchId?: string, cursor?: string) {
      this.loading = true;
      this.error = '';
      try {
        const params: Record<string, string> = {};
        if (branchId) params.branch_id = branchId;
        if (cursor) params.cursor = cursor;
        const { data } = await api.get('/discussions', { params });
        this.discussions = cursor ? [...this.discussions, ...data.items] : data.items;
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to load discussions';
      } finally {
        this.loading = false;
      }
    },

    async fetchDiscussion(id: string) {
      this.loading = true;
      try {
        const { data } = await api.get(`/discussions/${id}`);
        this.currentDiscussion = data;
        await this.fetchMessages(id);
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to load discussion';
      } finally {
        this.loading = false;
      }
    },

    async createDiscussion(data: { branch_id: string; title: string; content: string; message_content?: string }) {
      try {
        const { data: res } = await api.post('/discussions', data);
        this.discussions.unshift(res);
        return res;
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to create discussion';
        throw err;
      }
    },

    async updateDiscussion(id: string, data: { title: string; content: string }) {
      try {
        const { data: updated } = await api.put(`/discussions/${id}`, data);
        if (this.currentDiscussion?.id === id) this.currentDiscussion = updated;
        this.discussions = this.discussions.map(d => d.id === id ? updated : d);
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to update discussion';
        throw err;
      }
    },

    async fetchMessages(discussionId: string) {
      try {
        const { data } = await api.get(`/discussions/${discussionId}/messages`);
        this.messages = data;
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to load messages';
      }
    },

    async postReply(discussionId: string, content: string, parentId?: string) {
      try {
        const { data } = await api.post('/messages', {
          discussion_id: discussionId,
          parent_message_id: parentId || null,
          content,
        });
        this.messages.push(data);
        // Update reply count optimistically
        if (this.currentDiscussion?.id === discussionId) {
          this.currentDiscussion.reply_count = (this.currentDiscussion.reply_count || 0) + 1;
        }
        return data;
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to post reply';
        throw err;
      }
    },

    async toggleReaction(messageId: string, type: number) {
      try {
        await api.post(`/messages/${messageId}/reactions`, { type });
        // Optimistic UI: toggle reaction state in messages array
        this.messages = this.messages.map(m => {
          if (m.id === messageId) {
            const reactions = m.reactions || [];
            const exists = reactions.some(r => r.type === type);
            return {
              ...m,
              reactions: exists ? reactions.filter(r => r.type !== type) : [...reactions, { type }],
              like_count: m.like_count + (type === 1 ? (exists ? -1 : 1) : 0),
              dislike_count: m.dislike_count + (type === 2 ? (exists ? -1 : 1) : 0),
            };
          }
          return m;
        });
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to react';
      }
    },

    reset() {
      this.currentDiscussion = null;
      this.messages = [];
      this.error = '';
    },
  },
});
