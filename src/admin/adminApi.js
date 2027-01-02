// The admin's calls to the API. The token from signing in is kept for this browser tab
// only (sessionStorage), so closing the tab signs out.
import { api } from '../lib/api';

const KEY = 'cd-admin-token';

export const getToken = () => sessionStorage.getItem(KEY);
export const signOut = () => sessionStorage.removeItem(KEY);

/** Thrown for any answer that is not OK; `status` is the HTTP code, `message` says why. */
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// FastAPI explains errors in `detail`: a sentence, or a list of {loc, msg} for bad fields.
function explain(detail) {
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail))
    return detail
      .map((d) => `${(d.loc || []).filter((p) => p !== 'body').join(' → ')}: ${d.msg}`)
      .join('\n');
  return 'Something went wrong.';
}

async function call(path, { method = 'GET', json, form, body } = {}) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (json !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(json);
  } else if (form) {
    body = form;
  }
  let response;
  try {
    response = await api(path, { method, headers, body, timeout: 60000 });
  } catch {
    throw new ApiError(0, 'The API did not answer. If it was asleep, try again in a minute.');
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && token) signOut();
    throw new ApiError(response.status, explain(data.detail));
  }
  return data;
}

export async function signIn(email, password) {
  const form = new URLSearchParams({ username: email, password });
  const { access_token } = await call('/api/auth/login', { method: 'POST', form });
  sessionStorage.setItem(KEY, access_token);
}

export const me = () => call('/api/auth/me');

export const messages = {
  list: ({ status, page }) =>
    call(
      `/api/admin/messages?${new URLSearchParams({ ...(status && { status }), page, size: 20 })}`,
    ),
  setStatus: (id, status) =>
    call(`/api/admin/messages/${id}`, { method: 'PATCH', json: { status } }),
  remove: (id) => call(`/api/admin/messages/${id}`, { method: 'DELETE' }),
};

/** kind: 'projects', 'services' or 'stats'. */
export const content = {
  list: (kind) => call(`/api/admin/${kind}`),
  add: (kind, item) => call(`/api/admin/${kind}`, { method: 'POST', json: item }),
  save: (kind, slug, item) => call(`/api/admin/${kind}/${slug}`, { method: 'PATCH', json: item }),
  remove: (kind, slug) => call(`/api/admin/${kind}/${slug}`, { method: 'DELETE' }),
};

/** Uploads an image; returns its public URL. folder: 'projects' or 'services'. */
export async function upload(folder, file) {
  const form = new FormData();
  form.append('file', file);
  const { url } = await call(`/api/admin/uploads/${folder}`, { method: 'POST', form });
  return url;
}

export const admins = {
  list: () => call('/api/admin/admins'),
  add: (email, password) =>
    call('/api/admin/admins', { method: 'POST', json: { email, password } }),
  setActive: (id, active) => call(`/api/admin/admins/${id}`, { method: 'PATCH', json: { active } }),
};

export const changePassword = (current_password, new_password) =>
  call('/api/auth/password', { method: 'POST', json: { current_password, new_password } });
