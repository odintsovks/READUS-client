import { defineStore } from 'pinia';
import api from '@/api/client';
import type { FeedItem } from '@/types';

export const useFeedStore = defineStore('feed', {
  state: () => ({
    items: [] as FeedItem[],
    cursor: '',
    hasMore: true,
    loading: false,
    error: '',
  }),
  getters: {
    isEmpty: (s) => s.items.length === 0,
    isLoading: (s) => s.loading,
  },
  actions: {
    async fetchFeed(initialCursor = '') {
      this.loading = true;
      this.error = '';
      try {
        const { data } = await api.get('/feed', { params: { cursor: initialCursor || this.cursor, limit: 20 } });
        this.items = initialCursor ? [...this.items, ...data.items] : data.items;
        this.cursor = data.next_cursor || '';
        this.hasMore = !!data.next_cursor;
      } catch (err: any) {
        this.error = err.response?.data?.detail || 'Failed to load feed';
      } finally {
        this.loading = false;
      }
    },

    async loadMore() {
      if (!this.hasMore || this.loading) return;
      await this.fetchFeed(this.cursor);
    },

    async trackEvent(eventType: 'VIEW_DISCUSSION' | 'REACTION' | 'POST', entityId: string, pageUrl: string) {
      try {
        await api.post('/analytics/events', {
          user_id: this.$state.token ? 'current-user' : 'anonymous',
          event_type: eventType,
          entity_id: entityId,
          page_url: pageUrl,
        });
      } catch {
        // Analytics are best-effort; don't break UX
      }
    },

    reset() {
      this.items = [];
      this.cursor = '';
      this.hasMore = true;
      this.error = '';
    },
  },
});
