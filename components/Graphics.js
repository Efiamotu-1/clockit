export function Bird({ size = 64, spin = false, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true"
      style={spin ? { animation: "flap 1.2s ease-in-out infinite" } : undefined}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b2cff" /><stop offset=".5" stopColor="#ff2e93" /><stop offset="1" stopColor="#ff7a1a" />
        </linearGradient>
      </defs>
      <path d="M4 22 L30 30 L22 8 Z" fill="url(#bg)" />
      <path d="M30 30 L60 14 L44 44 Z" fill="url(#bg)" opacity=".9" />
      <path d="M22 36 L44 44 L30 58 Z" fill="url(#bg)" opacity=".75" />
      <style>{`@keyframes flap{0%,100%{transform:translateY(0) rotate(-6deg) scaleY(1)}50%{transform:translateY(-8px) rotate(6deg) scaleY(.82)}}`}</style>
    </svg>
  );
}

export function Logo({ height = 34 }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: ".5rem" }}>
      <Bird size={height} />
      <span className="display" style={{ fontSize: height * 0.75, letterSpacing: ".02em" }}>Flytime</span>
    </span>
  );
}

export function Flower({ size = 220, className = "", style, color = "#ff2e93", flip = false }) {
  const petals = Array.from({ length: 8 });
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" className={`flower ${className}`}
      style={{ transform: flip ? "scaleX(-1)" : undefined, ...style }} aria-hidden="true">
      <defs>
        <linearGradient id={`fg${color.slice(1)}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} /><stop offset="1" stopColor="#ffc83d" />
        </linearGradient>
      </defs>
      {petals.map((_, i) => (
        <path key={i} d="M0 0 C-14 -18 -10 -40 0 -46 C10 -40 14 -18 0 0Z" transform={`rotate(${i * 45})`}
          fill={`url(#fg${color.slice(1)})`} opacity={i % 2 ? 0.55 : 0.85} />
      ))}
      <circle r="6" fill="#ffc83d" />
    </svg>
  );
}
