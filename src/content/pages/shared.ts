import type { Cta, Heading } from "../types";

/**
 * Blocks reused on several pages: the enquiry/contact section, the closing
 * CTA banner and the "view all projects" tile.
 */
export const sharedContent = {
  /** Contact + enquiry form section (homepage, /contact). Contact details come from ../company.ts. */
  contact: {
    heading: {
      eyebrow: "Contact us",
      title: "Let's Build",
      accent: "Something Great Together.",
      intro: "Planning a telecom rollout, a solar facility, an industrial shed, a new office or an EV charging site? Tell us what you have in mind and our team will get back to you.",
    } satisfies Heading,
  },

  /** Maroon closing banner. Pages can override title/copy (see their page file). */
  ctaBanner: {
    title: "Ready to start your next project?",
    copy: "Send a short brief, drawings or a BOQ — we will review it and come back with next steps.",
    primary: { label: "Request a quote", href: "/request-a-quote" } satisfies Cta,
    secondary: { label: "Contact us", href: "/contact" } satisfies Cta,
  },

  /** Gallery: filter chips and the closing "View all projects" tile. */
  projectGallery: {
    allLabel: "All projects",
    emptyCategory: "No published projects in this category yet.",
    viewAll: { eyebrow: "Portfolio", title: "View all", accent: "projects", copy: "Telecom, solar, civil, interiors and EV" },
  },

  /** 3D hero static fallback (reduced motion / no WebGL). */
  heroFallback: {
    stagesLabel: "Design → Plan → Build → Handover → Interior",
    swipeHint: "Swipe →",
    scrollHint: "Scroll to explore",
    /** Short vertical label beside the scroll line on large screens. */
    scrollShort: "Scroll",
  },
};
