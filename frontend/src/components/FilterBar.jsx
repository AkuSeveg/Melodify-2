import { useState } from 'react';

const DURATION_OPTS = [['all','Semua'],['short','< 3 min'],['medium','3–6 min'],['long','> 6 min']];
const SORT_OPTS     = [['default','Default'],['views','Tayangan'],['dur_asc','Terpendek'],['dur_desc','Terpanjang']];

export default function FilterBar({ filterDur, sortBy, onFilterDur, onSortBy, count }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mel-fbar">
      <button className={`mel-ftog${open ? ' mel-ftog--on' : ''}`} onClick={() => setOpen(o => !o)}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.25 5.61C6.27 8.2 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.72-4.8 5.74-7.39A.998.998 0 0 0 18.95 4H5.04a1 1 0 0 0-.79 1.61z" />
        </svg>
        Filter &amp; Urutkan
      </button>

      {open && (
        <>
          <div className="mel-chip-grp">
            <span className="mel-chip-lbl">Durasi</span>
            {DURATION_OPTS.map(([v, l]) => (
              <button key={v} className={`mel-chip${filterDur === v ? ' mel-chip--on' : ''}`} onClick={() => onFilterDur(v)}>{l}</button>
            ))}
          </div>
          <div className="mel-chip-grp">
            <span className="mel-chip-lbl">Urutan</span>
            {SORT_OPTS.map(([v, l]) => (
              <button key={v} className={`mel-chip${sortBy === v ? ' mel-chip--on' : ''}`} onClick={() => onSortBy(v)}>{l}</button>
            ))}
          </div>
        </>
      )}

      <span className="mel-fcount">{count} hasil</span>
    </div>
  );
}
