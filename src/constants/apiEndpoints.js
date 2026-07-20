// Matches routes/api.php exactly. Both users and admins authenticate
// through the same endpoints — role is returned in the login/register
// response and used client-side to gate admin routes.

export const AUTH_ENDPOINTS = {
  REGISTER: '/register',
  LOGIN: '/login',
  LOGOUT: '/logout',
  // NOTE: there is currently no GET /user route in routes/api.php.
  // If you add one later (e.g. Route::get('/user', ...) inside the
  // auth:sanctum group), uncomment this and the me() calls in
  // authService.js / stores/auth.js to re-validate the session on
  // page refresh instead of trusting localStorage alone.
  // ME: '/user',
};