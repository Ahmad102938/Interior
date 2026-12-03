import type { Heading } from "../types";

/** /careers */
export const careersPage = {
  meta: { title: "Careers", description: "Join ADIDEV in Karnal and on project sites across India — engineering, telecom, solar, civil, interior, EV and site-execution roles. See openings or send your resume." },
  hero: {
    eyebrow: "Careers",
    title: "Grow with a team",
    accent: "that builds India's infrastructure.",
    intro: "We are always looking for engineers, technicians, site supervisors and coordinators who care about doing the job safely and doing it well.",
  } satisfies Heading,
  areas: [
    { title: "Engineering roles", copy: "Telecom, electrical, civil, solar and EV engineers, plus technical coordinators." },
    { title: "Project & field roles", copy: "Project managers, site supervisors, technicians and quality and safety staff." },
    { title: "Design & business support", copy: "Interior designers, procurement, business development and administration." },
  ],
  /** Publish current openings only. Empty until HR supplies live roles. */
  openings: [] as { role: string; location: string; department: string }[],
  /** `{count}` is replaced with the number of openings. */
  openingsText: "{count} current openings.",
  noOpeningsText: "There are no published openings right now. Send your details using the form — “Careers” is already selected, and you can attach your resume in step 2.",
};
