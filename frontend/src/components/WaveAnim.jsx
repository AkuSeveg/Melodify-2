export default function WaveAnim() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 13 }}>
      {[1, 2, 3, 4].map(i => (
        <span key={i} style={{
          display: 'block', width: 3, background: '#D4A843', borderRadius: 2,
          animation: `wave${i} ${0.5 + i * 0.15}s ease-in-out infinite alternate`,
        }} />
      ))}
    </span>
  );
}
