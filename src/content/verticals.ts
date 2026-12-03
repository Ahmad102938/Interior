import { verticalImages } from "./media";
import type { VerticalKey } from "@/config/theme";

export type Vertical = {
  key: VerticalKey;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  /** Cinematic hero chapter copy. */
  story: { heading: string; copy: string; cta: string };
  summary: string;
  headline: string;
  highlights: string[];
  imageSlots: string[];
  industries: string[];
};

/** Division summaries used across the site. Full service-page content lives in data/services. */
export const verticals: Vertical[] = [
  {
    key: "telecom",
    slug: "telecom-infrastructure",
    number: "01",
    title: "Telecom Infrastructure",
    shortTitle: "Telecom",
    story: {
      heading: "Keeping India's networks connected.",
      copy: "Fibre routes, site civil works, equipment installation and the maintenance that keeps sites live.",
      cta: "Explore Telecom",
    },
    summary:
      "Network rollout support for operators and infrastructure companies — fibre laying, site civil works, equipment installation, commissioning and long-term site maintenance.",
    headline: "Connecting networks. Enabling communication.",
    highlights: [
      "Fibre optic cable laying & installation",
      "Installation & commissioning (I&C)",
      "IBS and telecom site civil works",
      "Operations, maintenance & rectification",
    ],
    imageSlots: ["Telecom tower / site execution", "Fibre / trenching", "Power / equipment"],
    industries: ["Telecommunications"],
  },
  {
    key: "solar",
    slug: "solar-renewable-energy",
    number: "02",
    title: "Solar & Renewable Energy",
    shortTitle: "Solar",
    story: {
      heading: "Helping clean power reach the grid.",
      copy: "Mounting structures, PV modules, electrical integration and commissioning for solar sites.",
      cta: "Explore Solar",
    },
    summary:
      "On-site delivery for solar projects — structures erected, modules mounted, electrical equipment integrated and the plant commissioned and maintained.",
    headline: "Powering progress through clean energy.",
    highlights: [
      "Solar structure installation",
      "PV module installation",
      "Electrical infrastructure & integration",
      "Civil, allied works and rectification",
    ],
    imageSlots: ["Solar farm / rooftop installation", "MMS / foundations", "PV modules / electrical"],
    industries: ["Solar & Renewable Energy"],
  },
  {
    key: "civil",
    slug: "civil-construction-infrastructure",
    number: "03",
    title: "Civil Construction & Industrial Infrastructure",
    shortTitle: "Civil",
    story: {
      heading: "Laying the groundwork for industry.",
      copy: "Industrial sheds, PEB structures, RCC foundations, warehouses and site development.",
      cta: "Explore Civil",
    },
    summary:
      "Industrial sheds, PEB and structural steel, RCC foundations, warehouses and flooring — engineered around how the facility will actually operate.",
    headline: "Strong foundations. Reliable infrastructure.",
    highlights: [
      "Industrial shed & warehouse construction",
      "PEB, structural fabrication & erection",
      "Foundation & RCC works",
      "Industrial flooring & site development",
    ],
    imageSlots: ["Civil / industrial construction", "RCC / foundations", "Industrial shed / warehouse"],
    industries: ["Industrial & Manufacturing Facilities", "Warehousing & Logistics"],
  },
  {
    key: "interiors",
    slug: "commercial-interior-fit-out",
    number: "04",
    title: "Commercial Interior & Fit-Out",
    shortTitle: "Interiors",
    story: {
      heading: "Turning floor plates into working spaces.",
      copy: "Corporate offices, retail showrooms and commercial facilities, designed and fitted out turnkey.",
      cta: "Explore Interiors",
    },
    summary:
      "Turnkey fit-outs for offices, showrooms and retail — workspace planning, 3D visualisation, civil and finishing works, MEP coordination and furniture installation.",
    headline: "Transforming spaces into functional environments.",
    highlights: [
      "Corporate office & retail showroom fit-outs",
      "Workspace planning & 3D visualisation",
      "Flooring, ceilings, partitions & lighting",
      "HVAC & MEP coordination",
    ],
    imageSlots: ["Completed commercial interior", "Office / retail", "Site execution"],
    industries: ["Corporate Offices", "Retail & Commercial Establishments"],
  },
  {
    key: "ev",
    slug: "e-mobility-ev-infrastructure",
    number: "05",
    title: "E-Mobility & EV Infrastructure",
    shortTitle: "E-Mobility",
    story: {
      heading: "Building the charging network electric mobility needs.",
      copy: "Charger installation, power distribution and grid coordination for EV charging sites.",
      cta: "Explore E-Mobility",
    },
    summary:
      "EV charging stations installed, powered and commissioned — with the electrical infrastructure, grid coordination and after-sales technical support behind them.",
    headline: "Enabling the future of electric mobility.",
    highlights: [
      "EV charging station installation",
      "Electrical infrastructure development",
      "Power distribution & grid coordination",
      "Maintenance & technical support",
    ],
    imageSlots: ["EV charging station", "Electrical panel / power distribution", "Charger commissioning"],
    industries: ["Electric Mobility", "Power & Electrical Infrastructure"],
  },
];

export const verticalBySlug = (slug: string) => verticals.find((v) => v.slug === slug);
export const verticalByKey = (key: VerticalKey) => verticals.find((v) => v.key === key)!;
export const serviceHref = (v: Pick<Vertical, "slug">) => `/services/${v.slug}`;
/** Interim illustrative render per vertical — replace with approved project photography. */
/** Image per vertical — edit in src/content/media.ts (verticalImages). */
export const verticalImage = (v: Pick<Vertical, "key">) => verticalImages[v.key].src;
