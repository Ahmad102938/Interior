import { BlueprintSheet, delay } from "@/components/ui/BlueprintSheet";

/**
 * Services page hero visual — no text. Five solid tiles, one per vertical, in each
 * vertical's colour and with a solid icon (telecom tower, solar panel, building + crane,
 * sofa + pendant lamp, EV charger), around one hub: five services, one execution partner.
 *
 * Motion (globals.css → "Hero sheet visuals"): tiles pop in turn, the gold links draw out
 * from the hub, the hub settles; then light pulses travel hub → tile and the hub's ring
 * breathes. Reduced motion: shown still.
 */
const IVORY = "#f7efe2";
const GOLD = "#d8c398";
const HUB = { x: 250, y: 200 };
const R = 140;
const TILE = 84;

type Tile = { key: string; fill: string; angle: number; icon: (bg: string) => React.ReactNode };

const tiles: Tile[] = [
  {
    key: "telecom",
    fill: "#24426b",
    angle: -90,
    icon: (bg) => (
      <>
        <path d="M0-24L13 24H-13Z" fill={IVORY} />
        <path d="M-9 10H9M-6-2H6M-3-13H3M-9 10L6-2M9 10L-6-2M-6-2L3-13M6-2L-3-13" stroke={bg} strokeWidth="2" />
        <circle cy="-27" r="3.5" fill={GOLD} />
        <path d="M-9-35A12 12 0 0 0-9-19M9-35A12 12 0 0 1 9-19" stroke={GOLD} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  {
    key: "solar",
    fill: "#1d593f",
    angle: -18,
    icon: (bg) => (
      <>
        <circle cx="-15" cy="-21" r="7" fill={GOLD} />
        <path d="M7 20V33M-1 33H15" stroke={IVORY} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-24 4L14-8L26 14L-12 26Z" fill={IVORY} />
        <path d="M-18 15L20 3M-11.3 0L0.7 22M1.3-4L13.3 18" stroke={bg} strokeWidth="2" />
      </>
    ),
  },
  {
    key: "civil",
    fill: "#3b3f43",
    angle: 54,
    icon: (bg) => (
      <>
        <rect x="-24" y="-4" width="24" height="30" fill={IVORY} />
        {[
          [-20, 1],
          [-10, 1],
          [-20, 12],
          [-10, 12],
        ].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x} y={y} width="6" height="6" fill={bg} />
        ))}
        <rect x="8" y="-28" width="5" height="54" fill={GOLD} />
        <rect x="-8" y="-31" width="34" height="5" fill={GOLD} />
        <path d="M-4-26V-15" stroke={IVORY} strokeWidth="1.5" />
        <rect x="-7" y="-15" width="6" height="5" fill={IVORY} />
        <path d="M-28 27H28" stroke={IVORY} strokeWidth="2" />
      </>
    ),
  },
  {
    key: "interiors",
    fill: "#6b2633",
    angle: 126,
    icon: () => (
      <>
        <path d="M0-34V-22" stroke={IVORY} strokeWidth="1.5" />
        <path d="M-9-12L-5-22H5L9-12Z" fill={GOLD} />
        <rect x="-21" y="-3" width="42" height="14" rx="3" fill={IVORY} />
        <rect x="-24" y="9" width="48" height="10" rx="2" fill={GOLD} />
        <rect x="-29" y="1" width="8" height="20" rx="2" fill={IVORY} />
        <rect x="21" y="1" width="8" height="20" rx="2" fill={IVORY} />
        <path d="M-20 21V27M20 21V27" stroke={IVORY} strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    key: "ev",
    fill: "#14535c",
    angle: 198,
    icon: (bg) => (
      <>
        <path d="M4-6C20-6 23 9 18 18" stroke={GOLD} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="14" y="17" width="9" height="9" rx="1.5" fill={GOLD} />
        <rect x="-20" y="-26" width="24" height="50" rx="3" fill={IVORY} />
        <rect x="-16" y="-21" width="16" height="12" rx="1" fill={bg} />
        <path d="M-6-4L-12 8H-7L-10 18L-1 4H-6L-3-4Z" fill={bg} />
        <rect x="-24" y="23" width="32" height="4" fill={IVORY} />
      </>
    ),
  },
];

const placed = tiles.map((t) => {
  const a = (t.angle * Math.PI) / 180;
  return { ...t, x: Math.round(HUB.x + R * Math.cos(a)), y: Math.round(HUB.y + R * Math.sin(a)) };
});

export function ServicesHeroVisual({ className }: { className?: string }) {
  return (
    <BlueprintSheet className={className}>
      <svg viewBox="0 0 500 400" className="absolute inset-0 size-full">
        {/* Construction outline through the five tiles */}
        <polygon points={placed.map((t) => `${t.x},${t.y}`).join(" ")} fill="none" stroke="rgb(255 255 255 / 0.14)" strokeDasharray="3 6" />
        <circle cx={HUB.x} cy={HUB.y} r={R} fill="none" stroke="rgb(216 195 152 / 0.16)" />

        {/* Links: hub → tile, drawing out from the centre */}
        {placed.map((t, i) => (
          <line key={t.key} data-hv-draw pathLength={1} x1={HUB.x} y1={HUB.y} x2={t.x} y2={t.y} stroke="rgb(216 195 152 / 0.55)" strokeWidth="1.5" style={delay(1000 + i * 80)} />
        ))}

        {/* Pulses travelling out along the links */}
        {placed.map((t, i) => (
          <circle
            key={t.key}
            data-hv-pulse
            cx={HUB.x}
            cy={HUB.y}
            r="3.5"
            fill={GOLD}
            style={delay(2000 + i * 700, { "--dx": `${(t.x - HUB.x) * 0.62}px`, "--dy": `${(t.y - HUB.y) * 0.62}px` })}
          />
        ))}

        {/* Tiles */}
        {placed.map((t, i) => (
          <g key={t.key} data-hv-pop style={delay(300 + i * 120)}>
            <rect x={t.x - TILE / 2} y={t.y - TILE / 2} width={TILE} height={TILE} fill={t.fill} stroke="rgb(255 255 255 / 0.22)" />
            <rect x={t.x - TILE / 2} y={t.y - TILE / 2} width="22" height="3" fill={GOLD} />
            <g transform={`translate(${t.x} ${t.y})`}>{t.icon(t.fill)}</g>
          </g>
        ))}

        {/* Hub */}
        <circle data-hv-ring cx={HUB.x} cy={HUB.y} r="30" fill="none" stroke={GOLD} strokeWidth="1.5" />
        <g data-hv-pop style={delay(1300)}>
          <circle cx={HUB.x} cy={HUB.y} r="34" fill="#0e1c30" stroke="rgb(216 195 152 / 0.45)" />
          <circle cx={HUB.x} cy={HUB.y} r="24" fill="#af8958" />
          <path transform={`translate(${HUB.x} ${HUB.y})`} d="M0-14L4-4L14 0L4 4L0 14L-4 4L-14 0L-4-4Z" fill="#0e1c30" />
        </g>
      </svg>
    </BlueprintSheet>
  );
}
