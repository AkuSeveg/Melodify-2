import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Cari musik dari YouTube Music
 * @param {string} query  - Kata kunci pencarian
 * @param {number} limit  - Jumlah hasil (1–15, default 10)
 * @returns {Promise<Array>} - Array hasil pencarian
 */
export async function searchMusic(query, limit = 10) {
  const { data } = await api.get('/api/search', {
    params: { q: query, limit },
  });
  return data.results;
}

export default api;
