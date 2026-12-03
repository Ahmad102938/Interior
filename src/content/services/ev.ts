import type { ServiceConfig } from "./types";

export const ev: ServiceConfig = {
  key: "ev",
  slug: "e-mobility-ev-infrastructure",
  serviceNumber: "05",
  title: "E-Mobility & EV Infrastructure",
  headline: ["Enabling the Future", "of Electric Mobility."],
  description:
    "EV charging infrastructure delivered end to end — chargers installed and commissioned, power distribution integrated, grid connectivity coordinated and sites supported after go-live.",
  metaDescription:
    "EV charging infrastructure services by ADIDEV: EV charging station installation, electrical infrastructure development, charger installation and commissioning, power distribution integration, grid connectivity coordination, and maintenance for commercial, public and residential sites.",
  heroImage: { src: "/images/projects/test1.jpg", alt: "Electrical testing instruments used during installation and commissioning", position: "50% 50%" },
  overview: {
    title: ["Charging points", "people can rely on."],
    body: [
      "Electric vehicles are only as practical as the chargers that serve them. ADIDEV builds the infrastructure behind EV charging — from the incoming supply and distribution boards to the charger itself — for commercial, public and residential locations.",
      "We draw on years of electrical and infrastructure execution in telecom and solar, so a charging site is planned for safe loading, installed cleanly and supported once it is in use.",
    ],
    scopeNote:
      "Chargers are supplied by the client or the charge-point operator. Grid connections are coordinated with the local distribution company, whose approvals and timelines apply.",
    strengths: {
      label: "Why choose Adidev for EV",
      points: [
        "Proven infrastructure execution experience",
        "In-house electrical installation and integration skills",
        "Safety and reliability built into every installation",
        "Capacity to scale from one site to a network",
        "A genuine commitment to sustainable mobility",
      ],
    },
  },
  capabilities: {
    intro: "Six service lines covering a charging site from power-up to aftercare. Scope is agreed project by project.",
    groups: [
      {
        title: "Power & electrical",
        intro: "Getting the right supply to the charger.",
        items: [
          { number: "01", title: "Electrical Infrastructure Development", copy: "Cabling, panels, earthing and civil works for the charging site." },
          { number: "02", title: "Power Distribution Integration", copy: "Integrating chargers with the site's existing distribution system." },
          { number: "03", title: "Grid Connectivity Coordination", copy: "Liaison with the utility for load sanction and connection." },
        ],
      },
      {
        title: "Chargers",
        intro: "Installing and switching on the equipment.",
        items: [
          { number: "04", title: "EV Charging Station Installation", copy: "AC and DC chargers mounted, wired and protected." },
          { number: "05", title: "Charging Equipment Installation & Commissioning", copy: "Testing, configuration and go-live support." },
        ],
      },
      {
        title: "Aftercare",
        intro: "Keeping chargers available.",
        items: [{ number: "06", title: "Infrastructure Maintenance & Technical Support", copy: "Preventive checks, fault response and repairs." }],
      },
    ],
  },
  feature: {
    kind: "journey",
    navLabel: "Site to go-live",
    eyebrow: "How a charging site comes together",
    title: ["From site survey", "to first charge."],
    intro: "The steps behind a working EV charging point — and which of our service lines covers each one.",
    steps: [
      { title: "Survey and load study", copy: "We assess available capacity, cable routes and parking layout before anything is ordered.", covers: ["01"] },
      { title: "Supply and grid", copy: "Distribution is extended or upgraded and the utility connection coordinated.", covers: ["02", "03"] },
      {
        title: "Install the chargers",
        copy: "Chargers are mounted, wired and protected, with signage and safe access in place.",
        covers: ["04"],
        image: { src: "/images/projects/test1.jpg", alt: "Electrical testing instruments used during installation and commissioning", position: "50% 50%" },
      },
      { title: "Commission and go live", copy: "Each charger is tested, configured and handed over ready for drivers.", covers: ["05"] },
      { title: "Support after launch", copy: "Maintenance visits and technical support keep uptime high.", covers: ["06"] },
    ],
  },
  process: {
    intro: "Six stages from first site visit to a charger in daily use.",
    steps: [
      { title: "Site survey", copy: "Location, parking and electrical capacity assessed." },
      { title: "Design & approvals", copy: "Electrical layout and utility applications prepared." },
      { title: "Electrical works", copy: "Cabling, panels and earthing completed." },
      { title: "Installation", copy: "Chargers mounted and connected." },
      { title: "Commissioning", copy: "Testing, configuration and handover." },
      { title: "Support", copy: "Maintenance and technical assistance after go-live." },
    ],
  },
  projectCategories: ["ev"],
  referenceSlots: ["EV charging station", "Electrical panel / power distribution", "Charger commissioning"],
  relatedCapabilities: ["03", "05", "06"],
  qualityChecks: ["Material verification", "Stage-wise checks", "Testing records"],
  enquiry: {
    title: "Adding EV Charging to Your Site?",
    copy: "Tell us the location, number of chargers and the type of site — commercial, public or residential.",
  },
  layout: [
    { section: "overview", surface: "white" },
    { section: "capabilities", surface: "ivory" },
    { section: "feature", surface: "white" },
    { section: "process", surface: "brand" },
    { section: "projects", surface: "ivory" },
    { section: "support", surface: "white" },
  ],
  verificationStatus: "provisional",
};
