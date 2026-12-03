import { cn } from "@/lib/utils";

export type QualityGraphicKind = "clipboard" | "shield" | "leaf" | "landmark";

/**
 * Line illustrations for the four quality pillars — read at a glance, before any text:
 *  clipboard → inspection checklist + stage checks ticking off
 *  shield    → hard hat + safety shield
 *  leaf      → leaf inside a recycling loop
 *  landmark  → stacked documents with an approval seal
 * Structure is drawn in faint white, the meaningful part in the pillar's accent colour.
 * Strokes marked data-draw trace themselves in as the tile scrolls into view (globals.css).
 */
export function QualityGraphic({ kind, accent, className, bright = false }: { kind: QualityGraphicKind; accent: string; className?: string; bright?: boolean }) {
  const base = bright ? "text-white/60" : "text-white/35";
  return (
    <svg viewBox="0 0 160 96" fill="none" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("h-full w-auto", className)}>
      {kind === "clipboard" && (
        <>
          <g className={base} stroke="currentColor">
            <rect x="22" y="14" width="56" height="72" rx="2" />
            <rect x="38" y="9" width="24" height="10" rx="2" />
            <path d="M46 36h22M46 52h22M46 68h16" />
            <path d="M98 48h12M126 48h12" strokeDasharray="2 4" />
          </g>
          <g className={accent} stroke="currentColor">
            <path data-draw pathLength={1} d="M32 36l3 3 5-6M32 52l3 3 5-6" />
            <rect x="31" y="63" width="9" height="9" rx="1" strokeDasharray="2 2" />
            <circle data-draw pathLength={1} cx="92" cy="48" r="6" />
            <path data-draw pathLength={1} d="M89 48l2 2 4-4" />
            <circle data-draw pathLength={1} cx="118" cy="48" r="6" />
            <path data-draw pathLength={1} d="M115 48l2 2 4-4" />
          </g>
          <circle className={base} stroke="currentColor" cx="144" cy="48" r="6" strokeDasharray="2 3" />
        </>
      )}

      {kind === "shield" && (
        <>
          <g className={base} stroke="currentColor">
            <path d="M28 64a32 30 0 0 1 64 0" />
            <path d="M20 64h80v7H20z" />
            <path d="M60 34v-4M52 36l3 20M68 36l-3 20" />
          </g>
          <g className={accent} stroke="currentColor">
            <path data-draw pathLength={1} d="M126 18l20 7v18c0 15-9 24-20 29-11-5-20-14-20-29V25z" />
            <path data-draw pathLength={1} d="M118 45l6 6 11-12" />
          </g>
          <path className={base} stroke="currentColor" d="M20 82h80" strokeDasharray="2 4" />
        </>
      )}

      {kind === "leaf" && (
        <>
          <g className={base} stroke="currentColor">
            <path d="M54 26a32 32 0 0 1 52 0" />
            <path d="M112 58a32 32 0 0 1-26 22" />
            <path d="M74 80a32 32 0 0 1-26-22" />
            <path d="M102 20l4 6-7 1M114 64l-2-7 7-2M50 76l-3-6 7-2" />
          </g>
          <g className={accent} stroke="currentColor">
            <path data-draw pathLength={1} d="M66 66c-2-22 12-34 30-34 1 20-10 34-30 34z" />
            <path data-draw pathLength={1} d="M66 66c6-10 14-18 24-26" />
          </g>
        </>
      )}

      {kind === "landmark" && (
        <>
          <g className={base} stroke="currentColor">
            <path d="M30 22h40l12 12v50H30z" opacity={0.5} transform="translate(-8 -6)" />
            <path d="M30 22h40l12 12v50H30z" />
            <path d="M70 22v12h12" />
            <path d="M40 44h32M40 54h32M40 64h20" />
          </g>
          <g className={accent} stroke="currentColor">
            <circle data-draw pathLength={1} cx="104" cy="66" r="18" />
            <circle cx="104" cy="66" r="13" strokeDasharray="1.5 3" />
            <path data-draw pathLength={1} d="M97 66l5 5 9-10" />
            <path d="M96 82l-4 10 8-3 4 6 2-11" />
          </g>
          <path className={base} stroke="currentColor" d="M120 30h22M120 40h14" strokeDasharray="2 4" />
        </>
      )}
    </svg>
  );
}
