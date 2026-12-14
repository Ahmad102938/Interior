import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

/*
 * Vector trace of the supplied logo (public/logo.jpg, 246×87 raster), drawn in
 * that file's own pixel space so every part sits where it does in the original:
 * sun and rays, curved solar panel, leaf, lattice tower with signal arcs, the
 * high-contrast "Adidev" wordmark (A with a looped left leg, wave-barred e,
 * hairline v) and the orange "Commitment First" band. Being vector, it stays
 * sharp at any size and on any screen density.
 */

const BRAND = {
  navy: "#2C3C58",
  sun: "#EE8B2B",
  ray: "#EDB664",
  panelTop: "#8F99D0",
  panelBottom: "#4F5C9A",
  leaf: "#2E8B3E",
  vein: "#93CC97",
  band: "#EE8A2D",
  bandText: "#FFF8F0",
};

type P = [number, number];
const f = (n: number) => +n.toFixed(2);
const pt = (p: P) => `${f(p[0])} ${f(p[1])}`;
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Smooth path through points (Catmull-Rom as cubic Béziers). */
function smooth(pts: P[]) {
  let d = `M${pt(pts[0])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return d;
}

/* ── Emblem ─────────────────────────────────────────────────────────────── */

const SUN: P = [28.3, 29.2];

// Rays fan from the lower left, over the top, to the upper right; long and short alternate.
const RAYS = Array.from({ length: 14 }, (_, i) => 128 + i * 15.7)
  .map((deg, i) => {
    const a = (deg * Math.PI) / 180;
    const at = (r: number): P => [SUN[0] + Math.cos(a) * r, SUN[1] + Math.sin(a) * r];
    return `M${pt(at(14.4))} L${pt(at(i % 2 === 0 ? 21.8 : 18.4))}`;
  })
  .join(" ");

// Curved solar panel wrapping the sun's lower right: edges sampled top → bottom tip.
const PANEL_LEFT: P[] = [
  [47.2, 21.8], [44.4, 24.6], [41.4, 27.4], [38.8, 30.2], [36.9, 33.2], [35.6, 36.4],
  [30.6, 39.2], [26.8, 41.6], [25.6, 45.8], [26.6, 50.2], [28.4, 54.6], [31, 59.4],
];
const PANEL_RIGHT: P[] = [
  [50.8, 21.4], [49.3, 25.6], [48, 29.6], [46.9, 33.4], [45.6, 37], [44, 40.4],
  [42.4, 43.4], [40.6, 46.4], [38.8, 49.6], [36.6, 53], [34, 56.4], [31, 59.4],
];
const PANEL = `${smooth(PANEL_RIGHT)} ${smooth([...PANEL_LEFT].reverse()).replace("M", "L")} Z`;
const PANEL_GRID = [
  ...[2, 4, 6, 8, 10].map((i) => `M${pt(PANEL_LEFT[i])} L${pt(PANEL_RIGHT[i])}`),
  smooth(PANEL_LEFT.slice(0, -1).map((l, i) => lerp(l, PANEL_RIGHT[i], 0.5))),
].join(" ");

const LEAF =
  "M5 46.7 C10 46.5 17 46.8 21.5 49.2 C24.8 51 27.4 54 27.2 57 C27 58.4 26.6 59.4 26.2 59.8 " +
  "C21 59.9 15.5 59.8 11.5 57.6 C7.8 55.6 5.2 51.8 5 46.7 Z";
const VEIN = "M8.5 50 C14 51 20.5 53.4 26 59.2";

// Lattice tower: tapered spire, two splayed legs, two X-braced bays, signal arcs.
const SPIRE = "M54.15 8.8 L54.75 8.8 L57.4 24.6 L51.5 24.6 Z";
const LEGS = "M51.55 23 L54.4 23 L47.3 61.8 L43.1 61.8 Z M54.6 23 L57.5 23 L65.3 61.8 L61.1 61.8 Z";
const legL = (y: number): P => [52.35 - 0.2 * (y - 26), y];
const legR = (y: number): P => [56.6 + 0.187 * (y - 26), y];
const BRACES = [
  [31, 43.5],
  [43.5, 57.6],
]
  .map(([a, b]) => `M${pt(legL(a))} L${pt(legR(b))} M${pt(legR(a))} L${pt(legL(b))}`)
  .join(" ");
const arc = (r: number, spread: number) => {
  const p = (deg: number): P => {
    const a = (deg * Math.PI) / 180;
    return [54.5 + Math.cos(a) * r, 9.6 + Math.sin(a) * r];
  };
  return (
    `M${pt(p(180 - spread))} A${r} ${r} 0 0 1 ${pt(p(180 + spread))} ` +
    `M${pt(p(-spread))} A${r} ${r} 0 0 1 ${pt(p(spread))}`
  );
};
const SIGNAL = `${arc(3.9, 56)} ${arc(7.4, 52)}`;

/* ── Wordmark ───────────────────────────────────────────────────────────── */

// A: slab top with a small left flag, thick right leg with a flared foot,
// hairline left leg that loops back up into the right leg.
const LETTER_A = [
  "M76.2 17.3 L82.4 17.3 L81.7 21.2 C80.4 19.6 78.6 18.2 76.2 17.3 Z",
  "M81.5 17.3 L87.6 17.3 L100.93 58 L93.28 58 Z",
  "M81.1 19 L84.2 19 L73.6 54.6 L70.5 54.6 Z",
  "M92.7 56 C92.4 58.4 91 60 88.8 60.6 L105.8 60.6 C103.4 60 101.4 58.6 100.3 56 Z",
  "M89.6 38.4 C86.2 38.3 83 39.4 80.9 42.4 C79.3 44.6 77.9 47.8 76.6 51 C76.1 52.4 75.7 53.4 75.3 54.2 L70.68 54 " +
    "C70 56.2 70.2 60.6 74.2 60.6 C77.3 60.6 79.3 58.3 80.4 55.4 C81.6 51.6 82.4 48.5 83.6 46.4 " +
    "C84.6 44.8 86.6 44 90.6 43.9 Z",
];

// d: hairline-topped bowl (thick on the left) against a straight stem.
function letterD(bowlLeft: number, stemLeft: number) {
  const k = (stemLeft - bowlLeft) / 23.4;
  const x = (v: number) => f(stemLeft - (126.5 - v) * k);
  const s = stemLeft + 0.5;
  const bowl =
    `M${s} 32.4 C${x(112.5)} 32.4 ${x(103.1)} 38 ${x(103.1)} 45.8 C${x(103.1)} 53.5 ${x(110.5)} 59.2 ${x(118.8)} 59.2 ` +
    `C${x(122.5)} 59.2 ${x(125)} 58.6 ${s} 57.6 Z ` +
    `M${s} 36 C${x(125.4)} 34.6 ${x(122.6)} 34.1 ${x(120.3)} 34.1 C${x(113.5)} 34.1 ${x(109.5)} 39 ${x(109.5)} 45.8 ` +
    `C${x(109.5)} 52.6 ${x(113.5)} 57.8 ${x(119.5)} 57.8 C${x(123)} 57.8 ${x(125.4)} 57.1 ${s} 55.4 Z`;
  const stem = `M${stemLeft} 15.95 H${f(stemLeft + 6)} V59.25 H${stemLeft} Z`;
  return { bowl, stem };
}
const D1 = letterD(103.1, 126.5);
const D2 = letterD(149.2, 171.8);

const LETTER_I = "M137.3 32.3 H143.4 V59.25 H137.3 Z";

// e: thick left, hairline top, tapering right shoulder, wave crossbar, upturned tail.
const LETTER_E =
  "M208.9 52.6 C207 56.5 203 59.3 197.5 59.3 C188 59.3 182.2 53.5 182.2 46 C182.2 38 188.5 32.3 197 32.3 " +
  "C204 32.3 208.6 35.5 208.6 40.5 C208.6 43.2 206.6 45.3 203.4 46.3 C203.3 38.5 200.5 33.9 196.5 33.9 " +
  "C192 33.9 188.6 38.5 188.6 46 C188.6 53.5 192.5 57.7 198 57.7 C202.5 57.7 205.6 55.5 207.8 52.3 Z";
const E_BAR = "M204.8 45.8 C201.4 47.3 198.6 47 196 46.4 C193.5 45.9 191 47 188.9 48.9";

// v: thick left diagonal, hairline right diagonal.
const LETTER_V = "M212.9 32.3 L219.4 32.3 L231.6 59.2 L224.9 59.2 Z";
const V_HAIR = "M240.8 32.3 L231.2 59";

/* ── Pieces ─────────────────────────────────────────────────────────────── */

function Emblem({ ink }: { ink: string }) {
  const id = useId().replace(/:/g, "");
  const panelFill = `adv-panel-${id}`;
  const gap = `adv-gap-${id}`;
  return (
    <>
      <defs>
        <linearGradient id={panelFill} gradientUnits="userSpaceOnUse" x1="50" y1="21" x2="30" y2="60">
          <stop offset="0" stopColor={BRAND.panelTop} />
          <stop offset="1" stopColor={BRAND.panelBottom} />
        </linearGradient>
        {/* Clears a thin gap around the panel so it reads as separate from sun and leaf */}
        <mask id={gap} maskUnits="userSpaceOnUse" x="0" y="0" width="80" height="70">
          <rect x="0" y="0" width="80" height="70" fill="#fff" />
          <path d={PANEL} fill="#000" stroke="#000" strokeWidth={3.2} strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#${gap})`}>
        <path d={RAYS} stroke={BRAND.ray} strokeWidth={2.3} strokeLinecap="round" fill="none" />
        <circle cx={SUN[0]} cy={SUN[1]} r={10.6} fill={BRAND.sun} />
        <path d={LEAF} fill={BRAND.leaf} />
        <path d={VEIN} stroke={BRAND.vein} strokeWidth={0.95} strokeLinecap="round" fill="none" />
      </g>
      <path d={PANEL} fill={`url(#${panelFill})`} />
      <path d={PANEL_GRID} stroke="#fff" strokeOpacity={0.9} strokeWidth={0.7} fill="none" />
      <path d="M12.5 61.4 H66.5" stroke={ink} strokeOpacity={0.3} strokeWidth={0.8} />
      <path d={SPIRE} fill={ink} />
      <path d={LEGS} fill={ink} />
      <g stroke={ink} fill="none" strokeLinecap="round">
        <path d={BRACES} strokeWidth={1} />
        <path d={SIGNAL} strokeWidth={1.15} />
      </g>
    </>
  );
}

