// The site's link to its API (the backend/ folder).
//
// VITE_API_URL names the API, e.g. http://localhost:8000. Without it the site
// runs as it always has: its own built-in content, and letters through WhatsApp.
// So a missing, asleep or broken API never breaks the site.

export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

// fetch, with a time limit: a free host that is asleep can take a minute to wake.
export async function api(path, { timeout = 15000, ...options } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(API_URL + path, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}
