import { ShieldCheck } from "lucide-react";
import { certifications } from "@/content/capabilities";
import { publishable } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { cn } from "@/lib/utils";
import { homePage } from "@/content/pages/home";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { QualityGraphic } from "./QualityGraphic";

const tones = {
  gold: { accent: "text-gold", rule: "bg-gold" },
  emerald: { accent: "text-[#5fae86]", rule: "bg-emerald" },
  navy: { accent: "text-[#8fa6c6]", rule: "bg-navy" },
};
/** Content: src/content/pages/home.ts → quality.blocks */
const blocks = homePage.quality.blocks.map((b) => ({
  ...b,
  ...tones[b.tone],
}));

/** `standalone`: directly under the Quality page hero (same colour), which already carries the heading. */
export function QualitySection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const certs = publishable(certifications);
  return (
    <section
      id="quality"
      data-nav-theme="dark"
      className={cn(
        "section-y relative overflow-clip bg-charcoal text-white",
        standalone && "pt-0!",
      )}
    >
      <SectionBackdrop
        image={homePage.quality.backgroundImage}
        overlay="bg-charcoal/90"
      />
      <div className="container-page relative">
        {!standalone && (
          <SectionHeading
            index="06"
            {...homePage.quality.heading}
            tone="dark"
            align="split"
          />
        )}
        {/* Four pillars: one row on desktop, 2×2 on tablet, a swipeable row on phones.
            Points are short tags rather than bullet lines, so the section scans at a glance. */}
        <ul
          aria-label={homePage.quality.pillarsLabel}
          className={cn(
            "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4",
            !standalone && "mt-12 lg:mt-16",
          )}
          data-reveal-stagger
        >
          {blocks.map(
            ({ title, items, accent, rule, image, icon: kind }) => (
              <li
                key={title}
                className="relative flex w-[82%] shrink-0 snap-start flex-col border border-white/10 bg-charcoal-light p-6 sm:w-auto lg:p-7"
              >
                {image && (
                  <MediaSlot
                    src={image.src}
                    alt={image.alt}
                    slot={title}
                    position={image.position}
                    caption={image.caption}
                    className="-mx-6 -mt-6 mb-6 aspect-[16/9] lg:-mx-7 lg:-mt-7"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 82vw"
                  />
                )}
                <span
                  aria-hidden
                  className={cn("absolute top-0 left-0 h-0.5 w-12", rule)}
                />
                {/* Illustration on a faint blueprint grid — the idea before the words. A photo, if set, takes its place. */}
                {!image && (
                  <div className="-mx-6 -mt-6 mb-5 flex h-28 items-center justify-center border-b border-white/10 bg-white/[0.02] bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:16px_16px] py-3 lg:-mx-7 lg:-mt-7">
                    <QualityGraphic kind={kind} accent={accent} />
                  </div>
                )}
                <h3 className="display text-2xl leading-tight">{title}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {items.map((it) => (
                    <li
                      key={it}
                      className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs leading-snug text-white/75"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ),
          )}
        </ul>

        {certs.length > 0 && (
          <div
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3"
            data-reveal
          >
            <p className="eyebrow text-[0.6875rem] text-gold-pale">
              {homePage.quality.certificationsLabel}
            </p>
            <ul className="flex flex-wrap gap-2">
              {certs.map((c) => (
                <li
                  key={c.name}
                  title={`${c.issuer} · ${c.scope} · ${c.validity}`}
                  className="flex items-center gap-2 border border-white/10 bg-charcoal-light px-3 py-1.5 text-xs text-white/80"
                >
                  <ShieldCheck
                    aria-hidden
                    className="size-3.5 text-gold"
                    strokeWidth={1.75}
                  />
                  {c.name}
                  <PendingBadge status={c.status} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
