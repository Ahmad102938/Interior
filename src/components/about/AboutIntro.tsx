import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { aboutIntro, companyFacts, aboutPage } from "@/content/pages/about";
import { publishable } from "@/lib/content";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { breadcrumbLabels } from "@/content/navigation";

/**
 * Refined opening — not a second cinematic hero. Two equal-height columns:
 * statement on the left, framed image on the right; company facts run as one
 * full-width rail underneath (only verified facts appear in production).
 */
export function AboutIntro() {
  const facts = publishable(companyFacts);
  return (
    <section data-nav-theme="overlay" className="relative overflow-clip bg-navy text-white lg:flex lg:min-h-svh lg:flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "linear-gradient(#d8c398 1px, transparent 1px), linear-gradient(90deg, #d8c398 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />
      <div className="container-page relative pt-32 pb-20 lg:pt-32 lg:pb-16 lg:flex lg:flex-1 lg:flex-col lg:justify-center">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs text-white/55">
            <li>
              <Link href="/" className="hover:text-white">
                {breadcrumbLabels.home}
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight aria-hidden className="size-3" />
              <span aria-current="page" className="text-white/80">
                {breadcrumbLabels.about}
              </span>
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-24">
          <div className="flex flex-col lg:py-2" data-hero-stagger>
            <p className="eyebrow flex items-center gap-3 text-gold-pale">
              <span aria-hidden className="h-px w-10 bg-gold-pale/60" />
              {aboutIntro.eyebrow}
            </p>
            <h1 className="display mt-6 text-[2.5rem] leading-[1.05] text-balance sm:text-[3.25rem] lg:text-[clamp(3rem,4.2vw,4rem)]">
              <span className="block">{aboutIntro.title}</span>
              <em className="block font-normal text-balance text-gold-pale">{aboutIntro.accent}</em>
            </h1>
            <p className="mt-7 max-w-[34rem] text-[0.9375rem] leading-[1.75] text-white/70 lg:mb-12 lg:text-base">{aboutIntro.lead}</p>

            <dl className="mt-10 grid grid-cols-3 border-t border-white/15 pt-6 lg:mt-auto lg:pt-7">
              {aboutIntro.facts.map((f, i) => (
                <div key={f.label} className={i > 0 ? "border-l border-white/15 pl-4 sm:pl-6" : "pr-4 sm:pr-6"}>
                  <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-white/50 sm:text-[0.6875rem]">{f.label}</dt>
                  <dd className="mt-2 font-display text-base leading-snug text-balance text-white sm:text-lg lg:text-xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="relative flex flex-col" data-hero>
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:min-h-[30rem] lg:flex-1">
              <Image
                data-reveal-image
                src={aboutPage.intro.image.src}
                alt={aboutPage.intro.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                style={{ objectPosition: aboutPage.intro.image.position }}
              />
              <span aria-hidden className="absolute inset-3 border border-gold-pale/30" />
            </div>
            {aboutPage.intro.image.caption && <figcaption className="mt-3 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-white/45">{aboutPage.intro.image.caption}</figcaption>}
          </figure>
        </div>

        {facts.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 border-t border-white/15 sm:grid-cols-3 lg:grid-cols-5">
            {facts.map((f) => (
              <div key={f.label} className="border-b border-white/10 py-5 pr-4 lg:border-b-0">
                <dt className="flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-white/50">
                  {f.label}
                  <PendingBadge status={f.status} />
                </dt>
                <dd className="mt-2 text-sm text-white/90">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
