const toTs = s => { const m = Math.floor(s / 60), sec = s % 60; return `${m}:${sec.toString().padStart(2, '0')}`; };

export default function MiniPlayer({ track, progress, onSeek, onClose, onToggle }) {
  const cur  = Math.round((progress / 100) * track.duration.seconds);
  const seek = e => {
    const r = e.currentTarget.getBoundingClientRect();
    onSeek(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div className="mel-player">
      {/* Thin top progress bar */}
      <div className="mel-player-thin" onClick={seek}>
        <div className="mel-player-thin-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="mel-player-inner">
        <img src={track.thumbnail} alt="" className="mel-player-thumb" />

        <div className="mel-player-info">
          <div className="mel-player-title">{track.title}</div>
          <div className="mel-player-artist">{track.artist}</div>
        </div>

        {/* Progress bar + timestamps */}
        <div className="mel-player-mid">
          <div className="mel-player-bar" onClick={seek}>
            <div className="mel-player-bar-fill" style={{ width: `${progress}%` }}>
              <div className="mel-player-knob" />
            </div>
          </div>
          <div className="mel-player-times">
            <span>{toTs(cur)}</span>
            <span>{track.duration.timestamp}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="mel-player-controls">
          <button className="mel-pctrl mel-pctrl--play" onClick={onToggle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              {progress >= 100
                ? <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
                : <><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></>}
            </svg>
          </button>
        </div>

        <a href={track.meta.ytm_url} target="_blank" rel="noreferrer" className="mel-player-ytm">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
          </svg>
          Buka di YTM
        </a>

        <button className="mel-pctrl mel-pctrl--close" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