function Wordmark({ ink }: { ink: string }) {
  return (
    <g fill={ink}>
      {LETTER_A.map((d) => (
        <path key={d} d={d} />
      ))}
      <path d={D1.bowl} fillRule="evenodd" />
      <path d={D1.stem} />
      <path d={LETTER_I} />
      <circle cx={140.6} cy={21.4} r={3.75} />
      <path d={D2.bowl} fillRule="evenodd" />
      <path d={D2.stem} />
      <path d={LETTER_E} />
      <path d={E_BAR} stroke={ink} strokeWidth={1.2} strokeLinecap="round" fill="none" />
      <path d={LETTER_V} />
      <path d={V_HAIR} stroke={ink} strokeWidth={0.95} strokeLinecap="round" fill="none" />
    </g>
  );
}

const inkFor = (tone: "light" | "dark") => (tone === "dark" ? BRAND.navy : "#F7EFE2");

/** The emblem alone (sun, panel, leaf, tower) — square-ish crop for icons. */
export function LogoMark({ tone = "dark", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <svg viewBox="3 1 66 62" className={className} aria-hidden>
      <Emblem ink={inkFor(tone)} />
    </svg>
  );
}

/**
 * Full lockup: emblem, wordmark and the "Commitment First" band.
 * `tone="dark"` gives the original navy artwork for light backgrounds;
 * `tone="light"` swaps only the navy parts to ivory for dark backgrounds.
 */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const ink = inkFor(tone);
  return (
    <Link href="/" className={cn("group flex items-center", className)}>
      <span className="sr-only">Adidev — Commitment First, home</span>
      <svg viewBox="4 1.5 238 85.5" className="h-12 w-auto lg:h-14" shapeRendering="geometricPrecision" aria-hidden>
        <Emblem ink={ink} />
        <Wordmark ink={ink} />
        <rect x={5.6} y={65.6} width={235} height={21} rx={2.6} fill={BRAND.band} />
        <text
          x={121}
          y={81.3}
          textAnchor="middle"
          textLength={166}
          lengthAdjust="spacing"
          fill={BRAND.bandText}
          style={{ fontFamily: "var(--font-sans)", fontSize: 14.2, fontWeight: 500 }}
        >
          Commitment First
        </text>
      </svg>
    </Link>
  );
}
