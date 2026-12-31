import { seededValues } from "@/lib/utils";

/* Decorative linework for the card. All coordinates are rounded so the server
 * and client render identical markup. */

const wave = (line: number, base: number, spread: number, phase: number) =>
  Array.from({ length: 81 }, (_, i) => {
    const y = base + Math.sin(i / 7.5 + line * phase) * (60 + line * spread) + Math.sin(i / 2.6) * 10;
    return `${i ? "L" : "M"}${i * 12.5} ${y.toFixed(1)}`;
  }).join("");

const BLUE_WAVES = Array.from({ length: 18 }, (_, i) => wave(i, 250, 11, 0.26));
const GOLD_WAVES = Array.from({ length: 14 }, (_, i) => wave(i, 440, 12, -0.31));

/** Pennsylvania's keystone, in a 100 x 100 box. */
const KEYSTONE = "M4 6H96L90 31H85L77 94H23L15 31H10Z";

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
        {GOLD_WAVES.map((d) => (
          <path key={d} d={d} stroke="#b5851a" strokeOpacity="0.3" />
        ))}
        {/* Nested keystones, centred behind the names */}
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={KEYSTONE}
            transform={`translate(${570 - i * 21} ${330 - i * 21}) scale(${(0.6 + i * 0.42).toFixed(2)})`}
            vectorEffect="non-scaling-stroke"
            stroke="#14365f"
            strokeOpacity="0.1"
          />
        ))}
      </g>
    </svg>
  );
}

/** Navy and gold keystone badge. */
export function KeystoneBadge({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <path d={KEYSTONE} fill="#14365f" stroke="#14365f" strokeWidth="5" strokeLinejoin="round" />
      <path
        d={KEYSTONE}
        transform="translate(6 6) scale(0.88)"
        fill="none"
        stroke="#f2c230"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <text x="50" y="65" textAnchor="middle" fill="#f2c230" fontSize="37" fontWeight="900" letterSpacing="-1">
        PA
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
