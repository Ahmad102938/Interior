import type { VerticalKey } from "@/config/theme";
import { verticals, serviceHref } from "./verticals";

export type NavItem = {
  label: string;
  href: string;
  /** Shown in the condensed desktop bar (1024–1279px). Others move into the menu. */
  primary?: boolean;
  children?: { label: string; href: string; vertical: VerticalKey }[];
};

/** Order follows the client's recommended menu; Industries, Capabilities and Quality follow it. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", primary: true },
  {
    label: "Our Services",
    href: "/services",
    primary: true,
    children: verticals.map((v) => ({ label: v.title, href: serviceHref(v), vertical: v.key })),
  },
  { label: "Projects", href: "/projects", primary: true },
  { label: "Our Clients", href: "/clients-partners", primary: true },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact", primary: true },
  { label: "Industries", href: "/industries" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Quality & Safety", href: "/quality-safety-compliance" },
];

export const isActivePath = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/** Footer "Company" column — header-level pages minus Home and Services (Services has its own column). */
export const footerQuickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Industries", href: "/industries" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Our Clients", href: "/clients-partners" },
  { label: "Quality & Safety", href: "/quality-safety-compliance" },
  { label: "Careers", href: "/careers" },
  { label: "FAQs", href: "/resources" },
];

/** Labels in the header and mobile menu. */
export const headerContent = {
  skipLink: "Skip to content",
  quoteCta: { label: "Request a Quote", href: "/request-a-quote" },
  menuLabel: "Menu",
  closeLabel: "Close",
  verticalsLabel: "Business verticals",
};

/** Footer headings and the bottom bar. Contact rows come from company.ts. */
export const footerContent = {
  /** One line under the logo. */
  blurb: "Integrated engineering and infrastructure solutions, delivered across India since 2017.",
  cta: { label: "Start a project", href: "/request-a-quote" },
  socialLabel: "Follow Adidev",
  servicesTitle: "Services",
  /** Shorter service names so the column stays compact on phones. */
  serviceLabels: {
    telecom: "Telecom Infrastructure",
    solar: "Solar & Renewables",
    civil: "Civil & Industrial",
    interiors: "Interiors & Fit-Out",
    ev: "E-Mobility & EV",
  } as Record<VerticalKey, string>,
  companyTitle: "Company",
  contactTitle: "Get in touch",
  /** "Get in touch" links here. */
  contactHref: "/contact",
  backToTop: "Back to top",
  /** Shown after "© <year>". */
  copyright: "ADIDEV Tele Infra Private Limited. All Rights Reserved.",
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

/** Breadcrumb names ("Home / Services / …") used at the top of inner pages. */
export const breadcrumbLabels = {
  home: "Home",
  about: "About",
  services: "Services",
  projects: "Projects",
  industries: "Industries",
  capabilities: "Capabilities",
  quality: "Quality & Safety",
  careers: "Careers",
  clients: "Our Clients",
  resources: "Resources",
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
};

/** Home › <page> */
export const crumbsFor = (page: keyof typeof breadcrumbLabels) => [{ label: breadcrumbLabels.home, href: "/" }, { label: breadcrumbLabels[page] }];
