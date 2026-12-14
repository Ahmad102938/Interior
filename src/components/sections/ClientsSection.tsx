import { Handshake, HardHat, Layers, MapPinned, ShieldCheck, Target, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { verticals } from "@/content/verticals";
import { verticalClasses } from "@/components/ui/VerticalBadge";
import Image from "next/image";
import { publishable } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { EquipmentSection } from "./EquipmentSection";
import { homePage } from "@/content/pages/home";

const whyIcons = { layers: Layers, map: MapPinned, hardhat: HardHat, workflow: Workflow, shield: ShieldCheck, target: Target, handshake: Handshake };

/** Why Adidev, approved client logos, testimonials and resources. */
export function ClientsSection({ index = "04" }: { index?: string }) {
  const c = homePage.clients;
  const logos = publishable(c.logos);
  const quotes = publishable(c.testimonials);
  return (
    <section id="clients" data-nav-theme="light" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading index={index} {...c.heading} align="split" />
        {/* Icon-led tiles: the idea at a glance, one short line each. The first reason is the
            featured tile and shows the four verticals it refers to. */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-4" data-reveal-stagger>
          {c.whyCards.map((w, i) => {
            const Icon = whyIcons[w.icon];
            if (i === 0)
              return (
                <li key={w.title} className="relative col-span-2 flex flex-col justify-between overflow-hidden bg-navy p-6 text-white sm:p-8">
                  <span aria-hidden className="pointer-events-none absolute -right-6 -bottom-10 font-display text-[11rem] leading-none text-white/[0.05] select-none">
                    {verticals.length}
                  </span>
                  <div className="relative">
                    <span className="grid size-12 place-items-center bg-white/10">
                      <Icon aria-hidden className="size-6 text-gold-pale" strokeWidth={1.5} />
                    </span>
                    <h3 className="display mt-6 text-3xl lg:text-4xl">{w.title}</h3>
                    <p className="mt-2 text-sm text-white/70">{w.copy}</p>
                  </div>
                  <ul aria-label="Our verticals" className="relative mt-8 flex flex-wrap gap-2">
                    {verticals.map((v) => (
                      <li key={v.key} className="flex items-center gap-2 border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium">
                        <span aria-hidden className={cn("size-2 rounded-full ring-1 ring-white/40", verticalClasses[v.key].bg)} />
                        {v.shortTitle}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            return (
              <li key={w.title} className="group flex flex-col border border-line bg-ivory-soft p-5 transition-colors duration-300 hover:border-gold/50 sm:p-6">
                <span className="grid size-11 place-items-center bg-white text-maroon ring-1 ring-line transition-colors duration-300 group-hover:bg-maroon group-hover:text-white">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-[0.9375rem] leading-snug font-semibold text-navy sm:text-base">{w.title}</h3>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate">{w.copy}</p>
              </li>
            );
          })}
        </ul>

        {logos.length > 0 && (
          <div className="mt-12 lg:mt-16" data-reveal>
            <p className="eyebrow text-gold-ink">{c.logosLabel}</p>
            {/* Ten logos: 5 × 2 from tablet up, 2 × 5 on phones. An odd last logo spans the phone row so there is no empty cell. */}
            <ul className="mt-6 grid grid-cols-2 border-t border-l border-line md:grid-cols-5">
              {logos.map((l, i) => (
                <li
                  key={l.name}
                  className={cn(
                    "flex h-24 flex-col items-center justify-center gap-1.5 border-r border-b border-line px-5 text-center text-[0.8125rem] font-semibold tracking-tight text-navy/60 transition-colors duration-300 hover:text-navy sm:h-28 md:px-4 lg:h-32 lg:px-6",
                    logos.length % 2 === 1 && i === logos.length - 1 && "col-span-2 md:col-span-1",
                  )}
                >
                  {l.logo ? (
                    <span className="relative h-12 w-full max-w-[8.5rem] sm:h-14 lg:h-16 lg:max-w-[10rem]">
                      <Image
                        src={l.logo}
                        alt={l.name}
                        fill
                        sizes="(min-width: 768px) 20vw, 45vw"
                        className="object-contain mix-blend-multiply"
                      />
                    </span>
                  ) : (
                    l.name
                  )}
                  <PendingBadge status={l.status} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {quotes.length > 0 && (
          <ul className="mt-12 grid gap-6 lg:mt-16 md:grid-cols-2" data-reveal-stagger>
            {quotes.map((q) => (
              <li key={q.author}>
                <figure className="border-l-2 border-gold pl-6">
                  <blockquote className="font-display text-2xl leading-snug text-navy">“{q.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm text-slate">
                    {q.author}, {q.role}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}

        <EquipmentSection />
      </div>
    </section>
  );
}
