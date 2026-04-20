import { useRef, useEffect, useCallback } from 'react';
import useMelodifyStore from '../store/useStore.js';
import { searchMusic as fetchMusic } from '../services/api.js';
import {
  SearchBar, FilterBar, MusicCard,
  SkeletonGrid, DetailPanel, MiniPlayer,
} from '../components/index.js';
import styles from './Home.module.css';

const HINTS = ['Hindia', 'Tulus', 'Bernadya', 'Pamungkas', 'Kunto Aji', 'Raisa'];

export default function Home() {
  const {
    query, setQuery,
    results, filtered, loading, searched, error,
    nowPlaying, progress, detail,
    history, sortBy, filterDur,
    setNowPlaying, clearPlayer, setProgress,
    setDetail, pushHistory, clearHistory,
    setLoading, setSearchResult, setError,
    setSortBy, setFilterDur,
  } = useMelodifyStore();

  const timerRef = useRef(null);

  /* ── Search ───────────────────────────────────────────────── */
  const doSearch = useCallback(async (q) => {
    if (!q?.trim()) return;
    setLoading(true);
    pushHistory(q.trim());
    try {
      const data = await fetchMusic(q.trim(), 10);
      setSearchResult(data);
    } catch (err) {
      setError(err.message || 'Gagal mengambil data.');
    }
  }, [setLoading, pushHistory, setSearchResult, setError]);

  /* ── Player timer ─────────────────────────────────────────── */
  useEffect(() => {
    if (!nowPlaying) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(timerRef.current); return 100; }
        return p + (100 / nowPlaying.duration.seconds) * 0.5;
      });
    }, 500);
    return () => clearInterval(timerRef.current);
  }, [nowPlaying, setProgress]);

  const play = useCallback((track) => setNowPlaying(track), [setNowPlaying]);

  const handleToggle = () => {
    if (progress >= 100) setProgress(0);
    else clearInterval(timerRef.current);
  };

  return (
    <div className={styles.root} style={{ paddingBottom: nowPlaying ? 76 : 0 }}>
      <div className={styles.noise} />

      {/* ── Header ─────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.logo}>Melo<em>dify</em></div>
        <SearchBar
          query={query}
          onChange={setQuery}
          onSearch={() => doSearch(query)}
          loading={loading}
          history={history}
          onPickHistory={(h) => { setQuery(h); doSearch(h); }}
          onClearHistory={clearHistory}
        />
      </header>

      {/* ── Filter bar ─────────────────────────────────────── */}
      {searched && !loading && (
        <FilterBar
          filterDur={filterDur}
          sortBy={sortBy}
          onFilterDur={setFilterDur}
          onSortBy={setSortBy}
          count={filtered.length}
        />
      )}

      {/* ── Hero ───────────────────────────────────────────── */}
      {!searched && !loading && !error && (
        <div className={styles.hero}>
          <div className={styles.heroOrb} />
          <h1>Temukan musik<br /><em>favoritmu.</em></h1>
          <p>Cari jutaan lagu langsung dari database YouTube Music.<br />Klik kartu untuk melihat detail lengkap.</p>
          <div className={styles.hints}>
            {HINTS.map(h => (
              <button key={h} className={styles.hintPill} onClick={() => { setQuery(h); doSearch(h); }}>{h}</button>
            ))}
          </div>
        </div>
      )}

      {/* ── Error ──────────────────────────────────────────── */}
      {error && (
        <div className={styles.empty}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>⚠️</div>
          <h3>Gagal memuat data</h3>
          <p>{error}</p>
          <button className={styles.retryBtn} onClick={() => doSearch(query)}>Coba lagi</button>
        </div>
      )}

      {/* ── Skeleton ───────────────────────────────────────── */}
      {loading && <div className={styles.section}><SkeletonGrid /></div>}

      {/* ── Results ────────────────────────────────────────── */}
      {searched && !loading && filtered.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Hasil Pencarian</h2>
            <span>"{query}" — {filtered.length} lagu</span>
          </div>
          <div className="mel-grid">
            {filtered.map((item, i) => (
              <MusicCard
                key={item.data.id}
                item={item}
                idx={i}
                isPlaying={nowPlaying?.id === item.data.id}
                onPlay={play}
                onDetail={setDetail}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Empty state ─────────────────────────────────────── */}
      {searched && !loading && filtered.length === 0 && !error && (
        <div className={styles.empty}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>🎵</div>
          <h3>{results.length > 0 ? 'Tidak ada hasil sesuai filter' : 'Tidak ada hasil'}</h3>
          <p>{results.length > 0 ? 'Coba ubah filter atau urutan tampilan.' : 'Coba kata kunci lain atau periksa ejaan.'}</p>
        </div>
      )}

      {/* ── Detail Panel ────────────────────────────────────── */}
      {detail && (
        <DetailPanel
          track={detail}
          isPlaying={nowPlaying?.id === detail.id}
          onClose={() => setDetail(null)}
          onPlay={(t) => { play(t); setDetail(null); }}
        />
      )}

      {/* ── Mini Player ─────────────────────────────────────── */}
      {nowPlaying && (
        <MiniPlayer
          track={nowPlaying}
          progress={progress}
          onSeek={setProgress}
          onClose={clearPlayer}
          onToggle={handleToggle}
        />
      )}
    </div>
  );
}
