"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Browser back / forward (and trackpad swipe-back) don't run React view transitions,
 * so they would swap pages abruptly. This gives them the same feel as link
 * navigation: the outgoing page steps out at once, the restored page rises in.
 * Same-page history (hash changes) and reduced-motion users are left alone.
 */
export function HistoryFade() {
  const pathname = usePathname();
  const current = useRef(pathname);
  const pending = useRef(false);

  /** Rise the restored page into view (also the safety net, so it is never left hidden). */
  const reveal = () => {
    const main = document.getElementById("main");
    pending.current = false;
    if (!main) return;
    main.style.opacity = "";
    main.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  };

  useEffect(() => {
    if (pending.current && current.current !== pathname) reveal();
    current.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPop = () => {
      if (reduce.matches || location.pathname === current.current) return;
      const main = document.getElementById("main");
      if (!main) return;
      pending.current = true;
      main.style.opacity = "0"; // hide the outgoing page before the restored one paints
      // Safety: if the route turns out not to change, fade straight back in.
      window.setTimeout(() => pending.current && reveal(), 600);
    };
    // Capture phase: runs before the router's own listener re-renders the page.
    window.addEventListener("popstate", onPop, { capture: true });
    return () => window.removeEventListener("popstate", onPop, { capture: true });
  }, []);

  return null;
}
