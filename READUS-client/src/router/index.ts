import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes = [
  { path: '/', component: () => import('@/views/HomeView.vue') },
  { path: '/login', component: () => import('@/views/LoginView.vue'), meta: { guest: true } },
  { path: '/register', component: () => import('@/views/RegisterView.vue'), meta: { guest: true } },
  { path: '/profile', component: () => import('@/views/ProfileView.vue'), meta: { requiresAuth: true } },
  { path: '/feed', component: () => import('@/views/FeedView.vue'), meta: { requiresAuth: true } },
  { path: '/discussion/:id', component: () => import('@/views/DiscussionView.vue'), meta: { requiresAuth: true } },
  { path: '/discussion/new', component: () => import('@/views/EditDiscussionView.vue'), meta: { requiresAuth: true } },
  { path: '/discussion/:id/edit', component: () => import('@/views/EditDiscussionView.vue'), meta: { requiresAuth: true } },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.token) return '/login';
  if (to.meta.guest && auth.token) return '/feed';
});

export default router;
