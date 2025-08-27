// src/services/unsplash.js
const BASE = 'https://api.unsplash.com';
const KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

if (!KEY || KEY.length < 10) {
  console.warn('[Unsplash] Falta o es inválida VITE_UNSPLASH_ACCESS_KEY en .env');
}

async function api(path, params = {}) {
  const url = new URL(BASE + path);
  for (const [k, v] of Object.entries(params)) {
    if (v != null && v !== '') url.searchParams.set(k, v);
  }

  const res = await fetch(url, {
    headers: {
      'Accept-Version': 'v1',
      'Authorization': `Client-ID ${KEY}`, // <- clave aquí
    },
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      if (Array.isArray(data?.errors) && data.errors.length) {
        message = data.errors.join(', ');
      } else if (data?.error_description) {
        message = data.error_description;
      }
    } catch {}
    throw new Error(message);
  }
  return res.json();
}

export async function getInitialPhotos(query, perPage = 30) {
  const data = await api('/search/photos', { query, per_page: perPage, page: 1 });
  return data.results || [];
}

export async function searchPhotos(query, page = 1, perPage = 30) {
  const data = await api('/search/photos', { query, page, per_page: perPage });
  return data.results || [];
}
