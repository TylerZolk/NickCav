import { seededValues } from "@/lib/utils";

/* Decorative linework for the card. All coordinates are rounded so the server
 * and client render identical markup. */

const wave = (line: number, base: number, spread: number, phase: number) =>
  Array.from({ length: 81 }, (_, i) => {
    const y = base + Math.sin(i / 7.5 + line * phase) * (60 + line * spread) + Math.sin(i / 2.6) * 10;
    return `${i ? "L" : "M"}${i * 12.5} ${y.toFixed(1)}`;
  }).join("");

const BLUE_WAVES = Array.from({ length: 16 }, (_, i) => wave(i, 170, 9, 0.26));

/** Allegheny ridges along the bottom, back to front, each filled with contour lines. */
const ridgeY = (x: number, base: number, height: number, phase: number) =>
  base -
  height * (0.6 * Math.abs(Math.sin(x / 170 + phase)) + 0.28 * Math.abs(Math.sin(x / 61 + phase * 2.1)) + 0.12 * Math.sin(x / 23 + phase * 3.7));
const RIDGES = [
  { base: 470, height: 95, phase: 0.6, ink: "#4f93c4" },
  { base: 530, height: 80, phase: 2.4, ink: "#5a9c9a" },
  { base: 590, height: 62, phase: 4.3, ink: "#c98f3c" },
].map(({ base, height, phase, ink }) => {
  const contour = (drop: number) =>
    Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${i * 10} ${(ridgeY(i * 10, base, height, phase) + drop).toFixed(1)}`).join("");
  return { ink, area: `${contour(0)}L1000 640L0 640Z`, lines: Array.from({ length: 9 }, (_, i) => contour(i * 7)) };
});

/** Woven rosette around the record. */
const ROSETTE = Array.from({ length: 6 }, (_, ring) =>
  Array.from({ length: 181 }, (_, i) => {
    const a = (i * Math.PI) / 90;
    const r = 176 + 20 * Math.sin(12 * a + (ring * Math.PI) / 3);
    return `${i ? "L" : "M"}${(722 + r * Math.cos(a)).toFixed(1)} ${(262 + r * Math.sin(a)).toFixed(1)}`;
  }).join("") + "Z",
);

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

const KEYSTONE = "M3 8H97L89 36H81L76 94H24L19 36H11Z";

/** Card background, drawn for this site: pastel burst, fine waves, ridges,
 * and a faint record. */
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
      </g>
      {RIDGES.map(({ ink, area, lines }) => (
        <g key={ink} stroke={ink} strokeWidth="0.9" strokeOpacity="0.3" fill="none">
          <path d={area} fill={ink} fillOpacity="0.15" stroke="none" />
          {lines.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      ))}
      {record && (
        <g fill="none" stroke="url(#record-ink)" strokeOpacity="0.5">
          {ROSETTE.map((d) => (
            <path key={d} d={d} strokeWidth="0.8" />
          ))}
          {Array.from({ length: 19 }, (_, i) => (
            <circle key={i} cx="722" cy="262" r={52 + i * 5} strokeWidth={i % 6 === 0 ? 2.4 : 1.1} />
          ))}
          <circle cx="722" cy="262" r="8" strokeWidth="2.4" />
        </g>
      )}
    </svg>
  );
}

/** State name in cream script, breaking out of a navy bar. */
export function StateName({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg role="img" aria-label={name} viewBox="0 0 405 76" className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id="state-bar" x1="0" x2="1">
          <stop offset="0" stopColor="#1a2c62" />
          <stop offset="1" stopColor="#24478a" />
        </linearGradient>
        <linearGradient id="state-ink" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.2" stopColor="#fffaf0" />
          <stop offset="0.8" stopColor="#f3dfae" />
        </linearGradient>
      </defs>
      <rect width="405" height="76" fill="url(#state-bar)" />
      <text
        x="9"
        y="63"
        textLength="387"
        lengthAdjust="spacingAndGlyphs"
        fontSize="86"
        fill="url(#state-ink)"
        stroke="#121f47"
        strokeWidth="7"
        strokeLinejoin="round"
        paintOrder="stroke"
        className="font-id-script"
      >
        {name}
      </text>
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
      <text x="50" y="73" textAnchor="middle" fill="#f2c230" fontSize="32" fontWeight="900">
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
