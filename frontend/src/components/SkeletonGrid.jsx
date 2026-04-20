const SK_STYLE = {
  background: 'linear-gradient(90deg,#181614 25%,#1e1c18 50%,#181614 75%)',
  backgroundSize: '800px 100%',
  animation: 'shimmer 1.4s infinite linear',
};

export default function SkeletonGrid() {
  return (
    <div className="mel-grid">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="mel-skel-card" style={{ animationDelay: `${i * 0.05}s` }}>
          <div style={{ ...SK_STYLE, width: '100%', aspectRatio: '16/9' }} />
          <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[82, 58, 38].map((w, j) => (
              <div key={j} style={{ ...SK_STYLE, height: 12, width: `${w}%`, borderRadius: 4 }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
