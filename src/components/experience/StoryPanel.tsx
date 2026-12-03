import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homePage, type StoryChapter } from "@/content/pages/home";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const storyIntro = homePage.hero.intro;
const storyOutro = homePage.hero.outro;

/** Opening frame copy — HTML over the 3D world, never rendered in the canvas. */
export function IntroPanel({ className }: { className?: string }) {
  return (
    <div className={cn("max-w-[46rem]", className)}>
      <p className="eyebrow flex items-center gap-3 text-[0.6875rem] tracking-[0.16em] text-gold-pale sm:text-xs sm:tracking-[0.18em]">
        <span aria-hidden className="h-px w-8 shrink-0 bg-gold-pale/60 sm:w-10" />
        {storyIntro.eyebrow}
      </p>
      {/* Fluid size bound by width AND height, so the two-line tagline never crowds short laptop screens. */}
      <h1 className="display mt-[clamp(0.75rem,2.2svh,1.5rem)] text-[clamp(2.125rem,min(6.4vw,7.6svh),4.5rem)] leading-[1.02] text-white">
        <span className="block">{storyIntro.title}</span>
        <em className="block font-normal text-gold-pale">{storyIntro.accent}</em>
      </h1>
      <p className="mt-[clamp(0.875rem,2.6svh,1.75rem)] max-w-[32rem] text-[0.9375rem] leading-relaxed text-white/75 lg:text-base">{storyIntro.copy}</p>
      <div className="mt-[clamp(1.25rem,3.4svh,2.25rem)] flex flex-wrap gap-3">
        <Button href={storyIntro.primary.href} variant="primary">
          {storyIntro.primary.label}
        </Button>
        <Button href={storyIntro.secondary.href} variant="outline-light">
          {storyIntro.secondary.label}
        </Button>
      </div>
    </div>
  );
}

export function ChapterPanel({
  chapter,
  final = false,
  className,
  headingLevel: H = "h2",
}: {
  chapter: StoryChapter;
  final?: boolean;
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <div className={cn("max-w-[36rem]", className)}>
      <p className="eyebrow flex items-center gap-3 text-gold-pale">
        <span className="font-display text-lg tracking-normal text-white/90 tabular-nums">{chapter.number}</span>
        <span aria-hidden className="h-px w-10 bg-gold-pale/60" />
        {chapter.label}
      </p>
      <H className="display mt-[clamp(0.75rem,2.2svh,1.5rem)] text-[clamp(1.875rem,min(5vw,6.4svh),3.5rem)] leading-[1.04] text-balance text-white">{chapter.heading}</H>
      <p className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-[28rem] text-[0.9375rem] leading-relaxed text-white/75 lg:text-base">{chapter.copy}</p>
      <ul aria-label={`${chapter.label} scope`} className="mt-[clamp(1rem,2.6svh,1.75rem)] hidden flex-wrap gap-2 md:flex">
        {chapter.tags.map((t) => (
          <li key={t} className="border border-white/20 bg-white/5 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/80 backdrop-blur-[2px]">
            {t}
          </li>
        ))}
      </ul>
      {final && (
        <div className="mt-[clamp(1.25rem,3.4svh,2.25rem)] flex flex-col items-start gap-5">
          <div className="flex flex-wrap gap-3">
            <Button href={storyOutro.primary.href} variant="primary">
              {storyOutro.primary.label}
            </Button>
            <Button href={storyOutro.secondary.href} variant="outline-light">
              {storyOutro.secondary.label}
            </Button>
          </div>
          <Link href={storyOutro.alsoHref} className="group inline-flex min-h-11 items-center gap-2 text-sm text-white/65 transition-colors hover:text-gold-pale">
            {storyOutro.alsoLine}
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
