import Image from "next/image";
import { cn } from "@/lib/utils";
import { delay } from "@/components/ui/BlueprintSheet";

/**
 * Careers page hero visual: the careers illustration (a team exploring career paths),
 * standing on a soft ivory disc so it sits in the navy hero with no frame. The image
 * has a transparent background (white keyed out), so the disc shows through it and the
 * figures can spill past its edge. Pops in with the other hero visuals
 * (globals.css → "Hero sheet visuals"); still for reduced motion. Desktop only, like
 * the other hero visuals.
 */
export function CareersHeroVisual({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative hidden aspect-[900/760] lg:block", className)}>
      <span data-hv-pop style={delay(200)} className="absolute top-[6.5%] left-1/2 aspect-square h-[89.5%] -translate-x-1/2 rounded-full bg-ivory" />
      <div data-hv-pop style={delay(450)} className="absolute inset-x-[8.9%] top-[12%] bottom-[6.8%]">
        <Image src="/images/careers/careers-hero.webp" alt="" fill priority sizes="(min-width: 1280px) 540px, 42vw" className="object-contain" />
      </div>
    </div>
  );
}
