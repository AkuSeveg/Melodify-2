import { create } from 'zustand';

const MAX_HISTORY = 8;

const useMelodifyStore = create((set, get) => ({
  query: '', results: [], filtered: [], loading: false, searched: false, error: null,
  nowPlaying: null, progress: 0, detail: null,
  history: (() => { try { return JSON.parse(localStorage.getItem('mel_history') || '[]'); } catch { return []; } })(),
  sortBy: 'default', filterDur: 'all',

  setQuery:    (q) => set({ query: q }),
  setDetail:   (d) => set({ detail: d }),
  setProgress: (p) => set({ progress: p }),
  setNowPlaying: (track) => set({ nowPlaying: track, progress: 0 }),
  clearPlayer:   ()      => set({ nowPlaying: null, progress: 0 }),

  setSortBy: (v) => { set({ sortBy: v }); get()._applyFilter(); },
  setFilterDur: (v) => { set({ filterDur: v }); get()._applyFilter(); },

  _applyFilter: () => {
    const { results, filterDur, sortBy } = get();
    let arr = [...results];
    if (filterDur !== 'all') arr = arr.filter(({ data }) => {
      const s = data.duration.seconds;
      if (filterDur === 'short')  return s < 180;
      if (filterDur === 'medium') return s >= 180 && s < 360;
      if (filterDur === 'long')   return s >= 360;
      return true;
    });
    if (sortBy === 'views')    arr.sort((a, b) => b.data.meta.views - a.data.meta.views);
    if (sortBy === 'dur_asc')  arr.sort((a, b) => a.data.duration.seconds - b.data.duration.seconds);
    if (sortBy === 'dur_desc') arr.sort((a, b) => b.data.duration.seconds - a.data.duration.seconds);
    set({ filtered: arr });
  },

  pushHistory: (q) => {
    const prev = get().history;
    const next = [q, ...prev.filter(x => x !== q)].slice(0, MAX_HISTORY);
    try { localStorage.setItem('mel_history', JSON.stringify(next)); } catch {}
    set({ history: next });
  },
  clearHistory: () => { try { localStorage.removeItem('mel_history'); } catch {} set({ history: [] }); },

  setSearchResult: (results) => set({ results, filtered: results, loading: false, searched: true, error: null, sortBy: 'default', filterDur: 'all' }),
  setLoading: (v) => set({ loading: v, searched: false, results: [], filtered: [], error: null }),
  setError:   (e) => set({ error: e, loading: false }),
}));

export default useMelodifyStore;
