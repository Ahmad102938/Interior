import { cn } from "@/lib/utils";

/**
 * Shared backdrop for the page-hero illustrations (Quality, Services): a faint blueprint
 * grid and a soft glow that both fade out towards the edges, so the drawing sits in the
 * hero itself rather than in a framed box. Children are positioned inside the 5:4 area.
 * Desktop only; phones keep the hero compact.
 */
export function BlueprintSheet({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden className={cn("relative hidden lg:block", className)}>
      <div className="relative aspect-[5/4]">
        {/* Glow behind the drawing */}
        <div className="absolute inset-[-10%] bg-[radial-gradient(closest-side,rgb(216_195_152/0.10),rgb(216_195_152/0.03)_55%,transparent)]" />
        {/* Grid, dissolving into the hero at the edges */}
        <div className="absolute inset-[-8%] bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:24px_24px] bg-center [mask-image:radial-gradient(closest-side,#000_35%,transparent)]" />
        {children}
      </div>
    </div>
  );
}

/** Delay helper for the hero-visual animations (globals.css → "Hero sheet visuals"). */
export const delay = (ms: number, extra?: Record<string, string>) => ({ "--d": `${ms}ms`, ...extra }) as React.CSSProperties;
