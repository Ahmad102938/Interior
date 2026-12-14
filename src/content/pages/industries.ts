import { image, type Cta, type Heading } from "../types";

/**
 * /industries and /industries/[slug] — section copy and images.
 * The industries themselves (name, description, image, requirements) live in ../industries.ts.
 */
export const industriesPage = {
  meta: {
    title: "Industries We Serve",
    description: "ADIDEV serves telecom, solar, power and electrical, warehousing, manufacturing, corporate office, retail and technology clients with engineering and infrastructure solutions.",
  },

  hero: {
    heading: {
      eyebrow: "Industries we serve",
      title: "Where we",
      accent: "deliver.",
      intro: "From operator networks and solar parks to factories and offices — the sectors where our teams are at work.",
    } satisfies Heading,
    primary: { label: "Explore industries", href: "#industries" } satisfies Cta,
    secondary: { label: "View projects", href: "/projects" } satisfies Cta,
    /** Three-image composition on large screens. */
    images: {
      main: image({ src: "/images/projects/Telecom.png", alt: "Telecom towers with antenna platforms at sunset", position: "30% 45%" }),
      plan: image({ src: "/images/projects/solarImg.png", alt: "Site team installing a solar module", position: "50% 35%" }),
      interior: image({ src: "/images/projects/constru.png", alt: "Site crew fixing reinforcement on a scaffolded structure at sunset", position: "50% 40%" }),
    },
  },

  explorer: {
    heading: {
      eyebrow: "Industries we serve",
      title: "Find your sector.",
      accent: "Nine industries, one partner.",
      intro: "Pick an industry to see the typical requirements we handle there, the verticals involved and, where approved, project references.",
    } satisfies Heading,
  },

  verticals: {
    heading: {
      eyebrow: "Business verticals",
      title: "Capabilities that",
      accent: "connect industries.",
      intro: "Our four verticals combine differently in each sector. These are the usual pairings — exact scope is always agreed per project.",
    } satisfies Heading,
    servesLabel: "Typically serves",
  },

  projects: {
    heading: {
      eyebrow: "Project proof",
      title: "Experience",
      accent: "in the field.",
      intro: "Approved project references, filtered by sector. Names, clients and figures are published only once verified.",
    } satisfies Heading,
    allLabel: "All industries",
    empty: {
      title: "Project references are being prepared for publication.",
      copy: "Only approved case studies are published. Select a sector above to see what we deliver there, or ask for references relevant to your scope.",
      cta: { label: "Request references", href: "/request-a-quote" } satisfies Cta,
    },
    noReference: {
      eyebrow: "No public reference yet",
      copy: "Approved project references for this sector will appear here. Until then, these are the requirements we support — references can be shared on request.",
    },
  },

  approach: {
    heading: {
      eyebrow: "Integrated delivery",
      title: "One method,",
      accent: "every environment.",
      intro: "Tower site, solar field, warehouse or showroom — every project follows the same six documented stages.",
    } satisfies Heading,
    link: { label: "The full execution framework", href: "/capabilities#execution" } satisfies Cta,
  },

  cta: {
    title: "Have a project in mind?",
    copy: "Tell us your sector, location and what you need built or maintained — we will suggest the right approach.",
  },

  /** /industries/[slug] — the shared template for every industry. */
  detail: {
    eyebrowSuffix: "Industries we serve",
    primary: { label: "Request a quote", href: "/request-a-quote" } satisfies Cta,
    /** `{vertical}` is replaced with the primary vertical's short name. */
    secondaryLabel: "{vertical} services",
    environment: { eyebrow: "Operating environment", title: "Where the work", accent: "happens." } satisfies Heading,
    requirementsLabel: "Key requirements we support",
    capabilities: { eyebrow: "Relevant capabilities", title: "What we bring", accent: "to this sector." } satisfies Heading,
    deliveredWithLabel: "Delivered with",
    viewService: "View service",
    references: { eyebrow: "Project references", title: "Experience", accent: "in the field." } satisfies Heading,
    previous: "Previous",
    next: "Next",
  },
};
