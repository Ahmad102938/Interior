"use client";

import { ArrowUp } from "lucide-react";

/** Glides to the top (instant with reduced motion) and returns focus to the start of the page. */
export function BackToTop({ label }: { label: string }) {
  const onClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex min-h-9 items-center gap-2 text-white/60 transition-colors hover:text-white"
    >
      {label}
      <span className="grid size-8 place-items-center border border-white/20 transition-colors group-hover:border-gold-pale group-hover:text-gold-pale">
        <ArrowUp aria-hidden className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
