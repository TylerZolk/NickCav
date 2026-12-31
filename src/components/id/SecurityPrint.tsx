import { seededValues } from "@/lib/utils";

/* Decorative linework for the card. All coordinates are rounded so the server
 * and client render identical markup. */

const wave = (line: number, base: number, spread: number, phase: number) =>
  Array.from({ length: 81 }, (_, i) => {
    const y = base + Math.sin(i / 7.5 + line * phase) * (60 + line * spread) + Math.sin(i / 2.6) * 10;
    return `${i ? "L" : "M"}${i * 12.5} ${y.toFixed(1)}`;
  }).join("");

const BLUE_WAVES = Array.from({ length: 18 }, (_, i) => wave(i, 250, 11, 0.26));
const PINK_WAVES = Array.from({ length: 14 }, (_, i) => wave(i, 440, 12, -0.31));

const rosette = (petals: number, inner: number, turns: number) =>
  Array.from({ length: 721 }, (_, i) => {
    const t = (i / 720) * Math.PI * 2 * turns;
    const r = 34 + inner * Math.cos((petals / turns) * t);
    return `${i ? "L" : "M"}${(50 + r * Math.cos(t)).toFixed(1)} ${(50 + r * Math.sin(t)).toFixed(1)}`;
  }).join("");

const ROSETTE_OUTER = rosette(37, 12, 3);
const ROSETTE_INNER = rosette(23, 22, 4);

export function Guilloche({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 630"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g fill="none" strokeWidth="0.9">
        {BLUE_WAVES.map((d) => (
          <path key={d} d={d} stroke="#2f77b4" strokeOpacity="0.28" />
        ))}
        {PINK_WAVES.map((d) => (
          <path key={d} d={d} stroke="#c2557f" strokeOpacity="0.22" />
        ))}
      </g>
    </svg>
  );
}

/** Official-looking seal: a guilloche rosette around a record. */
export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <g fill="none" stroke="currentColor">
        <circle cx="50" cy="50" r="48.5" strokeWidth="1.6" />
        <path d={ROSETTE_OUTER} strokeWidth="0.45" />
        <path d={ROSETTE_INNER} strokeWidth="0.35" strokeOpacity="0.7" />
      </g>
      <circle cx="50" cy="50" r="19" fill="currentColor" />
      <g fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.5">
        <circle cx="50" cy="50" r="16" />
        <circle cx="50" cy="50" r="13" />
        <circle cx="50" cy="50" r="10" />
      </g>
      <circle cx="50" cy="50" r="6.5" fill="#fff" />
      <circle cx="50" cy="50" r="1.6" fill="currentColor" />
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
