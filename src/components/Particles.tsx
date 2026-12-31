const PARTICLES = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}vw`,
  duration: `${8 + ((i * 5) % 12)}s`,
  delay: `${(i * 3) % 10}s`,
  background: i % 2 === 0 ? 'var(--accent)' : 'var(--accent2)',
}));

export function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            background: p.background,
          }}
        />
      ))}
    </div>
  );
}
