import type { enquiryTypes } from "@/lib/validation/enquiry";

/**
 * Enquiry / request-a-quote form for clients (homepage, /contact, /request-a-quote).
 * Job applications use careersForm below, on /careers.
 * The enquiry-type `value`s and vertical keys must stay as they are — the server checks them.
 */
export const enquiryForm = {
  title: "Request a quote",
  requiredLabel: "Required",
  steps: ["Enquiry", "Project details", "Contact"],

  typeQuestion: "What is this about?",
  /** One card per enquiry type. `value` must stay as is — it is what the server receives. */
  routes: [
    { value: "Project", title: "Project enquiry", copy: "New projects, work packages and quotations." },
    { value: "Vendor", title: "Vendor registration", copy: "Suppliers and subcontractors seeking empanelment." },
    { value: "Partnership", title: "Business partnership", copy: "Collaboration on larger or specialised scopes." },
    { value: "General", title: "General enquiry", copy: "Anything else — we will route it to the right team." },
  ] as { value: (typeof enquiryTypes)[number]; title: string; copy: string }[],

  fields: {
    vertical: "Business vertical",
    location: { label: "Project location", placeholder: "City, State" },
    projectType: { label: "Project type", placeholder: "e.g. warehouse, rooftop solar" },
    capacity: { label: "Area / capacity", placeholder: "e.g. 20,000 sq ft or 2 MW" },
    timeline: "Expected timeline",
    requirements: "Project requirements",
    document: { label: "Drawings / BOQ / documents (optional)", placeholder: "Attach a file — PDF, DOC, XLS, DWG, JPG or PNG, up to 10 MB" },
    fullName: "Full name",
    company: "Company / organisation",
    email: "Official email",
    phone: "Mobile number",
    selectPlaceholder: "Select…",
    /** "Expected timeline" dropdown. */
    timelineOptions: ["Immediate", "Within 3 months", "3–6 months", "6–12 months", "Not yet decided"],
    /** "Business vertical" dropdown labels (keys are fixed). */
    verticalLabels: {
      telecom: "Telecom Infrastructure",
      solar: "Solar & Renewable Energy",
      civil: "Civil Construction & Infrastructure",
      interiors: "Commercial Interior & Fit-Out",
      other: "Other",
    } as Record<string, string>,
  },

  consent: {
    before: "I agree that Adidev may use these details to respond to my enquiry, as described in the",
    linkLabel: "privacy policy",
    linkHref: "/privacy-policy",
    after: ". Please do not upload confidential drawings unless required.",
  },

  buttons: { back: "Back", continue: "Continue", submit: "Submit enquiry", sending: "Submitting…" },

  success: {
    title: "Enquiry received.",
    copy: "Our team will review your enquiry and contact you regarding the project requirements. A confirmation has been sent to your email.",
  },
  /** Messages shown under fields when something is missing or wrong (also used by the server). */
  validation: {
    fullName: "Please enter your full name.",
    nameTooLong: "Name is too long.",
    email: "Please enter a valid email address.",
    phone: "Please enter a valid contact number.",
    enquiryType: "Please choose an enquiry type.",
    vertical: "Please choose a business vertical.",
    location: "Please enter the project location.",
    requirementsShort: "Please describe your requirements (at least 10 characters).",
    requirementsLong: "Please keep requirements under 4,000 characters.",
    tooLong: "This field is too long.",
    consent: "Please confirm you agree to us processing your enquiry.",
    fileTooBig: "File must be 10 MB or smaller.",
    fileType: "Allowed file types:",
  },
  errors: {
    generic: "Please correct the highlighted fields.",
    network: "Network error — your enquiry has not been sent. Please try again.",
  },
};

/**
 * Job application form on /careers. Submits to the same /api/enquiry endpoint as
 * enquiryType "Careers"; the recipient receives these fields under the names in
 * brackets: role [projectType], experience [capacity], current location [location],
 * about [requirements], resume [document].
 */
export const careersForm = {
  title: "Apply to join us",
  intro: "Send your details and resume. Our HR team will contact you when a suitable role opens.",
  requiredLabel: "Required",
  fields: {
    fullName: "Full name",
    email: "Email",
    phone: "Mobile number",
    location: { label: "Current location", placeholder: "City, State" },
    role: "Role / area of interest",
    experience: "Experience",
    about: { label: "About you", placeholder: "Your current role, key skills and the kind of work you are looking for." },
    resume: { label: "Resume", placeholder: "Attach your resume — PDF, DOC or DOCX, up to 10 MB" },
    selectPlaceholder: "Select…",
  },
  /** "Role / area of interest" dropdown. */
  roleOptions: [
    "Telecom engineering",
    "Electrical engineering",
    "Civil engineering",
    "Solar engineering",
    "Project management",
    "Site supervision",
    "Technician",
    "Quality & safety",
    "Interior design",
    "Procurement",
    "Business development",
    "Administration",
    "Other",
  ],
  experienceOptions: ["Fresher", "Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"],
  consent: {
    before: "I agree that Adidev may use these details to consider my application, as described in the",
    linkLabel: "privacy policy",
    linkHref: "/privacy-policy",
    after: ".",
  },
  button: { submit: "Submit application", sending: "Submitting…" },
  success: {
    title: "Application received.",
    copy: "Thank you for your interest in ADIDEV. Our HR team will review your profile and get in touch if there is a suitable role. A confirmation has been sent to your email.",
  },
  validation: {
    about: "Please tell us a little about yourself (at least 10 characters).",
    aboutLong: "Please keep this under 4,000 characters.",
    resume: "Please attach your resume.",
    resumeType: "Please attach a PDF, DOC or DOCX file.",
    consent: "Please confirm you agree to us processing your application.",
  },
};

/**
 * Emails sent when a form is submitted (src/app/api/enquiry/route.ts).
 * `{name}` is replaced with the sender's full name,
 * `{type}` with the enquiry type, `{ref}` with the reference number.
 */
export const formEmails = {
  brandTagline: "Commitment First",
  team: {
    /** Subject of the email your team receives. */
    subject: "New {type} from {name} · {ref}",
    careersSubject: "New job application from {name} · {ref}",
    badge: "New website enquiry",
    careersBadge: "New job application",
    intro: "Submitted through the website. Reply to this email to answer {name} directly.",
    replyButton: "Reply by email",
    callButton: "Call",
    detailsTitle: "Details",
    messageTitle: "Message",
    attachmentTitle: "Attachment",
  },
  confirmation: {
    subject: "We have received your enquiry · {ref}",
    careersSubject: "We have received your application · {ref}",
    badge: "Enquiry received",
    careersBadge: "Application received",
    heading: "Thank you, {name}.",
    body: "We have received your enquiry and our team is reviewing it. We will get back to you shortly.",
    careersBody: "Thank you for your interest in joining ADIDEV. We have received your application and our HR team will review your profile.",
    refLabel: "Your reference",
    nextTitle: "What happens next",
    next: ["Our team reviews your requirements.", "We contact you to discuss the scope.", "You receive our proposal and quotation."],
    careersNext: ["HR reviews your profile and resume.", "If there is a suitable role, we contact you.", "We arrange an interview with the team."],
    summaryTitle: "What you sent us",
    contactTitle: "Need to reach us sooner?",
    signOff: "Regards,\nTeam ADIDEV",
    footer: "This is an automated confirmation. If you did not submit this form, you can ignore this email.",
  },
};
