import { useEffect } from 'react';

const fmt = n =>
  n >= 1e6 ? (n / 1e6).toFixed(1) + 'Jt' :
  n >= 1e3 ? (n / 1e3).toFixed(0) + 'Rb' : n;

export default function DetailPanel({ track, isPlaying, onClose, onPlay }) {
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="mel-dov" onClick={onClose}>
      <div className="mel-dpanel" onClick={e => e.stopPropagation()}>

        <button className="mel-dclose" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>

        {/* Thumbnail */}
        <div className="mel-dthumb-wrap">
          <img src={track.thumbnail} alt={track.title} className="mel-dthumb" />
          <div className="mel-dthumb-grad" />
        </div>

        {/* Info */}
        <div className="mel-dinfo">
          <div className="mel-dsrc">YouTube Music Database</div>
          <h2 className="mel-dtitle">{track.title}</h2>
          <div className="mel-dartist">{track.artist}</div>

          {/* Stat pills */}
          <div className="mel-dpills">
            {[
              [fmt(track.meta.views) + ' tayangan', 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z'],
              [track.duration.timestamp, 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 13H11v-6l5.25 3.15-.75 1.23-4.5-2.67V15z'],
              [track.meta.uploaded, 'M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z'],
            ].map(([label, path], i) => (
              <div key={i} className="mel-dpill">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d={path} /></svg>
                {label}
              </div>
            ))}
          </div>

          {/* Video ID */}
          <div className="mel-did">
            <span className="mel-did-label">Video ID</span>
            <code className="mel-did-code">{track.id}</code>
          </div>

          {/* Actions */}
          <div className="mel-dactions">
            <button className="mel-dbtn-play" onClick={() => onPlay(track)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                {isPlaying
                  ? <><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></>
                  : <path d="M8 5.14v14.72L19 12 8 5.14z" />}
              </svg>
              {isPlaying ? 'Diputar' : 'Putar'}
            </button>
            <a href={track.meta.ytm_url} target="_blank" rel="noreferrer" className="mel-dbtn-ytm">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" /></svg>
              YTM
            </a>
            <a href={track.meta.url} target="_blank" rel="noreferrer" className="mel-dbtn-yt">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15.46V8.54l6 3.46-6 3.46z" /></svg>
              YouTube
            </a>
          </div>

          {/* URL box */}
          <div className="mel-durlbox">
            {[['YTM', track.meta.ytm_url], ['YT', track.meta.url]].map(([l, v]) => (
              <div key={l} className="mel-durlrow">
                <span className="mel-durllbl">{l}</span>
                <span className="mel-durlval">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
