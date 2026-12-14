import type { VerticalKey } from "@/config/theme";
import type { Status } from "@/lib/content";
import type { Metric } from "../company";
import { renders } from "../media";
import { imageMap, type Cta, type Heading, type ImageAsset } from "../types";

/**
 * HOMEPAGE (/) — everything on the page, in the order it appears.
 *
 * Images: { src: "/images/…", alt: "…", position?: "50% 50%", caption?: "…" }.
 * Put the file in /public/images/… and write the path without "public".
 * Optional images (marked `?`) are not shown until you set them.
 *
 * Status: "verified" = always shown · "provisional" = shown · "pending" = hidden on the live site
 * (still visible in development, with an amber badge).
 *
 * Shown here, but edited in their own files because other pages use them too:
 *   - vertical panel text (summary, highlights) → ../verticals.ts
 *   - project cards                              → ../projects/<vertical>.ts
 *   - the six capabilities                       → ../capabilities.ts (capabilities)
 *   - the five execution stages                  → ../capabilities.ts (executionStages)
 *   - certifications                             → ../capabilities.ts (certifications)
 *   - contact details                            → ../company.ts (contact)
 *   - contact section heading + form             → ./shared.ts, ./forms.ts
 */

export type StoryChapter = {
  key: "design" | "plan" | "build" | "handover" | "interior";
  number: string;
  label: string;
  heading: string;
  copy: string;
  tags: string[];
};

export type EquipmentItem = {
  title: string;
  copy: string;
  /** Optional ownership tag — leave out until confirmed. */
  model?: "Owned" | "Leased" | "Hired" | "Partner-provided";
  status: Status;
  /** Optional photo, e.g. "/images/equipment/excavator.jpg". */
  image?: string;
  /** Optional CSS object-position for the photo crop, e.g. "50% 75%". */
  position?: string;
};

