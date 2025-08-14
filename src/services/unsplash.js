const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const APP_NAME = import.meta.env.VITE_UNSPLASH_APP_NAME || 'ClonProyectoVite';

if (!accessKey) console.error('❌ Falta VITE_UNSPLASH_ACCESS_KEY en .env');

const BASE = 'https://api.unsplash.com';

export async function listEditorial(page = 1, perPage = 30) {
  const url = `${BASE}/photos?page=${page}&per_page=${perPage}&order_by=popular&client_id=${accessKey}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error al cargar tendencias');
  return res.json();
}

export async function searchPhotos(query, page = 1, perPage = 30) {
  const url = `${BASE}/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&client_id=${accessKey}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error al buscar fotos en Unsplash');
  const data = await res.json();
  return data.results || [];
}

export function buildAttributionLinks(photo) {
  const utm = `?utm_source=${encodeURIComponent(APP_NAME)}&utm_medium=referral`;
  return {
    user: `${photo.user.links.html}${utm}`,
    photo: `${photo.links.html}${utm}`,
  };
}
