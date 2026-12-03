import type { Heading } from "../types";

/** /clients-partners — body comes from the homepage clients section (home.ts → clients). */
export const clientsPage = {
  meta: { title: "Our Clients & Business Associates", description: "The telecom operators, energy companies and infrastructure organisations ADIDEV has partnered with, and why clients choose us for dependable execution." },
  hero: {
    eyebrow: "Our clients",
    title: "Building Partnerships.",
    accent: "Delivering Results.",
    intro: "We value every association with leading organisations and infrastructure partners — relationships earned through dependable execution and sustained by long-term collaboration.",
  } satisfies Heading,
};
