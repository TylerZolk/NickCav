import { seededValues } from "@/lib/utils";

/* Decorative linework for the card. All coordinates are rounded so the server
 * and client render identical markup. */

const wave = (line: number, base: number, spread: number, phase: number) =>
  Array.from({ length: 81 }, (_, i) => {
    const y = base + Math.sin(i / 7.5 + line * phase) * (60 + line * spread) + Math.sin(i / 2.6) * 10;
    return `${i ? "L" : "M"}${i * 12.5} ${y.toFixed(1)}`;
  }).join("");

const BLUE_WAVES = Array.from({ length: 16 }, (_, i) => wave(i, 240, 11, 0.26));
const GOLD_WAVES = Array.from({ length: 12 }, (_, i) => wave(i, 440, 12, -0.31));

/** Pastel shards bursting out from behind the record. */
const BURST_COLORS = ["#f4b9b6", "#b5dcef", "#f8e6b0", "#f1c4d2", "#c6e6ee", "#fbeed0"];
const BURST_ANGLES = seededValues("nick-cav-burst", 18, -5, 5).map((jitter, i) => i * 20 + jitter);
const BURST = BURST_ANGLES.map((from, i) => {
  const to = i === BURST_ANGLES.length - 1 ? BURST_ANGLES[0] + 360 : BURST_ANGLES[i + 1];
  const point = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(690 + 1100 * Math.cos(rad)).toFixed(1)} ${(320 + 1100 * Math.sin(rad)).toFixed(1)}`;
  };
  return { d: `M690 320L${point(from)}L${point(to)}Z`, fill: BURST_COLORS[i % BURST_COLORS.length] };
});

const KEYSTONE = "M4 6H96L90 31H85L77 94H23L15 31H10Z";

/** Card background: pastel burst, fine wave lines, and a faint record. */
export function Backdrop({ className = "", record = false }: { className?: string; record?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 630"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="record-ink" x1="0" x2="1">
          <stop offset="0" stopColor="#3f8fc0" />
          <stop offset="0.55" stopColor="#7fb0b5" />
          <stop offset="1" stopColor="#d9a62e" />
        </linearGradient>
      </defs>
      <rect width="1000" height="630" fill="#fdf8ee" />
      <g fillOpacity="0.36">
        {BURST.map((shard) => (
          <path key={shard.d} d={shard.d} fill={shard.fill} />
        ))}
      </g>
      <g fill="none" strokeWidth="0.8">
        {BLUE_WAVES.map((d) => (
          <path key={d} d={d} stroke="#2f77b4" strokeOpacity="0.2" />
        ))}
        {GOLD_WAVES.map((d) => (
          <path key={d} d={d} stroke="#c0605f" strokeOpacity="0.16" />
        ))}
      </g>
      {record && (
        <g fill="none" stroke="url(#record-ink)" strokeOpacity="0.5">
          {Array.from({ length: 19 }, (_, i) => (
            <circle key={i} cx="722" cy="262" r={52 + i * 5} strokeWidth={i % 6 === 0 ? 2.4 : 1.1} />
          ))}
          <circle cx="722" cy="262" r="8" strokeWidth="2.4" />
        </g>
      )}
    </svg>
  );
}

/** Keystone badge reading "DJ". */
export function KeystoneBadge({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <path d={KEYSTONE} fill="#1f3a7a" stroke="#1f3a7a" strokeWidth="5" strokeLinejoin="round" />
      <path
        d={KEYSTONE}
        transform="translate(6 6) scale(0.88)"
        fill="none"
        stroke="#f2c230"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <text x="50" y="66" textAnchor="middle" fill="#f2c230" fontSize="38" fontWeight="900">
        DJ
      </text>
    </svg>
  );
}

/** Gold record, sitting where a verified-ID mark would go. */
export function GoldRecord({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="48" fill="#c99a2e" />
      <g fill="none" stroke="#7d5a10" strokeOpacity="0.55" strokeWidth="1.2">
        {[43, 38, 33, 28, 23].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} />
        ))}
      </g>
      <path d="M50 50 14 24A44 44 0 0 1 30 10ZM50 50 86 76A44 44 0 0 1 70 90Z" fill="#fff3c4" fillOpacity="0.55" />
      <circle cx="50" cy="50" r="15" fill="#fbf4dc" />
      <circle cx="50" cy="50" r="3.5" fill="#7d5a10" />
    </svg>
  );
}

const CODE_COLS = 96;
const CODE_ROWS = 14;
const CODE_PATH = seededValues("nick-cav-license", CODE_COLS * CODE_ROWS, 0, 1)
  .map((v, i) => {
    const x = i % CODE_COLS;
    const y = Math.floor(i / CODE_COLS);
    return v > 0.5 ? `M${x + 6} ${y * 3}h1v3h-1z` : "";
  })
  .join("");

/** 2D barcode texture for the back. Decorative: it doesn't encode anything. */
export function Barcode({ className = "" }: { className?: string }) {
  const height = CODE_ROWS * 3;
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${CODE_COLS + 12} ${height}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={className}
      fill="currentColor"
    >
      <path d={`M0 0h3v${height}h-3zM4 0h1v${height}h-1zM${CODE_COLS + 7} 0h1v${height}h-1zM${CODE_COLS + 9} 0h3v${height}h-3z`} />
      <path d={CODE_PATH} />
    </svg>
  );
}
