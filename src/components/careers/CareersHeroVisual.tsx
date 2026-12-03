import { BlueprintSheet, delay } from "@/components/ui/BlueprintSheet";

/**
 * Careers page hero visual — no text. A site team in hard hats standing on rising steps
 * (a career path, coloured by vertical), a growth arc climbing behind them to a flag, and
 * three role badges floating above: engineering (bolt), design (set-square) and business
 * support (briefcase).
 *
 * Motion (globals.css → "Hero sheet visuals"): steps rise in turn, each person steps up
 * after their block, the growth arc draws and the flag lands; the role badges then float
 * gently. Reduced motion: shown still.
 */
const IVORY = "#f7efe2";
const GOLD = "#d8c398";
const GROUND = 340;
const steps = [
  { fill: "#1d593f", h: 60 },
  { fill: "#24426b", h: 110 },
  { fill: "#6b2633", h: 160 },
  { fill: "#af8958", h: 210 },
].map((s, i) => ({ ...s, x: 70 + i * 90, top: GROUND - s.h }));
const W = 70;

const badges = [
  {
    x: 92,
    y: 96,
    fill: "#14535c",
    icon: <path d="M2-12L-7 2H-1L-3 12L7-2H1Z" fill={GOLD} />,
  },
  {
    x: 164,
    y: 66,
    fill: "#6b2633",
    icon: (
      <>
        <path d="M-11 10L-11-11L10 10Z" fill={IVORY} />
        <path d="M-7 6L-7-2L1 6Z" fill="#6b2633" />
      </>
    ),
  },
  {
    x: 236,
    y: 100,
    fill: "#24426b",
    icon: (
      <>
        <path d="M-4-6V-10H4V-6" stroke={IVORY} strokeWidth="2" fill="none" />
        <rect x="-11" y="-6" width="22" height="15" rx="2" fill={IVORY} />
        <path d="M-11 0H11" stroke="#24426b" strokeWidth="1.5" />
      </>
    ),
  },
];

export function CareersHeroVisual({ className }: { className?: string }) {
  const last = steps[steps.length - 1];
  const poleX = last.x + W - 8;
  return (
    <BlueprintSheet className={className}>
      <svg viewBox="0 0 500 400" className="absolute inset-0 size-full">
        {/* Growth arc, behind everything */}
        <path data-hv-draw pathLength={1} d="M40 300C150 285 290 180 452 52" fill="none" stroke="rgb(216 195 152 / 0.5)" strokeWidth="2" style={delay(1100)} />
        <g data-hv-pop style={delay(1900)}>
          <path d="M452 52L447 64.4L439 55.6Z" fill={GOLD} />
        </g>

        {/* Ground */}
        <path d={`M30 ${GROUND}H470`} stroke="rgb(255 255 255 / 0.35)" strokeWidth="1.5" />
        <path d={Array.from({ length: 22 }, (_, i) => `M${40 + i * 20} ${GROUND + 2}l-8 10`).join("")} stroke="rgb(255 255 255 / 0.14)" />

        {/* Steps + people */}
        {steps.map((s, i) => {
          const cx = s.x + W / 2;
          const headY = s.top - 34;
          return (
            <g key={s.fill}>
              <g data-hv-rise style={delay(300 + i * 120)}>
                <rect x={s.x} y={s.top} width={W} height={s.h} fill={s.fill} stroke="rgb(255 255 255 / 0.2)" />
                <rect x={s.x} y={s.top} width="22" height="3" fill={i === steps.length - 1 ? IVORY : GOLD} />
              </g>
              <g data-hv-pop style={delay(600 + i * 120)}>
                <path d={`M${cx - 18} ${s.top - 1}v-7a18 16 0 0 1 36 0v7Z`} fill={IVORY} />
                <circle cx={cx} cy={headY} r="10" fill={IVORY} />
                <path d={`M${cx - 11} ${headY - 3}a11 10 0 0 1 22 0Z`} fill={GOLD} />
                <rect x={cx - 13} y={headY - 4} width="26" height="3" rx="1" fill={GOLD} />
              </g>
            </g>
          );
        })}

        {/* Flag at the top step */}
        <g data-hv-pop style={delay(1300)}>
          <path d={`M${poleX} ${last.top}V${last.top - 70}`} stroke={IVORY} strokeWidth="2" />
          <path d={`M${poleX} ${last.top - 70}L${poleX + 30} ${last.top - 61}L${poleX} ${last.top - 52}Z`} fill={GOLD} />
        </g>

        {/* Role badges, floating */}
        {badges.map((b, i) => (
          <g key={b.fill} data-hv-float style={delay(2200 + i * 600)}>
            <g data-hv-pop style={delay(1400 + i * 120)}>
              <circle cx={b.x} cy={b.y} r="30" fill="none" stroke="rgb(216 195 152 / 0.3)" strokeDasharray="2 4" />
              <circle cx={b.x} cy={b.y} r="24" fill={b.fill} stroke="rgb(255 255 255 / 0.25)" />
              <g transform={`translate(${b.x} ${b.y})`}>{b.icon}</g>
            </g>
          </g>
        ))}
      </svg>
    </BlueprintSheet>
  );
}
