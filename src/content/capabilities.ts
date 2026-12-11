import type { Status } from "@/lib/content";
import type { CapabilityGroupKey } from "./capabilityGroups";

export type Capability = {
  number: string;
  title: string;
  /** Presentation grouping only — the six names follow slide 12 exactly. */
  group: CapabilityGroupKey;
  /** Short editorial statement. */
  summary: string;
  description: string;
  /** Supporting activities, as listed on slide 12. */
  items: string[];
};

/** The six engineering & project capabilities (client presentation, slide 12). */
export const capabilities: Capability[] = [
  {
    number: "01",
    title: "Engineering & Design Coordination",
    group: "pre-construction",
    summary: "Translating requirements into coordinated technical direction.",
    description: "ADIDEV supports the technical definition of projects through requirement study, drawing coordination, consultant interaction and technical documentation.",
    items: ["Requirement study", "Architectural / technical drawing coordination", "Consultant coordination", "Technical documentation"],
  },
  {
    number: "02",
    title: "BOQ & Cost Management",
    group: "pre-construction",
    summary: "Bringing clarity to scope, quantities and cost.",
    description: "Supporting project definition and commercial understanding through quantity assessment, BOQ preparation, estimation and quotation comparison.",
    items: ["Quantity take-off", "BOQ preparation", "Cost estimation", "Quotation comparison", "Scope clarification"],
  },
  {
    number: "03",
    title: "Project Planning",
    group: "pre-construction",
    summary: "Structuring project requirements into a workable plan.",
    description: "Coordinating schedules, resources, site readiness and progress information to support organised project delivery.",
    items: ["Project scheduling", "Resource planning", "Site readiness", "Progress tracking", "Reporting"],
  },
  {
    number: "04",
    title: "Procurement & Vendors",
    group: "field-execution",
    summary: "Coordinating resources for effective project execution.",
    description: "Supporting project readiness through material planning, vendor identification, commercial comparisons, procurement coordination and delivery monitoring.",
    items: ["Material planning", "Vendor identification", "Commercial comparison", "Procurement coordination", "Delivery monitoring"],
  },
  {
    number: "05",
    title: "Site Execution",
    group: "field-execution",
    summary: "Turning project plans into on-ground progress.",
    description: "Supporting the execution phase through mobilisation, manpower coordination, civil and structural work, installation, finishing and site supervision.",
    items: ["Mobilisation", "Manpower coordination", "Civil / structural work", "Installation", "Finishing", "Site supervision"],
  },
  {
    number: "06",
    title: "Quality & Handover",
    group: "quality-completion",
    summary: "Bringing execution together through inspection and handover.",
    description: "Supporting project completion through material verification, workmanship inspection, stage-wise checks, snag closure, testing coordination and handover documentation.",
    items: ["Material checks", "Workmanship inspection", "Stage-wise checks", "Snag closure", "Testing coordination", "Handover documents"],
  },
];

/**
 * How the six capabilities connect, from requirement to handover (Integrated
 * delivery diagram). `output` restates each capability's activities — it is
 * a relationship between functions, not the six-stage methodology below.
 */
export const deliveryFlow: { number?: string; label: string; output: string }[] = [
  { label: "Requirements", output: "Client brief, site conditions and scope" },
  { number: "01", label: "Engineering & Design", output: "Coordinated drawings and documentation" },
  { number: "02", label: "BOQ & Cost", output: "Quantities, estimates and comparisons" },
  { number: "03", label: "Project Planning", output: "Schedule, resources and site readiness" },
  { number: "04", label: "Procurement & Mobilisation", output: "Materials, vendors and deliveries" },
  { number: "05", label: "Site Execution", output: "Supervised work on site" },
  { number: "06", label: "Quality & Handover", output: "Inspected, documented handover" },
];

/** Six-stage project execution approach (client website content, section 6). */
export const executionStages = [
  { number: "01", title: "Requirement Assessment", copy: "Objectives, technical specifications, site conditions and what the client expects at completion." },
  { number: "02", title: "Planning & Engineering", copy: "Execution strategy, layouts, BOQs, cost estimates and resource plans." },
  { number: "03", title: "Procurement & Coordination", copy: "Materials, equipment, vendors, manpower and logistics lined up for site." },
  { number: "04", title: "Execution & Installation", copy: "Construction, fabrication, installation and commissioning carried out on site." },
  { number: "05", title: "Quality & Safety", copy: "Workmanship, site safety, technical compliance and progress monitored throughout." },
  { number: "06", title: "Testing & Handover", copy: "Inspections, rectification, documentation and a formal handover." },
];

export type Certification = { name: string; issuer: string; scope: string; validity: string; status: Status };

/** Only add certifications whose validity and scope have been verified. */
export const certifications: Certification[] = [
  { name: "[Certification / registration]", issuer: "[Issuer]", scope: "[Scope]", validity: "[Valid until]", status: "pending" },
  { name: "[Licence]", issuer: "[Issuer]", scope: "[Scope]", validity: "[Valid until]", status: "pending" },
];

export const teamFunctions = [
  { title: "Project management", copy: "Planning, scheduling, coordination, and reporting." },
  { title: "Engineering & technical", copy: "Drawings, technical coordination, and documentation." },
  { title: "Design & architecture", copy: "Space planning, design development, and detailing." },
  { title: "Procurement & vendors", copy: "Material planning, sourcing, and commercial coordination." },
  { title: "Site supervision & quality", copy: "Site execution, inspections, and quality checks." },
  { title: "Business development", copy: "Client coordination, proposals, and enquiries." },
];

export const leadership: { name: string; designation: string; bio: string; status: Status }[] = [
  { name: "[Approved Name]", designation: "[Designation]", bio: "[Approved biography]", status: "pending" },
];

export const faqs = [
  { q: "What does ADIDEV do?", a: "We are an engineering and infrastructure company working across four verticals: telecom infrastructure, solar and renewable energy (including EV charging infrastructure), civil and industrial construction, and commercial interiors and fit-outs. We also provide maintenance and technical services for operating sites." },
  { q: "Where are you based, and where do you work?", a: "ADIDEV was established in 2017 and is headquartered in Karnal, Haryana. We take on projects across India — share your site location in the enquiry and we will confirm mobilisation." },
  { q: "Can you take on just one part of a project?", a: "Yes. Clients engage us for complete turnkey scopes and for individual packages such as fibre laying, solar structure installation, an industrial shed or an office fit-out." },
  { q: "How is a project run once we award it?", a: "Every job follows six stages — requirement assessment, planning and engineering, procurement and coordination, execution and installation, quality and safety monitoring, and testing and handover." },
  { q: "Do you maintain infrastructure after it is commissioned?", a: "Yes. Our maintenance division handles preventive and corrective maintenance, fault rectification and upgrades across telecom, solar, electrical and industrial sites." },
  { q: "What should I send with an enquiry?", a: "Drawings, a BOQ, specifications or a short description of the scope help us respond accurately. PDF, DOC/DOCX, XLS/XLSX, DWG, JPG and PNG files up to 10 MB are accepted." },
];
