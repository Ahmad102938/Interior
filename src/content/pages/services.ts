import type { Cta, Heading } from "../types";

/**
 * /services and the shared /services/[slug] template.
 * Each division's own copy, images and lists live in ../services/<vertical>.ts —
 * this file holds only the labels and headings every service page shares.
 */
export const servicesPage = {
  meta: {
    title: "Our Services",
    description:
      "Explore ADIDEV's four service verticals — telecom infrastructure, solar & renewable energy (including EV charging), civil & industrial construction and commercial interior fit-out — plus maintenance and technical services.",
  },

  hero: {
    heading: {
      eyebrow: "Our services",
      title: "Four verticals.",
      accent: "End-to-end delivery.",
      intro: "Planning, engineering, procurement, installation, commissioning, construction and maintenance — matched to what your business needs next.",
    } satisfies Heading,
  },

  /** Maintenance & Technical Services — a cross-vertical division shown on /services. */
  maintenance: {
    heading: {
      eyebrow: "Maintenance & technical services",
      title: "Keeping Infrastructure Operational.",
      accent: "Keeping Businesses Moving.",
      intro: "Infrastructure only pays off while it is running. Our maintenance and rectification teams monitor, repair and upgrade telecom, power, solar, electrical and industrial assets in the field, so problems are found early and fixed fast.",
    } satisfies Heading,
    servicesLabel: "What our field teams handle",
    services: [
      "Preventive & corrective maintenance",
      "Maintenance & rectification",
      "Complete telecom site infrastructure maintenance",
      "Structural maintenance & fabrication",
      "TSP partner maintenance services",
      "IBS maintenance works",
      "Solar structure & PV module I&C",
      "DG (diesel generator) installation & commissioning",
      "Air conditioner installation & commissioning",
      "Battery bank installation",
      "Inverter & SMPS installation",
      "Electrical equipment installation & commissioning",
      "Electrical fault rectification",
      "Site infrastructure upgradation",
    ],
    focusLabel: "What you can expect",
    focus: [
      { title: "Less downtime", copy: "Planned visits catch issues before they take a site offline." },
      { title: "Faster fixes", copy: "Faults identified and rectified quickly on site." },
      { title: "More reliable equipment", copy: "Regular care that keeps assets performing as designed." },
      { title: "Smooth field coordination", copy: "Crews, spares and reporting managed efficiently." },
      { title: "Long-term performance", copy: "Infrastructure that keeps delivering for years." },
    ],
    cta: { label: "Ask about a maintenance contract", href: "/request-a-quote" } satisfies Cta,
  },

  /** /services/[slug] — labels shared by every division page. */
  detail: {
    hero: { primaryLabel: "Request a quote", secondary: { label: "Explore capabilities", href: "#capabilities" } satisfies Cta },
    subnavCta: "Request a quote",
    /** Labels in the sticky in-page menu (the scope label comes from each service file: feature.navLabel). */
    subnav: { overview: "Overview", capabilities: "Capabilities", process: "Process", projects: "Projects", support: "Support", enquire: "Enquire" },
    overview: {
      eyebrow: "Overview",
      capabilityAreas: "Capability areas",
      processStages: "Process stages",
      sectorsServed: "Sectors served",
      scopeNoteLabel: "Scope note.",
    },
    capabilities: { eyebrow: "Capabilities", title: "What we", accent: "deliver." },
    process: { eyebrow: "Execution process" },
    support: {
      heading: {
        eyebrow: "Behind the delivery",
        title: "Engineering that",
        accent: "supports the site.",
        intro: "Each vertical leans on capabilities shared across the company. These are the ones this work relies on most.",
      } satisfies Heading,
      cardCta: "Capabilities",
      qualityLabel: "Quality checks on this work",
      qualityLink: { label: "Quality & safety", href: "/quality-safety-compliance" } satisfies Cta,
    },
    projects: {
      heading: { eyebrow: "Project references", title: "Work we", accent: "have delivered." },
      /** `{service}` is replaced with the division name (lower case). */
      intro: "Approved {service} references. Names, clients, locations and figures are published only once verified.",
      viewAll: "View all projects",
      conceptLabel: "Visual concept",
      empty: {
        title: "References are being prepared for publication.",
        copy: "The images above are visual concepts, not project records. References relevant to your scope can be shared on request.",
        cta: "Request references",
      },
    },
    enquiry: {
      eyebrow: "Enquire",
      primaryLabel: "Request a quote",
      secondary: { label: "Contact us", href: "/contact" } satisfies Cta,
      otherLabel: "Other divisions",
    },
  },
};
