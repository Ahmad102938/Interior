import type { ServiceConfig } from "./types";

export const telecom: ServiceConfig = {
  key: "telecom",
  slug: "telecom-infrastructure",
  serviceNumber: "01",
  title: "Telecom Infrastructure",
  headline: ["Connecting Networks.", "Enabling Communication."],
  description:
    "End-to-end telecom infrastructure services — network planning, fibre laying, site civil works, equipment installation, commissioning and ongoing site maintenance for operators and tower companies.",
  metaDescription:
    "Telecom infrastructure services from ADIDEV: network design and planning, fibre optic cable laying, TSP partner services, IBS works, equipment installation and commissioning (I&C), site civil works, and operations & maintenance across India.",
  heroImage: { src: "/images/projects/Telecom.png", alt: "Lattice telecom towers with antenna platforms at sunset — illustrative visualisation", position: "30% 35%", caption: "Illustrative visualisation" },
  overview: {
    title: ["Where Adidev began —", "and still leads."],
    body: [
      "Telecom is the foundation ADIDEV was built on. Our teams support operators, infrastructure companies and technology partners with the work that makes a network dependable: planning the route, preparing the site, laying fibre, installing and commissioning equipment, and keeping every site in service afterwards.",
      "Having worked across multiple telecom circles, we can take on a single activity such as an IBS installation or a fibre stretch, or run complete site packages from first survey to O&M.",
    ],
    scopeNote:
      "Network equipment is installed, integrated and commissioned in coordination with the operator and its OEMs. Adidev executes and maintains — it does not manufacture or resell network hardware.",
    strengths: {
      label: "Why operators work with us",
      points: [
        "Hands-on track record in telecom infrastructure execution",
        "Teams able to mobilise for projects anywhere in India",
        "Installation and maintenance handled by one partner",
        "Quality, safety and network uptime treated as non-negotiable",
        "Flexible deployment for rollouts large and small",
      ],
    },
  },
  capabilities: {
    intro: "Ten service lines covering the full life of a telecom site. Scope is agreed project by project.",
    groups: [
      {
        title: "Plan & develop",
        intro: "Shaping the network before anything is built.",
        items: [
          { number: "01", title: "Network Design & Planning", copy: "Route, site and capacity planning aligned with the operator's rollout." },
          { number: "02", title: "Telecom Infrastructure Development", copy: "Development of new sites and upgrades to existing network infrastructure." },
          { number: "03", title: "TSP Partner Services", copy: "Field execution partner for telecom service providers across circles." },
        ],
      },
      {
        title: "Build & connect",
        intro: "Civil works, fibre and in-building coverage.",
        items: [
          { number: "04", title: "Telecom Site Civil & Allied Works", copy: "Foundations, plinths, shelters and the allied civil scope of a site." },
          { number: "05", title: "Fibre Optic Cable Laying & Installation", copy: "Trenching, ducting, cable pulling and splicing along the route." },
          { number: "06", title: "IBS (In-Building Solutions) Works", copy: "Indoor coverage infrastructure for malls, offices, hospitals and campuses." },
        ],
      },
      {
        title: "Install & commission",
        intro: "Getting equipment on air.",
        items: [
          { number: "07", title: "Telecom Equipment Installation", copy: "Mounting, cabling and integration of active and passive equipment." },
          { number: "08", title: "Installation & Commissioning (I&C)", copy: "Power-up, testing and acceptance of installed systems." },
        ],
      },
      {
        title: "Operate & maintain",
        intro: "Keeping live sites healthy.",
        items: [
          { number: "09", title: "Operations & Maintenance (O&M)", copy: "Scheduled preventive visits and responsive corrective maintenance." },
          { number: "10", title: "Site Maintenance & Rectification", copy: "Fault finding, repairs and upgrades that restore site performance." },
        ],
      },
    ],
  },
  feature: {
    kind: "telecom-site",
    navLabel: "Site scope",
    eyebrow: "On a typical site",
    title: ["Every layer of the site,", "one accountable team."],
    intro: "Where our services sit on a representative tower site. Select a point to see which service line covers it.",
    callouts: [
      { label: "Site civil works", copy: "Site preparation, access and the allied civil scope around the shelter.", covers: ["04"], at: [21, 78] },
      { label: "Foundations", copy: "Foundations and plinths built for the structure and equipment.", covers: ["04"], at: [38, 90] },
      { label: "Infrastructure development", copy: "New-build and upgrade works on the site's passive infrastructure.", covers: ["02"], at: [44, 44] },
      { label: "Antenna & equipment", copy: "Equipment mounted, cabled and integrated with the network.", covers: ["07"], at: [44, 14] },
      { label: "In-building coverage", copy: "IBS works that extend coverage inside buildings.", covers: ["06"], at: [10, 44] },
      { label: "Power-up & commissioning", copy: "Installed systems energised, tested and accepted.", covers: ["08"], at: [64, 62] },
      { label: "O&M and rectification", copy: "Preventive upkeep, fault rectification and site upgrades.", covers: ["09", "10"], at: [80, 56] },
      { label: "Fibre route", copy: "Fibre optic cable laid, ducted and installed back to the network.", covers: ["05"], at: [86, 90] },
    ],
  },
  process: {
    intro: "A typical site moves through six stages — from survey to a site that stays on air.",
    steps: [
      { title: "Survey & planning", copy: "Site visit, route study and an agreed execution plan." },
      { title: "Civil readiness", copy: "Foundations, plinths and allied works completed and checked." },
      { title: "Fibre & installation", copy: "Cable laid and equipment installed as per the approved design." },
      { title: "Integration", copy: "Systems integrated with the operator's network and OEM teams." },
      { title: "Commissioning", copy: "Testing, acceptance and site documentation." },
      { title: "O&M", copy: "Preventive and corrective maintenance to keep the site performing." },
    ],
  },
  projectCategories: ["telecom"],
  referenceSlots: ["Telecom tower / site execution", "Fibre / trenching", "Power / equipment"],
  relatedCapabilities: ["03", "05", "06"],
  qualityChecks: ["Stage-wise checks", "Workmanship inspection", "Testing records"],
  enquiry: {
    title: "Planning a Network Rollout?",
    copy: "Send us the circles, site count and scope — whether it is a fibre stretch, an IBS job or a multi-site O&M contract.",
  },
  layout: [
    { section: "overview", surface: "white" },
    { section: "capabilities", surface: "ivory" },
    { section: "feature", surface: "white" },
    { section: "process", surface: "brand" },
    { section: "projects", surface: "white" },
    { section: "support", surface: "ivory" },
  ],
  verificationStatus: "provisional",
};
