import api from './client';
import type {
  AnalyticsEventRequest,
  AuthResponse,
  Branch,
  Discussion,
  DiscussionCreateRequest,
  DiscussionUpdateRequest,
  FeedItem,
  FeedQueryParams,
  LoginRequest,
  MediaStatusResponse,
  MediaUploadInitRequest,
  MediaUploadInitResponse,
  Message,
  MessageCreateRequest,
  MessageUpdateRequest,
  Paginated,
  ProfileUpdateRequest,
  Reaction,
  ReactionCreateRequest,
  ReactionType,
  RegisterRequest,
  Upload,
  UserProfile,
  User,
} from '@/types';

/**
 * Typed endpoint layer for the READUS API.
 * The base path (`/api/v1`) is configured on the shared axios instance in `client.ts`;
 * every function below returns unwrapped response data.
 */

// ---------- 1. User & Authentication Service ----------

export const authApi = {
  /** POST /auth/register */
  register(payload: RegisterRequest): Promise<AuthResponse> {
    return api.post<AuthResponse>('/auth/register', payload).then(r => r.data);
  },

  /** POST /auth/login */
  login(payload: LoginRequest): Promise<AuthResponse> {
    return api.post<AuthResponse>('/auth/login', payload).then(r => r.data);
  },

  /** POST /auth/oauth/{provider} */
  oauth(provider: string, payload?: Record<string, unknown>): Promise<AuthResponse> {
    return api.post<AuthResponse>(`/auth/oauth/${provider}`, payload ?? {}).then(r => r.data);
  },

  /** POST /auth/oauth/{provider}/callback */
  oauthCallback(provider: string, payload?: Record<string, unknown>): Promise<AuthResponse> {
    return api.post<AuthResponse>(`/auth/oauth/${provider}/callback`, payload ?? {}).then(r => r.data);
  },

  /** POST /auth/logout */
  logout(): Promise<void> {
    return api.post('/auth/logout').then(() => undefined);
  },
};

export const usersApi = {
  /** GET /users/me */
  me(): Promise<UserProfile> {
    return api.get<UserProfile>('/users/me').then(r => r.data);
  },

  /** PUT /users/me */
  updateMe(payload: ProfileUpdateRequest): Promise<UserProfile> {
    return api.put<UserProfile>('/users/me', payload).then(r => r.data);
  },

  /** GET /users/{userId} */
  getById(userId: string): Promise<User> {
    return api.get<User>(`/users/${userId}`).then(r => r.data);
  },
};

// ---------- 2. Content (Text) Service ----------

export const branchesApi = {
  /** GET /branches */
  list(): Promise<Branch[]> {
    return api.get<Branch[]>('/branches').then(r => r.data);
  },

  /** GET /branches/{id|slug} */
  get(idOrSlug: string): Promise<Branch> {
    return api.get<Branch>(`/branches/${idOrSlug}`).then(r => r.data);
  },
};

export const discussionsApi = {
  /** GET /discussions */
  list(params?: { branch_id?: string; cursor?: string; limit?: number }): Promise<Paginated<Discussion>> {
    return api.get<Paginated<Discussion>>('/discussions', { params }).then(r => r.data);
  },

  /** GET /discussions/{id|slug} */
  get(idOrSlug: string): Promise<Discussion> {
    return api.get<Discussion>(`/discussions/${idOrSlug}`).then(r => r.data);
  },

  /** POST /discussions */
  create(payload: DiscussionCreateRequest): Promise<Discussion> {
    return api.post<Discussion>('/discussions', payload).then(r => r.data);
  },

  /** PUT /discussions/{id} */
  update(id: string, payload: DiscussionUpdateRequest): Promise<Discussion> {
    return api.put<Discussion>(`/discussions/${id}`, payload).then(r => r.data);
  },

  /** DELETE /discussions/{id} */
  remove(id: string): Promise<void> {
    return api.delete(`/discussions/${id}`).then(() => undefined);
  },
};

export const messagesApi = {
  /** GET /discussions/{id}/messages */
  listByDiscussion(discussionId: string): Promise<Message[]> {
    return api.get<Message[]>(`/discussions/${discussionId}/messages`).then(r => r.data);
  },

  /** POST /messages */
  create(payload: MessageCreateRequest): Promise<Message> {
    return api.post<Message>('/messages', payload).then(r => r.data);
  },

  /** PUT /messages/{id} */
  update(id: string, payload: MessageUpdateRequest): Promise<Message> {
    return api.put<Message>(`/messages/${id}`, payload).then(r => r.data);
  },
};

export const reactionsApi = {
  /** POST /discussions/{id}/reactions */
  addDiscussionReaction(discussionId: string, payload: ReactionCreateRequest): Promise<Reaction> {
    return api.post<Reaction>(`/discussions/${discussionId}/reactions`, payload).then(r => r.data);
  },

  /** POST /messages/{id}/reactions */
  addMessageReaction(messageId: string, payload: ReactionCreateRequest): Promise<Reaction> {
    return api.post<Reaction>(`/messages/${messageId}/reactions`, payload).then(r => r.data);
  },

  /** DELETE /discussions/{id}/reactions/{reactionType} */
  removeDiscussionReaction(discussionId: string, reactionType: ReactionType): Promise<void> {
    return api.delete(`/discussions/${discussionId}/reactions/${reactionType}`).then(() => undefined);
  },
};

// ---------- 3. Media Service ----------

export const mediaApi = {
  /** POST /media/upload — initiates a presigned S3 upload (202) */
  initUpload(payload: MediaUploadInitRequest): Promise<MediaUploadInitResponse> {
    return api.post<MediaUploadInitResponse>('/media/upload', payload).then(r => r.data);
  },

  /** POST /media/upload/{uploadId} — finalizes after the S3 PUT succeeds */
  finalizeUpload(uploadId: string): Promise<void> {
    return api.post(`/media/upload/${uploadId}`).then(() => undefined);
  },

  /** GET /media/{id} */
  get(id: string): Promise<Upload> {
    return api.get<Upload>(`/media/${id}`).then(r => r.data);
  },

  /** GET /media/{id}/status */
  getStatus(id: string): Promise<MediaStatusResponse> {
    return api.get<MediaStatusResponse>(`/media/${id}/status`).then(r => r.data);
  },
};

// ---------- 4. Feed Service ----------

export const feedApi = {
  /** GET /feed — cursor-based pagination (Snowflake ID cursor) */
  get(params?: FeedQueryParams): Promise<Paginated<FeedItem>> {
    return api.get<Paginated<FeedItem>>('/feed', { params }).then(r => r.data);
  },

  /** POST /analytics/events (internal) */
  trackEvent(payload: AnalyticsEventRequest): Promise<void> {
    return api.post('/analytics/events', payload).then(() => undefined);
  },
};
