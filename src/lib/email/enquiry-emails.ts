import { careersForm, enquiryForm, formEmails as copy } from "@/content/pages/forms";
import { company, contact, contactLines } from "@/content/company";
import type { EnquiryFields } from "@/lib/validation/enquiry";
import type { Email } from "./resend";

/**
 * Builds the two emails sent for each form submission:
 *  - team:         a branded summary with Reply / Call buttons, every field, the upload
 *                  attached, Reply-To set to the sender
 *  - confirmation: a branded receipt for the sender with a reference number, next steps,
 *                  a summary of what they sent and how to reach us
 *
 * Email-client safe: table layout, inline styles, no images or web fonts (the wordmark is
 * styled text), so it renders the same in Gmail, Outlook and Apple Mail.
 */

const C = {
  navy: "#172c48",
  navyDeep: "#0e1c30",
  orange: "#f28c28",
  gold: "#af8958",
  goldInk: "#86663c",
  ivory: "#f7efe2",
  ivorySoft: "#fbf7f0",
  maroon: "#581e2a",
  emerald: "#1d593f",
  text: "#292b2d",
  muted: "#626d78",
  line: "#e8e1d5",
};
const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "Arial,Helvetica,sans-serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fill = (s: string, f: EnquiryFields, ref: string) =>
  s.replace("{name}", f.fullName).replace("{type}", typeTitle(f).toLowerCase()).replace("{ref}", ref);

/** Short, readable reference like ADV-241214-7K3Q (date + random), shown to both sides. */
export function makeReference(date = new Date()) {
  const ymd = date.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
  return `ADV-${ymd}-${rand}`;
}

function typeTitle(f: EnquiryFields) {
  if (f.enquiryType === "Careers") return "Job application";
  return enquiryForm.routes.find((r) => r.value === f.enquiryType)?.title ?? f.enquiryType;
}

/** Short fields as label/value rows (the long message is shown separately). */
function rows(f: EnquiryFields): [string, string][] {
  const ef = enquiryForm.fields;
  const cf = careersForm.fields;
  const list: [string, string][] =
    f.enquiryType === "Careers"
      ? [
          [cf.fullName, f.fullName],
          [cf.email, f.email],
          [cf.phone, f.phone],
          [cf.location.label, f.location],
          [cf.role, f.projectType],
          [cf.experience, f.capacity],
        ]
      : [
          ["Enquiry type", typeTitle(f)],
          [ef.fullName, f.fullName],
          [ef.company, f.company],
          [ef.email, f.email],
          [ef.phone, f.phone],
          [ef.vertical, ef.verticalLabels[f.vertical] ?? f.vertical],
          [ef.location.label, f.location],
          [ef.projectType.label, f.projectType],
          [ef.capacity.label, f.capacity],
          [ef.timeline, f.timeline],
        ];
  return list.filter(([, v]) => v);
}
const messageLabel = (f: EnquiryFields) => (f.enquiryType === "Careers" ? careersForm.fields.about.label : enquiryForm.fields.requirements);

/* ───────────── building blocks ───────────── */

const eyebrow = (text: string, color = C.goldInk) =>
  `<p style="margin:0 0 10px;font-family:${SANS};font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:${color}">${esc(text)}</p>`;

const badge = (text: string, bg: string) =>
  `<span style="display:inline-block;padding:6px 12px;background:${bg};color:#ffffff;font-family:${SANS};font-size:11px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">${esc(text)}</span>`;

const button = (label: string, href: string, solid: boolean) =>
  `<a href="${esc(href)}" style="display:inline-block;padding:13px 22px;margin:0 8px 8px 0;font-family:${SANS};font-size:13px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;text-decoration:none;${
    solid ? `background:${C.maroon};color:#ffffff;border:1px solid ${C.maroon}` : `background:#ffffff;color:${C.navy};border:1px solid ${C.navy}`
  }">${esc(label)}</a>`;

