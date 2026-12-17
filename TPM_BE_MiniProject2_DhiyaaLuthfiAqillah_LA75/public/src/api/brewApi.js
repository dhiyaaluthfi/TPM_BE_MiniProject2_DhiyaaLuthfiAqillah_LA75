// =====================================================
// brewApi.js - Klien REST API menggunakan fetch() & async/await
// =====================================================

const API_BASE =
  window.location.port === '3000' ? '/api' : 'http://localhost:3000/api';

const request = async (endpoint, options = {}, { forceError = false } = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(forceError ? { 'X-Simulate-Error': 'true' } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      payload?.message || `Permintaan gagal dengan status ${response.status}.`;
    const err = new Error(message);
    err.status = response.status;
    err.errors = payload?.errors || null;
    throw err;
  }

  return payload;
};

export const fetchMethods = async () => {
  const res = await request('/methods');
  return res.data || [];
};

export const fetchBrews = async ({ search = '', sort = 'terbaru' } = {}) => {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (sort) params.set('sort', sort);
  const query = params.toString() ? `?${params.toString()}` : '';
  const res = await request(`/brews${query}`);
  return res.data || [];
};

export const createBrew = async (data, opts = {}) => {
  const res = await request(
    '/brews',
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
    opts
  );
  return res.data;
};

export const updateBrew = async (id, data, opts = {}) => {
  const res = await request(
    `/brews/${id}`,
    {
      method: 'PUT',
      body: JSON.stringify(data),
    },
    opts
  );
  return res.data;
};

export const deleteBrew = async (id, opts = {}) => {
  await request(`/brews/${id}`, { method: 'DELETE' }, opts);
};
