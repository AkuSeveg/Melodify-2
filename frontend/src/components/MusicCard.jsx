import WaveAnim from './WaveAnim.jsx';

const fmt = n =>
  n >= 1e6 ? (n / 1e6).toFixed(1) + 'Jt' :
  n >= 1e3 ? (n / 1e3).toFixed(0) + 'Rb' : n;

export default function MusicCard({ item, isPlaying, onPlay, onDetail, idx }) {
  const { data } = item;
  return (
    <div
      className={`mel-card${isPlaying ? ' mel-card--active' : ''}`}
      style={{ animationDelay: `${idx * 0.04}s` }}
      onClick={() => onDetail(data)}
    >
      {isPlaying && (
        <div className="mel-now-tag">
          <WaveAnim />&nbsp;Diputar
        </div>
      )}

      <div className="mel-thumb">
        <img src={data.thumbnail} alt={data.title} loading="lazy" />
        <div className="mel-thumb-overlay">
          <button
            className="mel-play-btn"
            onClick={e => { e.stopPropagation(); onPlay(data); }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#0e0d0b">
              {isPlaying
                ? <><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></>
                : <path d="M8 5.14v14.72L19 12 8 5.14z" />}
            </svg>
          </button>
        </div>
        <div className="mel-dur">{data.duration.timestamp}</div>
      </div>

      <div className="mel-card-body">
        <div className="mel-card-title">{data.title}</div>
        <div className="mel-card-artist">{data.artist}</div>
        <div className="mel-card-meta">
          <span className="mel-views">{fmt(data.meta.views)} tayangan</span>
          <span className="mel-ago">{data.meta.uploaded}</span>
        </div>
      </div>
    </div>
  );
}