function detailsTable(r: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.ivorySoft};border:1px solid ${C.line}">${r
    .map(
      ([k, v], i) =>
        `<tr><td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${SANS};font-size:12px;color:${C.muted};vertical-align:top;width:38%">${esc(k)}</td><td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${SANS};font-size:14px;font-weight:bold;color:${C.navy};vertical-align:top">${esc(v)}</td></tr>`,
    )
    .join("")}</table>`;
}

const messageBlock = (title: string, text: string) =>
  `${eyebrow(title)}<div style="padding:16px 18px;background:#ffffff;border-left:3px solid ${C.gold};font-family:${SANS};font-size:14px;line-height:1.65;color:${C.text};white-space:pre-wrap">${esc(text)}</div>`;

const spacer = (h: number) => `<div style="height:${h}px;line-height:${h}px;font-size:0">&nbsp;</div>`;

/** Page shell: ivory backdrop, white card, navy header with the text wordmark, navy footer. */
function shell(preheader: string, body: string) {
  const address = contact.office.value.replace(/ /g, " ");
  const site = company.website;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>ADIDEV</title></head>
<body style="margin:0;padding:0;background:${C.ivory}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.ivory}">
<tr><td align="center" style="padding:28px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-collapse:collapse">
    <tr><td style="background:${C.navy};padding:26px 32px 22px">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr><td>
        <p style="margin:0;font-family:${SERIF};font-size:34px;line-height:1;color:#ffffff;letter-spacing:0.5px">Adidev</p>
        <p style="margin:8px 0 0;display:inline-block;padding:3px 10px;background:${C.orange};font-family:${SANS};font-size:10px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;color:#ffffff">${esc(copy.brandTagline)}</p>
      </td></tr></table>
    </td></tr>
    <tr><td style="height:4px;background:${C.gold};font-size:0;line-height:0">&nbsp;</td></tr>
    <tr><td style="padding:36px 32px 32px">${body}</td></tr>
    <tr><td style="background:${C.navyDeep};padding:24px 32px">
      <p style="margin:0 0 6px;font-family:${SERIF};font-size:18px;color:#ffffff">${esc(company.legalName.value)}</p>
      <p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:#b8c1cc">${esc(address)}</p>
      <p style="margin:6px 0 0;font-family:${SANS};font-size:12px;color:${C.gold}">${esc(site)}</p>
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`;
}

/* ───────────── team email ───────────── */

export function teamEmail(f: EnquiryFields, from: string, to: string[], ref: string, fileName?: string): Omit<Email, "attachments"> {
  const careers = f.enquiryType === "Careers";
  const t = copy.team;
  const r = rows(f);
  const subject = fill(careers ? t.careersSubject : t.subject, f, ref);
  const tel = f.phone.replace(/[^\d+]/g, "");

  const body = `
    ${badge(careers ? t.careersBadge : t.badge, careers ? C.emerald : C.maroon)}
    ${spacer(18)}
    <h1 style="margin:0;font-family:${SERIF};font-size:30px;line-height:1.2;font-weight:normal;color:${C.navy}">${esc(f.fullName)}</h1>
    <p style="margin:6px 0 0;font-family:${SANS};font-size:14px;color:${C.muted}">${esc([typeTitle(f), f.company].filter(Boolean).join(" · "))} &nbsp;·&nbsp; <span style="color:${C.goldInk};font-weight:bold">${esc(ref)}</span></p>
    ${spacer(22)}
    ${button(fill(t.replyButton, f, ref), `mailto:${f.email}?subject=${encodeURIComponent(`Re: ${subject}`)}`, true)}${button(`${t.callButton} ${f.phone}`, `tel:${tel}`, false)}
    ${spacer(20)}
    <p style="margin:0;font-family:${SANS};font-size:13px;color:${C.muted}">${esc(fill(t.intro, f, ref))}</p>
    ${spacer(28)}
    ${eyebrow(t.detailsTitle)}
    ${detailsTable(r)}
    ${spacer(26)}
    ${messageBlock(messageLabel(f), f.requirements)}
    ${fileName ? `${spacer(26)}${eyebrow(t.attachmentTitle)}<p style="margin:0;font-family:${SANS};font-size:14px;color:${C.navy}">📎&nbsp;&nbsp;${esc(fileName)}</p>` : ""}`;

  return {
    from,
    to,
    replyTo: f.email,
    subject,
    html: shell(`${typeTitle(f)} from ${f.fullName}`, body),
    text: [
      `${careers ? t.careersBadge : t.badge} · ${ref}`,
      "",
      fill(t.intro, f, ref),
      "",
      ...r.map(([k, v]) => `${k}: ${v}`),
      "",
      `${messageLabel(f)}:`,
      f.requirements,
      ...(fileName ? ["", `${t.attachmentTitle}: ${fileName}`] : []),
    ].join("\n"),
  };
}

