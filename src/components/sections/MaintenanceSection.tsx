import Link from "next/link";
import { ArrowUpRight, Wrench } from "lucide-react";
import { servicesPage } from "@/content/pages/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Maintenance & Technical Services — the cross-vertical field division (shown on /services). */
export function MaintenanceSection() {
  const m = servicesPage.maintenance;
  return (
    <section id="maintenance" data-nav-theme="dark" className="section-y scroll-mt-20 bg-navy text-white">
      <div className="container-page">
        <SectionHeading {...m.heading} align="split" tone="dark" />
        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h3 className="eyebrow text-gold-pale">{m.servicesLabel}</h3>
            <ul className="mt-6 grid border-t border-white/15 sm:grid-cols-2 sm:gap-x-8" data-reveal-stagger>
              {m.services.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-white/15 py-3.5 text-sm text-white/85">
                  <Wrench aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h3 className="eyebrow text-gold-pale">{m.focusLabel}</h3>
            <ol className="mt-6 space-y-6" data-reveal-stagger>
              {m.focus.map((f, i) => (
                <li key={f.title} className="flex gap-5">
                  <span className="font-display text-2xl text-gold-pale tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-semibold">{f.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{f.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href={m.cta.href}
              className="group mt-10 inline-flex min-h-12 items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white hover:text-gold-pale"
            >
              {m.cta.label}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