export const homePage = {
  /* ───────────── HERO — 3D "From Blueprint to Building" ───────────── */
  hero: {
    intro: {
      eyebrow: "Integrated Engineering & Infrastructure Solutions",
      title: "Building Infrastructure.",
      accent: "Empowering Progress.",
      copy: "Telecom, solar, civil and industrial, and commercial interiors — planned, built and maintained by one team across India. Scroll to see a project take shape.",
      primary: { label: "Start your project", href: "/request-a-quote" } satisfies Cta,
      secondary: { label: "Our services", href: "/services" } satisfies Cta,
    },
    /** One chapter per scroll stage. Keep copy short — each is on screen for a few seconds. */
    chapters: [
      {
        key: "design",
        number: "01",
        label: "Design",
        heading: "Every project starts with the requirement.",
        copy: "We study objectives, specifications and site conditions before a single line is drawn.",
        tags: ["Requirement assessment", "Site survey", "Layouts", "3D visualisation"],
      },
      {
        key: "plan",
        number: "02",
        label: "Plan",
        heading: "Planned properly, priced clearly.",
        copy: "BOQs, estimates, vendors and resources are fixed up front, so work on site runs to plan.",
        tags: ["Engineering", "BOQ & estimation", "Procurement", "Resource planning"],
      },
      {
        key: "build",
        number: "03",
        label: "Build",
        heading: "Then the site comes alive.",
        copy: "Foundations, structure, fabrication and installation — supervised daily and checked for quality and safety.",
        tags: ["Civil & RCC", "Structural erection", "Installation", "Safety monitoring"],
      },
      {
        key: "interior",
        number: "04",
        label: "Interior",
        heading: "Finished on the inside, too.",
        copy: "Offices and showrooms fitted out turnkey — ceilings, partitions, lighting, HVAC and furniture.",
        tags: ["Workspace planning", "Fit-out", "Electrical & HVAC", "Furniture"],
      },
      {
        key: "handover",
        number: "05",
        label: "Handover",
        heading: "Tested, documented, handed over.",
        copy: "Inspections done, snags rectified and records complete — then we stay on for maintenance.",
        tags: ["Testing & commissioning", "Rectification", "Documentation", "O&M support"],
      },
    ] as StoryChapter[],
    /** Buttons after the last chapter. */
    outro: {
      primary: { label: "View projects", href: "/projects" } satisfies Cta,
      secondary: { label: "Request a quote", href: "/request-a-quote" } satisfies Cta,
      alsoLine: "Also delivering telecom and solar infrastructure",
      alsoHref: "#verticals",
    },
    /**
     * Still images of the hero: [intro, design, plan, build, interior, handover].
     * Shown while the 3D scene loads, and as the whole hero on phones with reduced motion / no WebGL.
     */
    posters: [renders.drawing.src, renders.massing.src, renders.model.src, renders.construction.src, renders.interior.src, renders.completed.src],
  },

  /* ───────────── 01 — WHO WE ARE ───────────── */
  heritage: {
    heading: {
      eyebrow: "Who we are",
      title: "Rooted in Telecom.",
      accent: "Grown into Infrastructure.",
      intro: "Since 2017, ADIDEV has turned complex project requirements into efficient, high-quality outcomes — from planning and procurement to installation, commissioning and maintenance.",
    } satisfies Heading,
    link: { label: "Our story, values & people", href: "/about" } satisfies Cta,
    /**
     * Company figures (the 2×2 stat grid). Replace the [placeholders] with real numbers
     * and set status: "verified" to publish them.
     */
    metrics: [
      { id: "experience", value: "2017", label: "Year Established", detail: "Headquartered in Karnal, Haryana.", status: "verified" },
      { id: "presence", value: "Pan-India", label: "Project Presence", detail: "Infrastructure projects across India.", status: "verified" },
      { id: "team", value: "120+", label: "Workforce Strength", detail: "Engineers, technicians and site professionals.", status: "verified", countUp: true },
      { id: "verticals", value: "04", label: "Core Business Verticals", detail: "Telecom, Solar, Civil & Industrial, Commercial Interiors.", status: "verified", countUp: true },
    ] as Metric[],
  },

  /* ───────────── 02 — BUSINESS VERTICALS (also on /services) ───────────── */
  verticals: {
    heading: {
      eyebrow: "Our business verticals",
      title: "Comprehensive Solutions.",
      accent: "One Trusted Partner.",
      intro: "Four specialist verticals, each backed by the same planning, procurement and site discipline — so you deal with one accountable team.",
    } satisfies Heading,
    cardCta: "Explore service",
    /** Large image on each vertical panel. For your own photo: telecom: { src: "/images/…", alt: "…" } (no caption). */
    images: imageMap<VerticalKey>({
      telecom: { src: "/images/projects/641-1.webp", alt: "Completed commercial building at dusk" },
      solar: { src: "/images/projects/solar.webp", alt: "Completed solar panel installation" },
      civil: { src: "/images/projects/const.jpg", alt: "Completed civil construction site" },
      interiors: { src: "/images/projects/int.png", alt: "Completed interior design project" },
    }),
  },

  /* ───────────── 03 — SELECTED PROJECTS ───────────── */
  projects: {
    heading: {
      eyebrow: "Selected projects",
      title: "Proven Through",
      accent: "Projects.",
      intro: "Completed and ongoing work from our four verticals — scope, location and highlights, shared with client approval.",
    } satisfies Heading,
    /** How many project cards to show before the "View all" tile. */
    limit: 6,
    empty: { title: "Case studies are being prepared for publication.", cta: { label: "Request project references", href: "/contact" } satisfies Cta },
  },

  /* ───────────── 04 — ENGINEERING CAPABILITIES ───────────── */
  capabilities: {
    heading: {
      eyebrow: "Engineering capabilities",
      title: "One Integrated Approach.",
      accent: "Complete Project Control.",
      intro: "Planning, engineering, procurement, installation and handover run by one organisation — so nothing gets lost between teams.",
    } satisfies Heading,
    note: "In-house expertise is clearly distinguished from qualified partner- or vendor-supported delivery on every project.",
    cta: { label: "Explore capabilities", href: "/capabilities" } satisfies Cta,
    /** Optional photo behind the whole section (shown dimmed under the navy). */
    backgroundImage: undefined as ImageAsset | undefined,
  },

  /* ───────────── 05 — EXECUTION FRAMEWORK ───────────── */
  execution: {
    heading: {
      eyebrow: "Execution framework",
      title: "From Planning",
      accent: "to Project Handover.",
      intro: "A structured six-stage approach, so you always know where your project stands and what comes next.",
    } satisfies Heading,
    scrollHint: "Scroll to advance",
    stageLabel: "Stage",
    /**
     * Optional photo per stage (key = stage number), shown beside the stage text on large screens.
     * e.g. "01": { src: "/images/company/site-survey.jpg", alt: "Site survey" }
     */
    stageImages: {} as Record<string, ImageAsset>,
  },

  /* ───────────── 06 — QUALITY, SAFETY & GOVERNANCE (also on /quality-safety-compliance) ───────────── */
  quality: {
    heading: {
      eyebrow: "Quality, safety & governance",
      title: "Engineered with Discipline.",
      accent: "Delivered with Responsibility.",
      intro: "Clear practices on every site — from approved drawings and material verification to PPE, toolbox talks and documented handover.",
    } satisfies Heading,
    /**
     * icon: "clipboard" | "shield" | "leaf" | "landmark" · tone: "gold" | "emerald" | "navy"
     * Optional `image: { src, alt }` shows a photo at the top of that block.
     */
    blocks: [
      {
        title: "Quality assurance",
        icon: "clipboard",
        tone: "gold",
        items: ["Approved drawings & BOQ", "Material verification", "Workmanship inspection", "Stage-wise checks", "Defect / snag closure", "Testing records"],
      },
      {
        title: "Health & safety",
        icon: "shield",
        tone: "emerald",
        items: ["Site induction & toolbox talks", "PPE", "Risk identification", "Safe handling", "Housekeeping", "Incident reporting"],
      },
      {
        title: "Environmental responsibility",
        icon: "leaf",
        tone: "emerald",
        items: ["Responsible material use", "Waste management", "Resource efficiency", "Renewable energy support", "Responsible site practices"],
      },
      {
        title: "Governance & compliance",
        icon: "landmark",
        tone: "navy",
        items: ["Documented approvals", "Compliance documentation", "Transparent reporting", "Handover records"],
      },
    ] as { title: string; icon: "clipboard" | "shield" | "leaf" | "landmark"; tone: "gold" | "emerald" | "navy"; items: string[]; image?: ImageAsset }[],
    /** Screen-reader name for the list of four pillars. */
    pillarsLabel: "Quality, safety, environment and governance practices",
    certificationsLabel: "Certifications & compliance",
    /** Optional photo behind the whole section (shown dimmed under the charcoal). */
    backgroundImage: undefined as ImageAsset | undefined,
  },

  /* ───────────── 07 — WHY ADIDEV, CLIENTS & RESOURCES (also on /clients-partners) ───────────── */
  clients: {
    heading: {
      eyebrow: "Why choose Adidev",
      title: "Seven reasons to",
      accent: "build with Adidev.",
      intro: "What working with us looks like in practice — from the first site visit to years of support after handover.",
    } satisfies Heading,
    /**
     * The benefit tiles — keep `copy` to one short line; the icon carries the idea.
     * icon: "layers" | "map" | "hardhat" | "workflow" | "shield" | "target" | "handshake".
     * The first card is shown large, with the four verticals.
     */
    whyCards: [
      { title: "Integrated capabilities", copy: "Four verticals, one accountable team.", icon: "layers" },
      { title: "Pan-India execution", copy: "Teams that mobilise across regions.", icon: "map" },
      { title: "Experienced professionals", copy: "Skilled engineers on every site.", icon: "hardhat" },
      { title: "End-to-end management", copy: "From site survey to handover.", icon: "workflow" },
      { title: "Quality & safety first", copy: "Checked work, safe sites.", icon: "shield" },
      { title: "Client-centric approach", copy: "Shaped around your scope and timelines.", icon: "target" },
      { title: "Long-term partnership", copy: "Support long after handover.", icon: "handshake" },
    ] as { title: string; copy: string; icon: "layers" | "map" | "hardhat" | "workflow" | "shield" | "target" | "handshake" }[],
    logosLabel: "Organisations we have worked with",
    /**
     * Organisations ADIDEV has worked with (client website content, Dec 2026).
     * All ten approved by the client for publication (Dec 2026).
     * logo: a file in public/images/company (cleaned and upscaled, white background).
     * Without a logo the name is shown as text.
     */
    logos: [
      { name: "Bondada Group", logo: "/images/company/bondada-group.webp" },
      { name: "Indian Oil", logo: "/images/company/indian-oil.webp" },
      { name: "HFCL Group", logo: "/images/company/hfcl-group.webp" },
      { name: "MICADA Haryana", logo: "/images/company/micada-haryana.webp" },
      { name: "Indus Towers", logo: "/images/company/indus-towers.webp" },
      { name: "Vodafone Idea", logo: "/images/company/vodafone-idea.webp" },
      { name: "Jio", logo: "/images/company/jio.webp" },
      { name: "Crest Digitel", logo: "/images/company/crest-digitel.webp" },
      { name: "Tower Vision", logo: "/images/company/tower-vision.webp" },
      { name: "DU Digital Global", logo: "/images/company/du-digital-global.webp" },
    ].map((l) => ({ ...l, status: "verified" as Status })) as { name: string; logo?: string; status: Status }[],
    /** Genuine, approved quotes only. e.g. { quote: "…", author: "Name", role: "Title, Company", status: "verified" } */
    testimonials: [] as { quote: string; author: string; role: string; status: Status }[],
  },

  /** Equipment block at the end of section 07 (also listed on /capabilities). */
  equipment: {
    eyebrow: "Equipment & technical resources",
    title: "Resources behind the work.",
    note: "Each resource is labelled as owned, leased, hired or partner-provided.",
    items: [
      { title: "Construction equipment", copy: "Excavators, lifting equipment, access systems and other machinery, where available.", status: "verified", image: "/images/projects/eqpp1.png", position: "50% 55%" },
      { title: "Installation tools", copy: "Trade-specific tools and equipment for site installation and fit-out works.", status: "verified", image: "/images/projects/tool.png", position: "50% 60%" },
      { title: "Testing instruments", copy: "Electrical and other testing instruments relevant to the approved work scope.", status: "verified", image: "/images/projects/test2.png", position: "45% 50%" },
      { title: "Survey resources", copy: "Survey and measurement equipment for site assessment and setting out.", status: "verified", image: "/images/projects/surr1.png", position: "50% 75%" },
    ] as EquipmentItem[],
  },
};
