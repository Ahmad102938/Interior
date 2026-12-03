import type { Fact, Status } from "@/lib/content";

export const company = {
  name: "ADIDEV",
  legalName: { value: "ADIDEV TELE INFRA PRIVATE LIMITED", status: "verified" } as Fact<string>,
  positioning: "Integrated Engineering & Infrastructure Solutions",
  tagline: ["Building Infrastructure.", "Empowering Progress."] as const,
  heroIntro:
    "Turnkey engineering and infrastructure delivery across India — telecom networks, solar energy, civil and industrial works, commercial fit-outs and EV charging, taken from planning to commissioning.",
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
      "ADIDEV is a Karnal-based engineering and infrastructure company delivering turnkey telecom, solar, civil and industrial, commercial interior and EV charging projects across India since 2017.",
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
};

export type ContactFact = { label: string; value: string; href?: string; status: Status };

export const contact: {
  office: ContactFact;
  phone: ContactFact;
  email: ContactFact;
  website: ContactFact;
  regional: ContactFact;
  social: { label: string; href: string; status: Status }[];
} = {
  office: { label: "Head office", value: "Karnal, Haryana, India", status: "verified" },
  phone: { label: "Official phone", value: "[Number]", status: "pending" },
  email: { label: "Business email", value: "[Email]", status: "pending" },
  website: { label: "Website", value: "www.adidev.co.in", href: "https://www.adidev.co.in", status: "verified" },
  regional: { label: "Regional offices", value: "[Verified office addresses]", status: "pending" },
  social: [
    { label: "LinkedIn", href: "#", status: "pending" },
    { label: "Instagram", href: "#", status: "pending" },
    { label: "Facebook", href: "#", status: "pending" },
    { label: "YouTube", href: "#", status: "pending" },
  ],
};
