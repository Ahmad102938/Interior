import type { Status } from "@/lib/content";

export type Milestone = {
  id: string;
  period: string;
  title: string;
  description: string;
  status: Status;
};

/**
 * Company timeline. The founding year (2017, Karnal) is confirmed by the client;
 * the years each vertical was added still need management confirmation.
 */
export const history: Milestone[] = [
  {
    id: "commencement",
    period: "2017",
    title: "ADIDEV founded in Karnal",
    description: "The company starts out in Karnal, Haryana, with a focus on telecom infrastructure execution.",
    status: "verified",
  },
  {
    id: "incorporation",
    period: "[Year]",
    title: "Company incorporated",
    description: "Legal incorporation — publish only if management confirms it differs from the commencement date.",
    status: "pending",
  },
  {
    id: "telecom",
    period: "[Year]",
    title: "Multi-circle telecom operations",
    description: "Fibre, I&C, IBS and O&M work for operators and tower companies across telecom circles.",
    status: "pending",
  },
  {
    id: "solar",
    period: "[Year]",
    title: "Entry into solar & renewable energy",
    description: "Structure and PV module installation, electrical integration and commissioning for solar projects.",
    status: "pending",
  },
  {
    id: "civil",
    period: "[Year]",
    title: "Civil & industrial infrastructure",
    description: "Industrial sheds, PEB structures, warehouses and foundation works.",
    status: "pending",
  },
  {
    id: "interiors",
    period: "[Year]",
    title: "Commercial interior & fit-out",
    description: "Turnkey corporate office, retail and showroom fit-outs.",
    status: "pending",
  },
  {
    id: "ev",
    period: "[Year]",
    title: "E-mobility & EV infrastructure",
    description: "EV charging installation, power distribution and grid coordination.",
    status: "pending",
  },
  {
    id: "integrated",
    period: "Today",
    title: "One integrated operating model",
    description: "Five verticals sharing one planning, procurement, execution and quality system.",
    status: "pending",
  },
];
