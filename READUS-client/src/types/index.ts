export interface User { id: string; email: string; username: string; avatar_url?: string; }
export interface Profile { id: string; user_id: string; bio: string; location: string; }
export interface Discussion { id: string; branch_id: string; title: string; slug: string; content: string; view_count: number; reply_count: number; created_at: string; }
export interface Message { id: string; discussion_id: string; parent_message_id?: string; content: string; created_at: string; author: User; }
export interface Reaction { id: string; message_id: string; type: number; } // 1=Like, 2=Dislike, 3=Helpful
export interface Upload { id: string; status: 'PENDING_PROCESSING' | 'PROCESSING' | 'PROCESSED' | 'FAILED'; processed_urls?: { thumbnail: string; full: string }; }
export interface AuthResponse { access_token: string; refresh_token: string; expires_in: number; token_type: string; }
export interface Branch { id: string; name: string; slug: string; description: string; }
export interface FeedItem {
  type: 'DISCUSSION' | 'MESSAGE';
  id: string;
  title?: string;
  content?: string;
  relevance_score: number;
  author: { id: string; username: string };
  created_at: string;
  view_count?: number;
  reply_count?: number;
}
