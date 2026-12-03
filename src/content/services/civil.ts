import type { ServiceConfig } from "./types";

export const civil: ServiceConfig = {
  key: "civil",
  slug: "civil-construction-infrastructure",
  serviceNumber: "03",
  title: "Civil Construction & Industrial Infrastructure",
  headline: ["Strong Foundations.", "Reliable Infrastructure."],
  description:
    "Industrial sheds, PEB structures, warehouses, RCC foundations and site development — civil and industrial construction delivered to specification and on time.",
  metaDescription:
    "Civil and industrial construction by ADIDEV: industrial shed and warehouse construction, PEB and structural steel works, foundation and RCC works, structural fabrication and erection, industrial flooring, site development and renovation.",
  heroImage: { src: "/images/projects/civil1.png", alt: "Multi-storey structure under construction with tower crane and site plant — illustrative visualisation", position: "45% 55%", caption: "Illustrative visualisation" },
  overview: {
    title: ["Built around", "how you operate."],
    body: [
      "A factory floor, a warehouse or a utility yard has to work for the people and machines inside it. We plan civil and industrial works around those operating requirements — load paths, clear spans, flooring loads and access — not just the drawings.",
      "Our scope runs from foundations and RCC through PEB and structural steel to industrial flooring and site development, and extends to renovating and repairing facilities that are already in use.",
    ],
    scopeNote:
      "Structural design is coordinated with the client's consultants. PEB and steel packages are fabricated and erected by Adidev or qualified fabrication partners, as agreed for each project.",
    strengths: {
      label: "What we bring to every build",
      points: [
        "Project planning & execution",
        "BOQ preparation & cost estimation",
        "Material & procurement management",
        "Vendor coordination",
        "Quality control & site supervision",
        "Handover with complete documentation",
      ],
    },
  },
  capabilities: {
    intro: "Ten service lines, from ground preparation to repair of operating facilities. Scope is agreed project by project.",
    groups: [
      {
        title: "Site & foundations",
        intro: "Preparing the ground and everything below slab level.",
        items: [
          { number: "01", title: "Site Development & Infrastructure" },
          { number: "02", title: "Foundation & RCC Works" },
          { number: "03", title: "Civil Construction & Allied Works" },
        ],
      },
      {
        title: "Industrial buildings",
        intro: "The facilities themselves.",
        items: [
          { number: "04", title: "Industrial Shed Construction" },
          { number: "05", title: "Warehouse Construction & Development" },
          { number: "06", title: "Industrial Flooring" },
        ],
      },
      {
        title: "Steel & structures",
        intro: "Frames, PEB systems and supporting steelwork.",
        items: [
          { number: "07", title: "PEB & Structural Infrastructure Works" },
          { number: "08", title: "Structural Fabrication & Erection" },
          { number: "09", title: "Fabrication & Supporting Structures" },
        ],
      },
      {
        title: "Renovation",
        intro: "Extending the life of existing facilities.",
        items: [{ number: "10", title: "Renovation & Repair Works" }],
      },
    ],
  },
  feature: {
    kind: "civil-anatomy",
    navLabel: "Industrial works",
    eyebrow: "Sheds & warehouses",
    title: ["What goes into", "an industrial shed."],
    intro: "The civil and structural packages behind a typical shed or warehouse. Select a point to see the service line it relates to.",
    image: { src: "/images/verticals/civil.jpg", alt: "Steel-framed industrial shed on RCC pedestals with starter bars — illustrative visualisation", caption: "Illustrative visualisation" },
    callouts: [
      { label: "Site development", copy: "Site preparation, levelling and the infrastructure around the building platform.", covers: ["01"], at: [45, 84] },
      { label: "Foundations & RCC", copy: "Footings, pedestals and RCC work carrying the columns above.", covers: ["02"], at: [67, 90] },
      { label: "Steel frame", copy: "PEB and structural steel fabricated and erected.", covers: ["07", "08"], at: [73.5, 60] },
      { label: "Shed & warehouse", copy: "The enclosed industrial building, completed for operation.", covers: ["04", "05"], at: [52, 40] },
    ],
  },
  process: {
    intro: "A build sequence with inspection points before anything is covered up.",
    steps: [
      { title: "Assessment", copy: "Operating requirements, site conditions and specifications." },
      { title: "BOQ & estimate", copy: "Quantities, costing and a construction plan." },
      { title: "Groundwork", copy: "Site development, excavation and foundations." },
      { title: "Structure", copy: "RCC, PEB and steel erected under supervision." },
      { title: "Finishing", copy: "Flooring, cladding and allied works completed and inspected." },
      { title: "Handover", copy: "Snag closure, documentation and handover." },
    ],
  },
  projectCategories: ["civil", "industrial", "renovation"],
  referenceSlots: ["Civil / industrial construction", "RCC / foundations", "Industrial shed / warehouse"],
  relatedCapabilities: ["01", "02", "05"],
  qualityChecks: ["Approved drawings and BOQ", "Material verification", "Workmanship inspection", "Stage-wise checks"],
  enquiry: {
    title: "Building a Shed, Warehouse or Plant?",
    copy: "Share drawings, a BOQ or simply the area and use — we will come back with a practical execution plan.",
  },
  layout: [
    { section: "overview", surface: "white" },
    { section: "feature", surface: "brand" },
    { section: "capabilities", surface: "ivory" },
    { section: "process", surface: "white" },
    { section: "projects", surface: "ivory" },
    { section: "support", surface: "white" },
  ],
  verificationStatus: "provisional",
};
