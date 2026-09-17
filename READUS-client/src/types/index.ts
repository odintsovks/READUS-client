// ---------- Shared ----------

/** 1 = Like, 2 = Dislike, 3 = Helpful */
export type ReactionType = 1 | 2 | 3;

export interface Paginated<T> {
  items: T[];
  next_cursor?: string | null;
}

// ---------- 1. User & Authentication Service ----------

export interface User { id: string; email: string; username: string; avatar_url?: string; }
export interface Profile { id: string; user_id: string; bio: string; location: string; }

/** GET /users/me response — user fields merged with profile */
export interface UserProfile extends User { bio?: string; location?: string; }

export interface LoginRequest { email: string; password: string; }
export interface RegisterRequest { email: string; password: string; username: string; }
export interface AuthResponse { access_token: string; refresh_token: string; expires_in: number; token_type: string; }
export interface ProfileUpdateRequest { bio: string; location: string; }

// ---------- 2. Content (Text) Service ----------

export interface Branch { id: string; name: string; slug: string; description: string; }

export interface Discussion {
  id: string;
  branch_id: string;
  title: string;
  slug: string;
  content: string;
  content_html?: string;
  view_count: number;
  reply_count: number;
  created_at: string;
}

export interface DiscussionCreateRequest {
  branch_id: string;
  title: string;
  content: string;
  message_content?: string;
}

export interface DiscussionUpdateRequest {
  title?: string;
  content?: string;
}

export interface Message {
  id: string;
  discussion_id: string;
  parent_message_id?: string | null;
  content: string;
  content_html?: string;
  created_at: string;
  author: User;
  like_count?: number;
  dislike_count?: number;
  my_reactions?: ReactionType[];
}

export interface MessageCreateRequest {
  discussion_id: string;
  /** null for a root comment */
  parent_message_id: string | null;
  content: string;
}

export interface MessageUpdateRequest {
  content: string;
}

export interface Reaction { id: string; message_id: string; type: ReactionType; }
export interface ReactionCreateRequest { type: ReactionType; }

// ---------- 3. Media Service ----------

export type MediaStatus = 'PENDING' | 'PENDING_PROCESSING' | 'PROCESSING' | 'PROCESSED' | 'FAILED';
export type MediaParentEntityType = 'MESSAGE' | 'DISCUSSION';

export interface Upload {
  id: string;
  status: MediaStatus;
  processed_urls?: { thumbnail: string; full: string };
}

export interface MediaUploadInitRequest {
  file_name: string;
  content_type: string;
  parent_entity_type: MediaParentEntityType;
  parent_entity_id: string;
}

export interface MediaUploadInitResponse {
  upload_id: string;
  s3_upload_url: string;
  status: MediaStatus;
}

export interface MediaStatusResponse {
  id: string;
  status: MediaStatus;
  processed_urls?: { thumbnail: string; full: string };
}

// ---------- 4. Feed Service ----------

export interface FeedItem {
  type: 'DISCUSSION' | 'MESSAGE';
  id: string;
  title?: string;
  content?: string;
  /** Sanitized HTML rendered from the post content (markdown → safe HTML) */
  content_html?: string;
  relevance_score: number;
  author: { id: string; username: string };
  created_at: string;
  view_count?: number;
  reply_count?: number;
}

export interface FeedQueryParams {
  /** Snowflake ID cursor for pagination */
  cursor?: string;
  limit?: number;
}

/** Spec enum: VIEW | REACTION | POST (VIEW_DISCUSSION kept for existing call sites) */
export type AnalyticsEventType = 'VIEW' | 'VIEW_DISCUSSION' | 'REACTION' | 'POST';

export interface AnalyticsEventRequest {
  user_id: string;
  event_type: AnalyticsEventType;
  entity_id: string;
  page_url: string;
}
