import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { VerticalsSection } from "@/components/sections/VerticalsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { MaintenanceSection } from "@/components/sections/MaintenanceSection";
import { servicesPage as page } from "@/content/pages/services";
import { crumbsFor } from "@/content/navigation";
import { ServicesHeroVisual } from "@/components/services/ServicesHeroVisual";

export const metadata: Metadata = {
  ...page.meta,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        {...page.hero.heading}
        crumbs={crumbsFor("services")}
        aside={<ServicesHeroVisual />}
      />
      <VerticalsSection />
      <MaintenanceSection />
      <CtaBanner />
    </>
  );
}
