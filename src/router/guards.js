import { useAuthStore } from '@/stores/auth';

// Protects routes flagged with meta: { requiresAuth: true }
// (any logged-in user or admin, matching the `role:user,admin` backend group)
export function requireUserAuth(to, from, next) {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'Login', query: { redirect: to.fullPath } });
  }
  return next();
}

// Protects routes flagged with meta: { requiresAdmin: true }
// (matches the `role:admin` backend group). Logged-in non-admins get
// bounced to Home rather than Login, since they ARE authenticated —
// they just lack permission.
export function requireAdminAuth(to, from, next) {
  const auth = useAuthStore();
  if (to.meta.requiresAdmin) {
    if (!auth.isAuthenticated) {
      return next({ name: 'AdminLogin' });
    }
    if (!auth.isAdmin) {
      return next({ name: 'Home' });
    }
  }
  return next();
}

// Keeps a logged-in user away from /login and /register
export function redirectIfAuthenticated(to, from, next) {
  const auth = useAuthStore();
  if (to.meta.guestOnly && auth.isAuthenticated) {
    return next({ name: auth.isAdmin ? 'AdminDashboard' : 'Home' });
  }
  return next();
}