/* ───────────── confirmation email ───────────── */

export function confirmationEmail(f: EnquiryFields, from: string, ref: string, replyTo?: string): Email {
  const careers = f.enquiryType === "Careers";
  const c = copy.confirmation;
  const r = rows(f);
  const next = careers ? c.careersNext : c.next;
  const phone = contact.phone.value;
  const tel = contact.phone.href ?? `tel:${phone.replace(/[^\d+]/g, "")}`;
  const emails = contactLines(contact.email).map((l) => l.value);

  const steps = next
    .map(
      (s, i) =>
        `<tr><td style="padding:0 14px 12px 0;vertical-align:top;width:28px"><div style="width:26px;height:26px;line-height:26px;text-align:center;background:${C.navy};color:#ffffff;font-family:${SANS};font-size:12px;font-weight:bold">${i + 1}</div></td><td style="padding:3px 0 12px;font-family:${SANS};font-size:14px;line-height:1.5;color:${C.text};vertical-align:top">${esc(s)}</td></tr>`,
    )
    .join("");

  const body = `
    ${badge(careers ? c.careersBadge : c.badge, C.emerald)}
    ${spacer(18)}
    <h1 style="margin:0;font-family:${SERIF};font-size:32px;line-height:1.2;font-weight:normal;color:${C.navy}">${esc(fill(c.heading, f, ref))}</h1>
    ${spacer(12)}
    <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.65;color:${C.text}">${esc(careers ? c.careersBody : c.body)}</p>
    ${spacer(24)}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.ivory};border-left:4px solid ${C.gold}"><tr><td style="padding:16px 20px">
      <p style="margin:0;font-family:${SANS};font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:${C.goldInk}">${esc(c.refLabel)}</p>
      <p style="margin:6px 0 0;font-family:${SERIF};font-size:24px;letter-spacing:1px;color:${C.navy}">${esc(ref)}</p>
    </td></tr></table>
    ${spacer(30)}
    ${eyebrow(c.nextTitle)}
    <table role="presentation" cellpadding="0" cellspacing="0">${steps}</table>
    ${spacer(22)}
    ${eyebrow(c.summaryTitle)}
    ${detailsTable(r)}
    ${spacer(18)}
    ${messageBlock(messageLabel(f), f.requirements)}
    ${spacer(30)}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.navy}"><tr><td style="padding:22px 24px">
      <p style="margin:0 0 12px;font-family:${SERIF};font-size:20px;color:#ffffff">${esc(c.contactTitle)}</p>
      <p style="margin:0;font-family:${SANS};font-size:14px;line-height:1.8"><a href="${esc(tel)}" style="color:#ffffff;text-decoration:none;font-weight:bold">${esc(phone)}</a><br>${emails
        .map((e) => `<a href="mailto:${esc(e)}" style="color:${C.ivory};text-decoration:underline">${esc(e)}</a>`)
        .join("<br>")}</p>
    </td></tr></table>
    ${spacer(26)}
    <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.text};white-space:pre-line">${esc(c.signOff)}</p>
    ${spacer(20)}
    <p style="margin:0;font-family:${SANS};font-size:12px;color:#9aa3ad">${esc(c.footer)}</p>`;

  return {
    from,
    to: [f.email],
    replyTo,
    subject: fill(careers ? c.careersSubject : c.subject, f, ref),
    html: shell(`${careers ? c.careersBadge : c.badge} · ${ref}`, body),
    text: [
      fill(c.heading, f, ref),
      "",
      careers ? c.careersBody : c.body,
      "",
      `${c.refLabel}: ${ref}`,
      "",
      `${c.nextTitle}:`,
      ...next.map((s, i) => `${i + 1}. ${s}`),
      "",
      `${c.summaryTitle}:`,
      ...r.map(([k, v]) => `${k}: ${v}`),
      `${messageLabel(f)}: ${f.requirements}`,
      "",
      `${c.contactTitle} ${phone} · ${emails.join(" · ")}`,
      "",
      c.signOff,
      "",
      c.footer,
    ].join("\n"),
  };
}
