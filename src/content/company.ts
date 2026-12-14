import type { Fact, Status } from "@/lib/content";

export const company = {
  name: "ADIDEV",
  legalName: { value: "ADIDEV TELE INFRA PRIVATE LIMITED", status: "verified" } as Fact<string>,
  positioning: "Integrated Engineering & Infrastructure Solutions",
  tagline: ["Building Infrastructure.", "Empowering Progress."] as const,
  heroIntro:
    "Turnkey engineering and infrastructure delivery across India — telecom networks, solar energy, civil and industrial works and commercial fit-outs, taken from planning to commissioning.",
  howWeWork:
    "We plan carefully, coordinate vendors and people, execute on site and stay accountable until the project is handed over.",
  vision:
    "To become a trusted pan-India engineering and infrastructure partner, contributing to India's growth through innovative, sustainable, and future-ready infrastructure solutions.",
  mission:
    "To deliver high-quality engineering and infrastructure solutions through technical expertise, operational excellence, responsible execution, and long-term client partnerships.",
  /** The five commitments named in the client brief. */
  commitments: ["Quality", "Innovation", "Safety", "Sustainability", "Timely Execution"],
  values: ["Integrity", "Innovation", "Customer Commitment", "Quality & Safety", "Sustainability", "Excellence in Execution"],
  headquarters: "Karnal, Haryana, India",
  /** Default browser-tab / Google text for the whole site (pages can override). */
  seo: {
    siteName: "ADIDEV",
    description:
      "ADIDEV is a Karnal-based engineering and infrastructure company delivering turnkey telecom, solar, civil and industrial and commercial interior projects across India since 2017.",
  },
  website: "www.adidev.co.in",
  siteUrl: "https://www.adidev.co.in",

  /** Confirmed in the client's website content (Dec 2026). */
  established: { value: "2017", status: "verified" } as Fact<string>,
};

export type Metric = {
  id: string;
  value: string;
  label: string;
  detail: string;
  status: Status;
  note?: string;
  /** Count the number up from zero when it scrolls into view. */
  countUp?: boolean;
};

export type ContactLine = { value: string; href?: string };
/** `value`/`href` is the primary entry; `lines`, when set, lists every entry (e.g. several emails). */
export type ContactFact = { label: string; value: string; href?: string; lines?: ContactLine[]; status: Status };

/** Every entry of a contact fact, one per line. */
export const contactLines = (c: ContactFact): ContactLine[] => c.lines ?? [{ value: c.value, href: c.href }];

export const contact: {
  office: ContactFact;
  phone: ContactFact;
  email: ContactFact;
  website: ContactFact;
  regional: ContactFact;
  social: { label: string; href: string; status: Status }[];
} = {
  office: { label: "Head office", value: "DF 162, Behind Herbal Park, Gharaunda, Distt. Karnal, Haryana\u00a0–\u00a0132114", status: "verified" },
  phone: { label: "Official phone", value: "+91 88268 21188", href: "tel:+918826821188", status: "verified" },
  email: {
    label: "Business email",
    value: "sandeep.rana@adidev.co.in",
    href: "mailto:sandeep.rana@adidev.co.in",
    lines: [
      { value: "sandeep.rana@adidev.co.in", href: "mailto:sandeep.rana@adidev.co.in" },
      { value: "growth@adidev.co.in", href: "mailto:growth@adidev.co.in" },
    ],
    status: "verified",
  },
  website: { label: "Website", value: "www.adidev.co.in", href: "https://www.adidev.co.in", status: "verified" },
  regional: { label: "Regional office", value: "Lake View Residency, 2nd Floor, Plot No. 79, Pocket 10, Sector 23B, Dwarka, New Delhi", status: "verified" },
  social: [
    { label: "LinkedIn", href: "#", status: "pending" },
    { label: "Instagram", href: "#", status: "pending" },
    { label: "Facebook", href: "#", status: "pending" },
    { label: "YouTube", href: "#", status: "pending" },
  ],
};
