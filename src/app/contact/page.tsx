import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { contactPage } from "@/content/pages/contact";

export const metadata: Metadata = {
  ...contactPage.meta,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-navy pt-16 lg:min-h-svh lg:pt-20">
      <ContactSection index="" headingLevel="h1" />
    </div>
  );
}
