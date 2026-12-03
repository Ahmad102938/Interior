import type { VerticalKey } from "@/config/theme";
import type { Status } from "@/lib/content";
import type { ProjectCategory } from "./projects";
import type { ImageAsset } from "./types";

/**
 * Industries = WHERE Adidev works. Services (verticals.ts) = WHAT it delivers;
 * projects (projects.ts) = what it has executed. The nine industries follow the
 * client's website content (Dec 2026); "requirements" are drawn from the related
 * verticals' service lists, so nothing here extends the approved scope.
 */
export type Industry = {
  id: string;
  slug: string;
  name: string;
  /** Short tile headline — a restatement of the description, not a new claim. */
  headline: string;
  shortDescription: string;
  /** Where the work happens, restated from the description for the detail page. */
  environment: string;
  /** Typical requirements, drawn from the related verticals' service lists. */
  requirements: string[];
  /** Restrained accent: the colour of the primary related vertical. */
  brandAccent: VerticalKey;
  /** Primary vertical first. */
  relatedVerticals: VerticalKey[];
  /** Project categories that count as references for this industry. */
  projectCategories: ProjectCategory[];
  image: ImageAsset;
  publicationStatus: Status;
};

export const industries: Industry[] = [
  {
    id: "01",
    slug: "telecom-telecommunications",
    name: "Telecommunications",
    headline: "Operators & tower companies",
    shortDescription: "Rollout, upgrade and upkeep of the sites and fibre routes that carry India's mobile and data traffic.",
    environment: "Live operator sites, tower company portfolios, fibre corridors and in-building coverage projects across telecom circles.",
    requirements: [
      "Network design, planning and TSP partner services",
      "Fibre optic cable laying and installation",
      "Equipment installation, I&C and IBS works",
      "Operations, maintenance and site rectification",
    ],
    brandAccent: "telecom",
    relatedVerticals: ["telecom"],
    projectCategories: ["telecom"],
    image: { src: "/images/projects/telecom2.jpg", alt: "Lattice telecom tower — illustrative visualisation", position: "72% 35%", caption: "Illustrative visualisation" },
    publicationStatus: "provisional",
  },
  {
    id: "02",
    slug: "renewable-energy",
    name: "Solar & Renewable Energy",
    headline: "Solar developers & EPCs",
    shortDescription: "Installation and commissioning support that helps solar developers and EPC contractors bring plants online.",
    environment: "Ground-mounted and rooftop solar sites, from prepared land to energised arrays.",
    requirements: [
      "Solar structure and PV module installation",
      "Solar electrical infrastructure and equipment integration",
      "Installation & commissioning (I&C)",
      "Civil and allied works, maintenance and rectification",
    ],
    brandAccent: "solar",
    relatedVerticals: ["solar"],
    projectCategories: ["solar"],
    image: { src: "/images/projects/solarimg.webp", alt: "Rows of ground-mounted solar arrays — illustrative visualisation", position: "50% 60%", caption: "Illustrative visualisation" },
    publicationStatus: "provisional",
  },
  {
    id: "03",
    slug: "power-electrical-infrastructure",
    name: "Power & Electrical Infrastructure",
    headline: "Power systems & electricals",
    shortDescription: "Installation, commissioning and upkeep of the power equipment that keeps critical sites running.",
    environment: "Equipment rooms, utility yards and plant areas where DG sets, battery banks, inverters and panels are installed.",
    requirements: [
      "DG, battery bank, inverter and SMPS installation",
      "Electrical equipment installation and commissioning",
      "Electrical fault rectification",
      "Site infrastructure upgradation",
    ],
    brandAccent: "telecom",
    relatedVerticals: ["telecom", "solar", "ev"],
    projectCategories: ["telecom", "solar"],
    image: { src: "/images/projects/test1.jpg", alt: "Electrical testing instruments used during installation and commissioning", position: "50% 50%" },
    publicationStatus: "provisional",
  },
  {
    id: "04",
    slug: "electric-mobility",
    name: "Electric Mobility",
    headline: "EV charging networks",
    shortDescription: "Charging infrastructure for fleets, charge-point operators, commercial premises and residential complexes.",
    environment: "Commercial car parks, public charging hubs, fleet depots and residential societies.",
    requirements: [
      "EV charging station installation",
      "Power distribution integration",
      "Grid connectivity coordination",
      "Maintenance and technical support",
    ],
    brandAccent: "ev",
    relatedVerticals: ["ev"],
    projectCategories: ["ev"],
    image: { src: "/images/projects/641-1.webp", alt: "Commercial building at dusk", position: "50% 55%" },
    publicationStatus: "provisional",
  },
  {
    id: "05",
    slug: "warehousing-logistics",
    name: "Warehousing & Logistics",
    headline: "Warehouses & distribution hubs",
    shortDescription: "Warehouses and logistics parks built with the clear spans, floors and yard space that operations depend on.",
    environment: "Distribution centres, storage warehouses and logistics parks with paved yards and loading areas.",
    requirements: [
      "Warehouse construction and development",
      "PEB and structural infrastructure works",
      "Industrial flooring",
      "Site development and infrastructure",
    ],
    brandAccent: "civil",
    relatedVerticals: ["civil"],
    projectCategories: ["industrial"],
    image: { src: "/images/projects/logi.jpeg", alt: "Steel-framed industrial shed on RCC pedestals — illustrative visualisation", position: "58% 78%", caption: "Illustrative visualisation" },
    publicationStatus: "provisional",
  },
  {
    id: "06",
    slug: "industrial-manufacturing",
    name: "Industrial & Manufacturing Facilities",
    headline: "Plants & production units",
    shortDescription: "Industrial sheds, structures and foundations for plants that need to run safely, day in and day out.",
    environment: "Manufacturing units, process plants and industrial estates — including facilities that stay operational during work.",
    requirements: [
      "Industrial shed construction",
      "Foundation and RCC works",
      "Structural fabrication and erection",
      "Renovation and repair works",
    ],
    brandAccent: "civil",
    relatedVerticals: ["civil"],
    projectCategories: ["industrial", "renovation"],
    image: { src: "/images/projects/indmn.jpeg", alt: "Structural frame under construction with tower crane — illustrative visualisation", position: "42% 55%", caption: "Illustrative visualisation" },
    publicationStatus: "provisional",
  },
  {
    id: "07",
    slug: "corporate-offices",
    name: "Corporate Offices",
    headline: "Workplaces",
    shortDescription: "Offices planned around how teams actually work, then fitted out turnkey.",
    environment: "Corporate headquarters, branch offices and business centres — new fit-outs and refurbishments.",
    requirements: [
      "Workspace planning and design",
      "Corporate office interiors",
      "Flooring, ceiling and partition works",
      "Electrical, lighting, HVAC and MEP coordination",
    ],
    brandAccent: "interiors",
    relatedVerticals: ["interiors"],
    projectCategories: ["interiors"],
    image: { src: "/images/projects/int9.jpg", alt: "Completed commercial lobby with lounge seating", position: "50% 55%" },
    publicationStatus: "provisional",
  },
  {
    id: "08",
    slug: "commercial-retail",
    name: "Retail & Commercial Establishments",
    headline: "Showrooms & customer spaces",
    shortDescription: "Showrooms and retail outlets that present the brand well and stand up to daily footfall.",
    environment: "Showrooms, retail outlets and customer-facing commercial premises.",
    requirements: [
      "Retail showroom development",
      "Interior architecture and 3D visualisation",
      "Furniture and fixture installation",
      "Renovation, refurbishment and repairs",
    ],
    brandAccent: "interiors",
    relatedVerticals: ["interiors", "ev"],
    projectCategories: ["interiors"],
    image: { src: "/images/projects/cmrt.jpeg", alt: "Open commercial floor with glazed meeting room — illustrative visualisation", position: "55% 50%", caption: "Illustrative visualisation" },
    publicationStatus: "provisional",
  },
  {
    id: "09",
    slug: "infrastructure-technology-companies",
    name: "Infrastructure & Technology Companies",
    headline: "Execution partner",
    shortDescription: "A field execution partner for infrastructure and technology firms that need dependable delivery on the ground.",
    environment: "Multi-site programmes run by infrastructure developers, network integrators and technology companies.",
    requirements: [
      "Turnkey project execution across verticals",
      "Vendor, manpower and logistics coordination",
      "Installation, commissioning and documentation",
      "Long-term maintenance support",
    ],
    brandAccent: "telecom",
    relatedVerticals: ["telecom", "civil", "solar"],
    projectCategories: ["telecom", "civil"],
    image: { src: "/images/projects/const.jpg", alt: "Civil construction site", position: "50% 50%" },
    publicationStatus: "provisional",
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
export const industryHref = (i: Pick<Industry, "slug">) => `/industries/${i.slug}`;
