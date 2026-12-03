import type { VerticalKey } from "@/config/theme";
import type { Status } from "@/lib/content";
import { industries } from "../industries";
import { image, imageMap, type Cta } from "../types";

/**
 * About page content. Sourced from the client's website content (Dec 2026):
 * Who We Are, Vision, Mission, Core Values and Project Execution.
 * Anything marked "pending" needs management approval and is never published
 * in production (see lib/content.ts and docs/CONTENT_VERIFICATION.md).
 *
 * Ownership rule: this page owns the company story (overview, vision, mission,
 * values, organisation, heritage). Other pages own service lists, capability
 * detail and quality practice detail — here they are summarised and linked.
 */

export const aboutIntro = {
  eyebrow: "About ADIDEV",
  title: "Building the foundation",
  accent: "for a connected, sustainable future.",
  lead: "Founded in 2017 and headquartered in Karnal, Haryana, ADIDEV delivers dependable turnkey infrastructure projects across India — starting in telecom and growing into renewable energy, civil and industrial construction, commercial interiors and electric mobility.",
  /** True, non-numeric facts — safe to publish. */
  // image: { src: "/images/projects/civil1.png", alt: "hero img" },
  facts: [
    { label: "Business verticals", value: "Five" },
    { label: "Delivery model", value: "Concept to completion" },
    { label: "Project reach", value: "Pan-India" },
  ],
};

export const aboutStory = {
  statement: "Every successful project starts with a strong foundation, thoughtful planning and a commitment to execute well.",
  body: "Our people combine technical know-how with dependable vendor networks and disciplined project management. That lets us carry a project from concept to completion for telecom operators, infrastructure companies, industrial organisations and commercial clients — and meet the operational standards each of them works to.",
  howWeWork: "Understand the requirement, plan it properly, coordinate the right people and materials, and stay on site until it is handed over.",
  /** The project lifecycle ADIDEV connects. */
  lifecycle: [
    "Infrastructure planning",
    "Engineering",
    "BOQ & estimation",
    "Procurement",
    "Vendor & manpower coordination",
    "Installation",
    "Construction",
    "Commissioning",
    "Maintenance",
  ],
};

export const vision = "To become a trusted pan-India engineering and infrastructure partner, contributing to India's growth through innovative, sustainable, and future-ready infrastructure solutions.";
export const mission = "To deliver high-quality engineering and infrastructure solutions through technical expertise, operational excellence, responsible execution, and long-term client partnerships.";

export const values: { name: string; detail: string }[] = [
  { name: "Integrity", detail: "Honest, transparent and ethical dealings with every client, partner and colleague." },
  { name: "Innovation", detail: "Open to new technology, fresh thinking and smarter ways of executing the work." },
  { name: "Customer Commitment", detail: "We take time to understand each requirement and deliver outcomes that add measurable value." },
  { name: "Quality & Safety", detail: "High standards of workmanship and quality control, with a safe workplace on every site." },
  { name: "Sustainability", detail: "Responsible construction and energy-efficient infrastructure that serves the long term." },
  { name: "Excellence in Execution", detail: "Proper planning, clear accountability, on-time delivery and a habit of continuous improvement." },
];

/** ADIDEV's role in each vertical — the About-page view (service lists live on the service pages). */
export const verticalRoles: Record<VerticalKey, string> = {
  telecom:
    "Our original line of business — network planning, fibre, I&C, IBS and the O&M that keeps operator sites live across circles.",
  solar:
    "Structures, modules, electrical integration and commissioning that help solar developers bring clean power online.",
  civil:
    "Industrial sheds, PEB structures, warehouses, foundations and flooring, built around how each facility will run.",
  interiors:
    "Offices, showrooms and retail spaces designed, visualised and fitted out as one turnkey package.",
  ev:
    "Charging stations, power distribution and grid coordination for the country's growing electric fleet.",
};

/** Industries served, and which verticals each draws on (single source: industries.ts; detail lives on /industries). */
export const industryMap: { name: string; verticals: VerticalKey[] }[] = industries.map((i) => ({ name: i.name, verticals: i.relatedVerticals }));

/** The six disciplines that connect every vertical (detail lives on /capabilities). */
export const disciplines = [
  "Engineering & design coordination",
  "BOQ & cost management",
  "Project planning",
  "Procurement & vendors",
  "Site execution",
  "Quality & handover",
];

export type FunctionKey = "pm" | "eng" | "design" | "proc" | "site" | "bd";

/** Organisational functions. */
export const functions: Record<FunctionKey, { name: string; role: string }> = {
  pm: { name: "Project management", role: "Schedules, coordination and progress reporting." },
  eng: { name: "Engineering & technical", role: "Drawings, technical coordination and documentation." },
  design: { name: "Design & architecture", role: "Space planning, design development and detailing." },
  proc: { name: "Procurement & vendors", role: "Material planning, sourcing and vendor management." },
  site: { name: "Site supervision & quality", role: "Execution, inspections and safety on the ground." },
  bd: { name: "Business development", role: "Client relationships, proposals and enquiries." },
};

/**
 * The six execution stages with the functions that lead and support each —
 * the About page's own angle on the process: who is involved, when.
 */
