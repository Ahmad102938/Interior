"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Odometer-style count-up for stats ("120+", "04"). The first time the figure scrolls
 * into view, every digit rolls smoothly up through one full turn and settles on its
 * value, left digit first. Prefix/suffix text ("+") stays still.
 *
 * Rolling digit strips move with a GPU transform and a long ease-out, so even a small
 * number like 04 animates as one continuous motion rather than stepping 1-2-3-4.
 *
 * The server renders every digit already settled, so no-JS visitors, crawlers and
 * reduced-motion users see the real number; screen readers get it from the sr-only copy.
 */
const DURATION = 2200; // ms per digit
const STAGGER = 120; // ms between digits, left to right
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)"; // expo-out: quick start, long soft landing
const ROW = 1.3; // em — tall enough for old-style figures' descenders
const DIGITS = "01234567890123456789"; // two turns: each digit lands on its second-turn copy

const at = (row: number) => `translateY(${-row * ROW}em)`;

export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!match || !root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const strips = [...root.querySelectorAll<HTMLElement>("[data-strip]")];
    const settled = strips.map((s) => s.style.transform);
    // Park every digit at 0 before the section is seen.
    strips.forEach((s) => {
      s.style.transition = "none";
      s.style.transform = at(0);
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        strips.forEach((s, i) => {
          s.style.transition = `transform ${DURATION}ms ${EASE} ${i * STAGGER}ms`;
          s.style.transform = settled[i];
        });
      },
      { threshold: 0.6 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      strips.forEach((s, i) => {
        s.style.transition = "none";
        s.style.transform = settled[i];
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once per value
  }, [value]);

  if (!match) return <>{value}</>;
  const [, prefix, digits, suffix] = match;

  return (
    <span ref={ref} className="inline-flex">
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex">
        {prefix}
        {[...digits].map((d, i) => (
          // Sized by the settled digit; clips only vertically so wider digits can pass through,
          // with soft top/bottom edges so digits fade in and out as they roll.
          <span
            key={i}
            className="relative inline-grid [overflow-y:clip] [mask-image:linear-gradient(transparent,black_14%,black_86%,transparent)]"
            style={{ height: `${ROW}em`, marginBlock: `${(1 - ROW) / 2}em` }}
          >
            <span className="invisible col-start-1 row-start-1" style={{ lineHeight: `${ROW}em` }}>
              {d}
            </span>
            <span
              data-strip
              className="absolute inset-x-0 top-0 flex flex-col items-center will-change-transform"
              style={{ transform: at(10 + Number(d)), lineHeight: `${ROW}em` }}
            >
              {[...DIGITS].map((n, j) => (
                <span key={j}>{n}</span>
              ))}
            </span>
          </span>
        ))}
        {suffix}
      </span>
    </span>
  );
}
