export const AUTH_COOKIE_NAME = 'auth_token';
const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

export function setAuthCookie(value, maxAgeSeconds = ONE_DAY_IN_SECONDS) {
  if (typeof document === 'undefined') return;
  document.cookie = `${AUTH_COOKIE_NAME}=${value}; path=/; max-age=${maxAgeSeconds}`;
}

export function clearAuthCookie() {
  if (typeof document === 'undefined') return;
  document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0`;
}

