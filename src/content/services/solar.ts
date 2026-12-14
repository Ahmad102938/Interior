import type { ServiceConfig } from "./types";

export const solar: ServiceConfig = {
  key: "solar",
  slug: "solar-renewable-energy",
  serviceNumber: "02",
  title: "Solar & Renewable Energy",
  headline: ["Powering Progress", "Through Clean Energy."],
  description:
    "Solar installation and commissioning services — mounting structures, PV modules, electrical integration and the civil works that support them, delivered safely and on schedule.",
  metaDescription:
    "Solar EPC execution support from ADIDEV: solar infrastructure development, structure and PV module installation, solar electrical infrastructure, equipment integration, installation & commissioning, civil works and maintenance.",
  heroImage: { src: "/images/projects/solarImg.png", alt: "Site team installing a module on a ground-mounted solar array — illustrative visualisation", position: "50% 35%", caption: "Illustrative visualisation" },
  overview: {
    title: ["Clean energy needs", "careful installation."],
    body: [
      "India's shift to renewable power depends on solar plants that are built right the first time. ADIDEV provides the on-ground infrastructure, installation and commissioning that turns an approved solar design into a working plant.",
      "Our crews erect structures, mount PV modules, integrate inverters and electrical equipment, and complete the civil and allied works around them — as a full package or as defined work fronts within a larger EPC programme.",
    ],
    scopeNote:
      "We install to the developer's or EPC contractor's design and specification. Modules, inverters and structures are supplied by the client or its nominated vendors.",
    strengths: {
      label: "Our approach",
      points: [
        "Efficient sequencing of crews and materials on site",
        "Installation quality checked at every stage",
        "Safety compliance on every work front",
        "Dependable on-site support through commissioning",
      ],
    },
    alsoDelivered: {
      label: "Also within Solar",
      title: "E-Mobility & EV Infrastructure",
      copy: "Clean power and electric mobility go together. Our solar and electrical teams also install, power and commission EV charging points for commercial, public and residential sites.",
      points: ["EV charger installation", "Power distribution & grid coordination", "Commissioning & support"],
    },
  },
  capabilities: {
    intro: "Eight service lines from groundwork to long-term upkeep. Scope is agreed project by project.",
    groups: [
      {
        title: "Civil & structures",
        intro: "The ground and the frames the array stands on.",
        items: [
          { number: "01", title: "Solar Infrastructure Development", copy: "Preparing the site and supporting infrastructure for the plant." },
          { number: "02", title: "Civil & Allied Solar Works", copy: "Foundations, trenches, pathways and associated civil scope." },
          { number: "03", title: "Solar Structure Installation", copy: "Module mounting structures erected true to the layout." },
        ],
      },
      {
        title: "Modules & electrical",
        intro: "Panels, cabling and the equipment that converts power.",
        items: [
          { number: "04", title: "Solar PV Module Installation", copy: "Modules handled, mounted and secured to specification." },
          { number: "05", title: "Solar Electrical Infrastructure", copy: "DC and AC cabling, earthing and electrical works." },
          { number: "06", title: "Equipment Installation & Integration", copy: "Inverters, panels and allied equipment installed and connected." },
        ],
      },
      {
        title: "Commissioning & upkeep",
        intro: "Bringing the plant online and keeping it there.",
        items: [
          { number: "07", title: "Installation & Commissioning (I&C)", copy: "Pre-commissioning checks, testing and energisation support." },
          { number: "08", title: "Maintenance & Rectification", copy: "Periodic upkeep and correction of faults in operating plants." },
        ],
      },
    ],
  },
  feature: {
    kind: "solar-array",
    navLabel: "Array build-up",
    eyebrow: "Inside the array",
    title: ["Layer by layer,", "ground to grid."],
    intro: "A cross-section of a ground-mounted plant. Select a layer to see which of our service lines delivers it.",
    callouts: [
      { label: "Site development", copy: "Site preparation and the infrastructure the plant needs.", covers: ["01"], at: [9, 81] },
      { label: "Civil & allied works", copy: "Foundations and associated civil works below the structures.", covers: ["02"], at: [18, 89] },
      { label: "Mounting structure", copy: "Structures erected and aligned to the approved layout.", covers: ["03"], at: [38, 56] },
      { label: "PV modules", copy: "Modules mounted, fixed and checked.", covers: ["04"], at: [24, 40] },
      { label: "DC cabling", copy: "String cabling and DC-side electrical infrastructure.", covers: ["05"], at: [56, 58] },
      { label: "Inverter & equipment", copy: "Inverters and electrical equipment installed and integrated.", covers: ["06"], at: [70, 48] },
      { label: "AC side & commissioning", copy: "AC-side works, testing and commissioning support.", covers: ["05", "07"], at: [88, 62] },
    ],
  },
  process: {
    intro: "Six stages, following the order in which a plant rises on site.",
    steps: [
      { title: "Site readiness", copy: "Access, layout marking and site development." },
      { title: "Civil works", copy: "Foundations and allied civil scope completed." },
      { title: "Structures", copy: "Mounting structures erected and aligned." },
      { title: "Modules", copy: "PV modules installed and secured." },
      { title: "Electrical integration", copy: "Cabling, inverters and equipment connected." },
      { title: "Commissioning", copy: "Testing, handover and maintenance support where contracted." },
    ],
  },
  projectCategories: ["solar"],
  referenceSlots: ["Solar farm / rooftop installation", "MMS / foundations", "PV modules / electrical"],
  relatedCapabilities: ["03", "04", "06"],
  qualityChecks: ["Material verification", "Stage-wise checks", "Testing records"],
  enquiry: {
    title: "Have a Solar Site Ready to Build?",
    copy: "Tell us the capacity, location and the packages you need — structures, modules, electrical or full installation and commissioning.",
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
