import type { ServiceConfig } from "./types";

export const interiors: ServiceConfig = {
  key: "interiors",
  slug: "commercial-interior-fit-out",
  serviceNumber: "04",
  title: "Commercial Interior & Fit-Out",
  headline: ["Transforming Spaces", "into Functional Environments."],
  description:
    "Turnkey commercial interiors for corporate offices, retail showrooms and business facilities — planned, visualised, built and handed over by a single team.",
  metaDescription:
    "Commercial interior design and turnkey fit-out by ADIDEV: corporate office interiors, retail showrooms, workspace planning, 3D visualisation, civil and finishing works, flooring, ceilings, partitions, electrical, HVAC and MEP coordination, furniture installation and refurbishment.",
  heroImage: { src: "/images/projects/intrer.png", alt: "Open-plan commercial floor with a glazed meeting room — illustrative visualisation", position: "60% 50%", caption: "Illustrative visualisation" },
  overview: {
    title: ["Spaces that look right", "and work harder."],
    body: [
      "A good commercial interior earns its keep every working day. We design and fit out offices, showrooms, retail outlets and business facilities that balance brand, comfort and day-to-day efficiency.",
      "Design, technical coordination, material management and site execution sit with one team. Ideas agreed in the 3D view are what get built, and the handover is documented.",
    ],
    scopeNote:
      "Electrical, lighting, HVAC and other building services are coordinated across specialist trades within the fit-out. Our focus is commercial and business spaces rather than residential decoration.",
    strengths: {
      label: "How we run a fit-out",
      points: [
        "Planning and design development",
        "BOQ preparation before work begins",
        "Procurement managed end to end",
        "Execution with regular quality checks",
        "A clean, documented final handover",
      ],
    },
  },
  capabilities: {
    intro: "Twelve service lines covering design, build, services and aftercare. Scope is agreed project by project.",
    groups: [
      {
        title: "Plan & design",
        intro: "Deciding how the space will work and look.",
        items: [
          { number: "01", title: "Workspace Planning & Design" },
          { number: "02", title: "Interior Architecture & 3D Visualisation" },
        ],
      },
      {
        title: "Fit-out types",
        intro: "The spaces we deliver.",
        items: [
          { number: "03", title: "Turnkey Commercial Interior Fit-Outs" },
          { number: "04", title: "Corporate Office Interiors" },
          { number: "05", title: "Retail Showroom Development" },
        ],
      },
      {
        title: "Build & services",
        intro: "The fabric of the space and the systems inside it.",
        items: [
          { number: "06", title: "Interior Civil & Finishing Works" },
          { number: "07", title: "Flooring, Ceiling & Partition Works" },
          { number: "08", title: "Electrical & Lighting Works" },
          { number: "09", title: "HVAC & MEP Coordination" },
        ],
      },
      {
        title: "Furnish & sustain",
        intro: "Completing the space and keeping it in shape.",
        items: [
          { number: "10", title: "Furniture & Fixture Installation" },
          { number: "11", title: "Renovation & Refurbishment" },
          { number: "12", title: "Repair & Maintenance Services" },
        ],
      },
    ],
  },
  feature: {
    kind: "journey",
    navLabel: "Design to handover",
    eyebrow: "Brief to keys",
    title: ["From an empty floor", "to a working space."],
    intro: "How a commercial fit-out progresses with us — and which service lines carry each step.",
    steps: [
      {
        title: "Plan the workspace",
        copy: "We study how your teams or customers use the space and turn that into a zoned layout.",
        covers: ["01"],
        image: { src: "/images/posters/stage-0.jpg", alt: "Drafted floor layout on a technical grid — illustrative visualisation", position: "62% 45%", caption: "Illustrative visualisation" },
      },
      {
        title: "See it before it is built",
        copy: "Interior architecture and 3D views let you sign off finishes, lighting and furniture with confidence.",
        covers: ["02"],
        image: { src: "/images/posters/stage-2.jpg", alt: "Layered 3D model of floor plates and building services — illustrative visualisation", position: "50% 50%", caption: "Illustrative visualisation" },
      },
      {
        title: "Cost and procure",
        copy: "A clear BOQ, then materials and vendors lined up before site work starts.",
        covers: ["03", "04", "05"],
      },
      {
        title: "Build and coordinate",
        copy: "Civil and finishing works, floors, ceilings and partitions, with electrical, lighting, HVAC and MEP brought together on one programme.",
        covers: ["06", "07", "08", "09"],
        image: { src: "/images/projects/intrer.png", alt: "Workplace with feature lighting, workstations and planters — illustrative visualisation", position: "50% 55%", caption: "Illustrative visualisation" },
      },
      {
        title: "Furnish, hand over, look after",
        copy: "Furniture and fixtures installed, snags closed — and support for refurbishment and repairs later on.",
        covers: ["10", "11", "12"],
      },
    ],
  },
  process: {
    intro: "Six stages that take a fit-out from first conversation to final handover.",
    steps: [
      { title: "Brief", copy: "How the space will be used, by whom, and by when." },
      { title: "Design development", copy: "Layouts, materials and 3D visualisation." },
      { title: "BOQ", copy: "Quantities and costs agreed up front." },
      { title: "Procurement", copy: "Materials, furniture and vendors scheduled." },
      { title: "Execution & QC", copy: "Site works with regular quality checks." },
      { title: "Handover", copy: "Snag-free completion and documentation." },
    ],
  },
  projectCategories: ["interiors"],
  referenceSlots: ["Completed commercial interior", "Office / retail", "Site execution"],
  relatedCapabilities: ["01", "02", "04"],
  qualityChecks: ["Approved drawings and BOQ", "Material verification", "Workmanship inspection", "Defect / snag closure"],
  enquiry: {
    title: "Moving Into a New Space?",
    copy: "Share the carpet area, location and how you plan to use it — corporate office, showroom or retail outlet.",
  },
  layout: [
    { section: "overview", surface: "ivory" },
    { section: "feature", surface: "white" },
    { section: "capabilities", surface: "ivory" },
    { section: "process", surface: "brand" },
    { section: "projects", surface: "white" },
    { section: "support", surface: "ivory" },
  ],
  verificationStatus: "provisional",
};
