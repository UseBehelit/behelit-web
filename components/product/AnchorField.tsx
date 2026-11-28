/** Scattered thoughts drawn toward one anchor: Anchor's hero ground. */
const nodes = [
  [70, 110], [180, 60], [420, 90], [470, 220], [60, 300], [120, 460],
  [440, 430], [360, 560], [150, 590], [500, 520], [250, 40], [30, 560],
] as const;
const anchor = [262, 330] as const;

export function AnchorField() {
  return (
    <svg className="anchor-field" viewBox="0 0 520 640" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="anchor-amber" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#E9B879" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E9B879" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={anchor[0]} cy={anchor[1]} r="190" fill="url(#anchor-amber)" opacity="0.35" />
      <g stroke="#8DE8EB" strokeOpacity="0.18" strokeDasharray="2 6">
        {nodes.map(([x, y], i) => (
          <line key={i} x1={x} y1={y} x2={anchor[0]} y2={anchor[1]} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i} opacity={0.5 + (i % 3) * 0.15}>
          <circle cx={x} cy={y} r="5" fill="#121216" stroke="#8DE8EB" strokeOpacity="0.7" />
          <circle cx={x} cy={y} r="14" fill="#8DE8EB" opacity="0.06" />
        </g>
      ))}
    </svg>
  );
}
