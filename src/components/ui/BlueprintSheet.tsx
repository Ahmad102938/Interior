import { cn } from "@/lib/utils";

/**
 * Shared frame for the page-hero illustrations (Quality, Services, Careers): a technical
 * drawing sheet — faint grid, gold registration marks in the corners and a dimension line
 * underneath. Children are positioned inside the 5:4 sheet. Desktop only; phones keep the
 * hero compact.
 */
export function BlueprintSheet({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden className={cn("relative hidden lg:block", className)}>
      <div className="relative aspect-[5/4] border border-white/15 bg-white/[0.025] bg-[linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:24px_24px]">
        {children}
        {["top-0 left-0", "top-0 right-0 rotate-90", "right-0 bottom-0 rotate-180", "bottom-0 left-0 -rotate-90"].map((pos) => (
          <svg key={pos} viewBox="0 0 20 20" className={cn("absolute size-5 text-gold/80", pos)} fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 9V1h8" />
          </svg>
        ))}
      </div>
      <svg viewBox="0 0 400 12" preserveAspectRatio="none" className="mt-3 h-3 w-full text-white/30" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0.5 0v12M399.5 0v12M0 6h400" vectorEffect="non-scaling-stroke" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${(i + 1) * 40} 3v6`} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </div>
  );
}

/** Delay helper for the hero-visual animations (globals.css → "Hero sheet visuals"). */
export const delay = (ms: number, extra?: Record<string, string>) => ({ "--d": `${ms}ms`, ...extra }) as React.CSSProperties;