export const method: { number: string; title: string; detail: string; teams: FunctionKey[] }[] = [
  { number: "01", title: "Assess", detail: "We listen first — goals, specifications, site realities and expectations.", teams: ["bd", "pm", "eng"] },
  { number: "02", title: "Plan & engineer", detail: "Layouts, BOQs, cost estimates and a resource plan that the site can follow.", teams: ["eng", "design", "pm"] },
  { number: "03", title: "Procure & coordinate", detail: "Materials, equipment, vendors and crews scheduled to arrive when needed.", teams: ["proc", "pm", "site"] },
  { number: "04", title: "Execute & install", detail: "Building, fabricating, installing and commissioning to the approved plan.", teams: ["site", "pm", "eng"] },
  { number: "05", title: "Monitor quality & safety", detail: "Workmanship, safety and compliance checked while the work is in progress.", teams: ["site", "eng", "pm"] },
  { number: "06", title: "Test & hand over", detail: "Final inspections, rectification, documents and a clean handover.", teams: ["site", "eng", "bd"] },
];

/** Responsible execution — principles only (practice lists live on /quality-safety-compliance). */
export const responsibility: { title: string; principle: string; accent: "gold" | "emerald" }[] = [
  { title: "Quality assurance", principle: "Work is checked against approved drawings and BOQ — materials verified, workmanship inspected stage by stage, snags closed and testing recorded.", accent: "gold" },
  { title: "Health & safety", principle: "Every site starts with induction and PPE, identifies its risks, and reports incidents so corrective action follows.", accent: "emerald" },
  { title: "Sustainability", principle: "Responsible material use, waste management and resource efficiency — alongside our renewable-energy work.", accent: "emerald" },
];

/** Company facts. Pending items are hidden in production until confirmed. */
export const companyFacts: { label: string; value: string; status: Status; note?: string }[] = [
  { label: "Established", value: "2017", status: "verified" },
  { label: "Headquarters", value: "Karnal, Haryana", status: "verified" },
  { label: "Legal name", value: "ADIDEV TELE INFRA PRIVATE LIMITED", status: "verified" },
  { label: "Team strength", value: "[Verified team size]", status: "pending" },
  { label: "Offices", value: "[Verified office locations]", status: "pending" },
];

/** Section headings, labels and images for /about, in page order. */
export const aboutPage = {
  meta: {
    title: "About Us | Infrastructure Company in Karnal, Haryana",
    description:
      "Founded in 2017 in Karnal, ADIDEV Tele Infra is a pan-India engineering partner for telecom, solar, civil and industrial, interior fit-out and EV infrastructure. Our vision, mission and values.",
  },
  intro: {
    /** Hero image beside the intro. */
    image: image({ src: "/images/projects/int9.jpg", alt: "Completed commercial lobby with lounge seating and indoor landscaping", position: "50% 55%" }),
  },
  visionMission: { visionLabel: "Vision", missionLabel: "Mission" },
  story: { eyebrow: "Who we are", quoteLabel: "Our approach", lifecycleLabel: "Concept to completion, under one roof" },
  values: {
    heading: { eyebrow: "Our core values", title: "What we stand for,", accent: "project after project." },
    intro: "Six principles that shape how we quote, plan, build and treat the people we work with.",
  },
  verticals: {
    heading: { eyebrow: "Our business verticals", title: "Five verticals.", accent: "One trusted partner." },
    intro: "Specialist teams in each vertical, backed by shared planning, procurement, site and quality functions.",
    /** Photo on each vertical tile (shown in full colour under a dark scrim). */
    images: imageMap<VerticalKey>({
      telecom: { src: "/images/projects/telecom1.webp", alt: "Telecom towers with microwave dishes", position: "50% 40%" },
      solar: { src: "/images/projects/solarimg.webp", alt: "Site team installing solar modules", position: "50% 40%" },
      civil: { src: "/images/projects/sur1.png", alt: "Engineers surveying a building construction site", position: "50% 60%" },
      interiors: { src: "/images/projects/int1.jpeg", alt: "Fitted-out office lounge with breakout seating", position: "50% 55%" },
      ev: { src: "/images/projects/test1.jpg", alt: "Electrical testing instruments used during installation and commissioning", position: "50% 50%" },
    }),
    industriesLabel: "Industries we serve",
    industriesLink: { label: "Industry detail", href: "/industries" } satisfies Cta,
  },
  operatingSystem: {
    heading: { eyebrow: "How it connects", title: "Six disciplines", accent: "run through every vertical." },
    intro: "A fibre route, a solar plant or a showroom — the same core disciplines plan it, cost it, staff it, build it and close it out.",
    note: "In-house expertise is distinguished from qualified partner- or vendor-supported delivery on each project.",
    link: { label: "Capability detail", href: "/capabilities" } satisfies Cta,
    /** Centre of the diagram (two lines). */
    centre: ["One delivery", "team"],
    /** Screen-reader title/description of the diagram. */
    diagramTitle: "ADIDEV integrated operating system",
    diagramDescription: "Five business verticals around six shared disciplines, all connected to one delivery team.",
  },
  method: {
    heading: { eyebrow: "Method & people", title: "From planning", accent: "to project handover." },
    intro: "Six stages, each led by the people best placed to own it — so there is never doubt about who is responsible.",
    organisationLabel: "Our organisation",
    leadershipFallback: "Leadership & management",
  },
  responsible: {
    heading: { eyebrow: "Responsible execution", title: "Quality, safety, sustainability —", accent: "built into the work." },
    link: { label: "Quality, safety & compliance", href: "/quality-safety-compliance" } satisfies Cta,
  },
  journey: { heading: { eyebrow: "Our journey", title: "From telecom roots", accent: "to five verticals." }, timelineLabel: "Company journey" },
  cta: {
    title: "Let's build",
    accent: "something great together.",
    primary: { label: "Request a quote", href: "/request-a-quote" } satisfies Cta,
    secondary: { label: "View projects", href: "/projects" } satisfies Cta,
  },
};
