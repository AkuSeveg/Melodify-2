import { useRef } from 'react';

export default function SearchBar({ query, onChange, onSearch, loading, history, onPickHistory, onClearHistory }) {
  const inputRef = useRef(null);
  const showDrop = history.length > 0;

  return (
    <div className="mel-search-outer">
      <div className="mel-search-wrap">
        <span className="mel-search-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => onChange(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { onSearch(); inputRef.current?.blur(); } }}
          placeholder="Cari lagu, artis, album..."
          autoComplete="off"
        />
        <button className="mel-search-btn" onClick={onSearch} disabled={loading || !query.trim()}>
          {loading ? 'Mencari...' : 'Cari'}
        </button>
      </div>

      {/* History Dropdown */}
      {showDrop && (
        <div className="mel-hist-drop">
          <div className="mel-hist-head">
            <span>Riwayat pencarian</span>
            <button className="mel-hist-clr" onClick={onClearHistory}>Hapus semua</button>
          </div>
          {history.map(h => (
            <div key={h} className="mel-hist-item" onMouseDown={() => onPickHistory(h)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v2l4-4-4-4v2z" opacity=".6" />
              </svg>
              {h}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
