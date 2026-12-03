import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { quotePage } from "@/content/pages/contact";

export const metadata: Metadata = {
  ...quotePage.meta,
  alternates: { canonical: "/request-a-quote" },
};

export default function QuotePage() {
  return (
    <div className="bg-navy pt-16 lg:min-h-svh lg:pt-20">
      <ContactSection index="" headingLevel="h1" />
    </div>
  );
}
