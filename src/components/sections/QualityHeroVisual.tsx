import { cn } from "@/lib/utils";
import { BlueprintSheet } from "@/components/ui/BlueprintSheet";
import { QualityGraphic, type QualityGraphicKind } from "./QualityGraphic";

/**
 * Quality page hero visual — no text, just the four pillars as line drawings on a
 * blueprint sheet: checklist, hard hat + shield, leaf + recycling loop, approval seal.
 * Framed like a technical drawing (corner registration marks, dimension ticks) with an
 * inspection seal behind and gold connectors tying each pillar to the centre badge.
 *
 * Motion (globals.css → "Quality hero visual"), one short sequence on arrival:
 * pillars land in turn and trace their key strokes, connectors draw out from the
 * centre, the badge settles last. The seal's tick ring turns very slowly (one turn per
 * two minutes). Hovering a pillar brightens it. All of it is off for reduced motion.
 */
const cells: { kind: QualityGraphicKind; accent: string }[] = [
  { kind: "clipboard", accent: "text-gold" },
  { kind: "shield", accent: "text-[#6cc39a]" },
  { kind: "leaf", accent: "text-[#6cc39a]" },
  { kind: "landmark", accent: "text-[#9fb6d6]" },
];
/** Cell centres in the 2×2 grid, in % of the sheet (grid inset 9%). */
const centres = [
  [29.5, 29.5],
  [70.5, 29.5],
  [29.5, 70.5],
  [70.5, 70.5],
];
const STEP = 180; // ms between pillars

export function QualityHeroVisual({ className }: { className?: string }) {
  return (
    <BlueprintSheet className={className}>
        {/* Inspection seal behind everything; the tick ring turns slowly */}
        <svg viewBox="0 0 200 200" fill="none" className="absolute top-1/2 left-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 text-gold/25">
          <g data-qhv-ring>
            <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="1" />
            {Array.from({ length: 36 }, (_, i) => (
              <line key={i} x1="100" y1="6" x2="100" y2={i % 3 === 0 ? 16 : 11} stroke="currentColor" strokeWidth="1" transform={`rotate(${i * 10} 100 100)`} />
            ))}
          </g>
          <circle cx="100" cy="100" r="84" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 5" />
          <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* Connectors: centre badge → each pillar */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full text-gold/70">
          {centres.map(([x, y], i) => (
            <line
              key={i}
              data-qhv-link
              pathLength={1}
              x1="50"
              y1="50"
              x2={50 + (x - 50) * 0.55}
              y2={50 + (y - 50) * 0.55}
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              style={{ "--d": `${900 + i * 80}ms` } as React.CSSProperties}
            />
          ))}
        </svg>

        {/* Four pillars */}
        <div className="absolute inset-[9%] grid grid-cols-2 grid-rows-2">
          {cells.map((c, i) => (
            <div
              key={c.kind}
              data-qhv-cell
              style={{ "--d": `${300 + i * STEP}ms` } as React.CSSProperties}
              className={cn(
                "group flex items-center justify-center border-white/12 p-[8%] transition-colors duration-300 hover:bg-white/[0.035]",
                i % 2 === 0 && "border-r",
                i < 2 && "border-b",
              )}
            >
              <QualityGraphic
                kind={c.kind}
                accent={c.accent}
                bright
                className="h-auto w-full max-w-[15rem] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>

        {/* Centre badge */}
        <span data-qhv-core className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center border border-gold/60 bg-charcoal shadow-[0_0_0_6px_rgb(41_43_45/1),0_0_0_7px_rgb(175_137_88/0.25)]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5 text-gold">
            <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </span>

    </BlueprintSheet>
  );
}
