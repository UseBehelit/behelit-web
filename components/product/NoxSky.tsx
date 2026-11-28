/** A seeded starfield with one constellation drawn in: Nox's hero ground. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

const lyra = [
  [318, 120],
  [352, 168],
  [336, 232],
  [392, 246],
  [404, 180],
] as const;

export function NoxSky() {
  const r = rng(7);
  const stars = Array.from({ length: 170 }, () => ({
    x: r() * 520,
    y: r() * 640,
    s: r() < 0.08 ? 1.6 + r() : 0.4 + r() * 0.9,
    o: 0.25 + r() * 0.75,
  }));
  return (
    <svg className="nox-sky" viewBox="0 0 520 640" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="nox-glow" cx="50%" cy="42%" r="55%">
          <stop offset="0" stopColor="#93A5E0" stopOpacity="0.22" />
          <stop offset="1" stopColor="#93A5E0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="640" fill="url(#nox-glow)" />
      <g fill="none" stroke="#93A5E0" strokeOpacity="0.16">
        <circle cx="260" cy="700" r="420" />
        <circle cx="260" cy="700" r="320" />
        <circle cx="260" cy="700" r="220" />
      </g>
      {stars.map((st, i) => (
        <circle key={i} cx={st.x.toFixed(1)} cy={st.y.toFixed(1)} r={st.s.toFixed(2)} fill="#F4F5F8" opacity={st.o.toFixed(2)} />
      ))}
      <polyline
        points={[...lyra, lyra[1]].map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke="#E7DFC6"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {lyra.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 3.4 : 2} fill="#E7DFC6" />
      ))}
      <text x="328" y="112" fill="#E7DFC6" opacity="0.8" fontSize="11" letterSpacing="2" fontFamily="var(--f-mono)">
        VEGA
      </text>
    </svg>
  );
}
