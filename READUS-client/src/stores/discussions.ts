import { defineStore } from 'pinia';
import { branchesApi, discussionsApi, messagesApi, reactionsApi } from '@/api/endpoints';
import type { Branch, Discussion, Message, ReactionType } from '@/types';

export const useDiscussionsStore = defineStore('discussions', {
  state: () => ({
    branches: [] as Branch[],
    discussions: [] as Discussion[],
    currentDiscussion: null as Discussion | null,
    messages: [] as Message[],
    cursor: null as string | null,
    loading: false
  }),

  actions: {
    async fetchBranches() {
      this.branches = await branchesApi.list();
    },

    async fetchDiscussions(branchId?: string, cursor?: string) {
      this.loading = true;
      try {
        const params: { branch_id?: string; cursor?: string } = {};
        if (branchId) params.branch_id = branchId;
        if (cursor) params.cursor = cursor;

        const data = await discussionsApi.list(params);
        this.discussions = cursor ? [...this.discussions, ...data.items] : data.items;
        this.cursor = data.next_cursor || null;
      } finally {
        this.loading = false;
      }
    },

    async fetchDiscussion(id: string) {
      this.currentDiscussion = await discussionsApi.get(id);
    },

    async createDiscussion(data: { branch_id: string; title: string; content: string; message_content?: string }) {
      const res = await discussionsApi.create(data);
      return res;
    },

    async updateDiscussion(id: string, data: { title: string; content: string }) {
      const updated = await discussionsApi.update(id, data);
      if (this.currentDiscussion?.id === id) this.currentDiscussion = updated;
      return updated;
    },

    async fetchMessages(discussionId: string) {
      this.messages = await messagesApi.listByDiscussion(discussionId);
    },

    async postReply(discussionId: string, content: string, parentId?: string) {
      const data = await messagesApi.create({
        discussion_id: discussionId,
        parent_message_id: parentId || null,
        content
      });
      this.messages.push(data);
      return data;
    },

    async toggleReaction(messageId: string, type: ReactionType) {
      const reaction = await reactionsApi.addMessageReaction(messageId, { type });
      const msg = this.messages.find(m => m.id === messageId);
      if (msg) {
        if (!msg.my_reactions) msg.my_reactions = [];
        if (!msg.my_reactions.includes(type)) {
          msg.my_reactions.push(type);
          if (type === 1) msg.like_count = (msg.like_count || 0) + 1;
          if (type === 2) msg.dislike_count = (msg.dislike_count || 0) + 1;
        }
      }
      return reaction;
    }
  }
});
