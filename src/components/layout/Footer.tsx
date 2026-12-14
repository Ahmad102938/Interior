import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contact, contactLines } from "@/content/company";
import { footerContent as t, footerQuickLinks } from "@/content/navigation";
import { verticals, serviceHref } from "@/content/verticals";
import { isPublishable } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { verticalClasses } from "@/components/ui/VerticalBadge";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/utils";
import { BackToTop } from "./BackToTop";

/**
 * Site footer. Deep navy so it reads as a distinct end to every page (the CTA banner
 * above it is maroon). Phones: brand, then two columns — Services with contact tucked
 * beneath it, beside the longer Company list. Desktop: one 12-column row.
 */
export function Footer() {
  const contactRows = [
    { ...contact.email, icon: Mail },
    { ...contact.phone, icon: Phone },
    { ...contact.office, icon: MapPin },
    { ...contact.regional, icon: MapPin },
  ].filter((c) => isPublishable(c.status));
  const social = contact.social.filter((s) => isPublishable(s.status));

  return (
    <footer data-nav-theme="dark" className="relative bg-navy-deep text-white">
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/50 to-transparent" />

      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 pt-12 pb-10 sm:gap-x-10 md:grid-cols-3 lg:grid-cols-12 lg:gap-x-8 lg:pt-20 lg:pb-14">
        {/* Brand */}
        <div className="col-span-2 md:col-span-3 lg:col-span-3 lg:pr-8">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">{t.blurb}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
            {/* The footer's one highlighted action. */}
            <Link
              href={t.cta.href}
              className="group inline-flex min-h-11 items-center gap-2 bg-gold-pale px-5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-deep shadow-[0_10px_30px_-12px_rgb(216_195_152/0.55)] transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_14px_36px_-12px_rgb(255_255_255/0.45)]"
            >
              {t.cta.label}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            {social.length > 0 && (
              <ul aria-label={t.socialLabel} className="flex items-center gap-2">
                {social.map((s) => {
                  const pending = s.status === "pending";
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        aria-label={s.label}
                        title={pending ? `${s.label} — link pending, hidden in production` : s.label}
                        className={cn(
                          "grid size-11 place-items-center border text-white/70 transition-colors hover:border-gold-pale hover:text-gold-pale",
                          pending ? "border-dashed border-amber-500/60" : "border-white/15",
                        )}
                      >
                        <SocialIcon name={s.label} className="size-[1.0625rem]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Services */}
        <nav aria-label={t.servicesTitle} className="lg:col-span-3">
          <h2 className="eyebrow text-[0.6875rem] text-gold-pale">
            <Link href="/services" className="hover:text-white">
              {t.servicesTitle}
            </Link>
          </h2>
          <ul className="mt-4 space-y-1">
            {verticals.map((v) => (
              <li key={v.key}>
                <FooterLink href={serviceHref(v)}>
                  <span aria-hidden className={`size-1.5 shrink-0 rounded-full ring-1 ring-white/30 ${verticalClasses[v.key].bg}`} />
                  {t.serviceLabels[v.key] ?? v.title}
                </FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label={t.companyTitle} className="row-span-2 md:row-span-1 lg:col-span-3">
          <h2 className="eyebrow text-[0.6875rem] text-gold-pale">{t.companyTitle}</h2>
          <ul className="mt-4 space-y-1 xl:grid xl:grid-cols-2 xl:gap-x-6 xl:gap-y-1 xl:space-y-0">
            {footerQuickLinks.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:col-span-3">
          {/* One heading that is also the way to the contact page — no separate "Contact us" link. */}
          <h2 className="eyebrow text-[0.6875rem] text-gold-pale">
            <Link href={t.contactHref} className="group inline-flex items-center gap-2 transition-colors hover:text-white">
              {t.contactTitle}
              <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </h2>
          <ul className="mt-4 grid gap-y-3 text-[0.8125rem] text-white/75 sm:text-sm">
            {contactRows.map((c) => (
              <li key={c.label} className="flex items-start gap-3">
                <c.icon aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
                <span className="min-w-0">
                  <span className="sr-only">{c.label}: </span>
                  {contactLines(c).map((l) => (
                    <span key={l.value} className="block">
                      {l.href && c.status === "verified" ? (
                        <a href={l.href} className="[overflow-wrap:anywhere] hover:text-white">
                          <EmailBreak value={l.value} />
                        </a>
                      ) : (
                        l.value
                      )}
                    </span>
                  ))}
                  <PendingBadge status={c.status} className="ml-2 align-middle" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 pt-5 pb-[calc(1.25rem+var(--safe-bottom))] text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {t.copyright}
          </p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <p className="flex gap-5">
              {t.legalLinks.map((l) => (
                <Link key={l.href} href={l.href} className="inline-flex min-h-9 items-center hover:text-white">
                  {l.label}
                </Link>
              ))}
            </p>
            <BackToTop label={t.backToTop} />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-9 items-center gap-2.5 text-[0.8125rem] text-white/75 transition-colors hover:text-white sm:text-sm">
      {children}
      <ArrowUpRight aria-hidden className="size-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-60" />
    </Link>
  );
}

/** Lets an email address wrap after the "@" rather than mid-word. */
function EmailBreak({ value }: { value: string }) {
  const at = value.indexOf("@");
  if (at < 0) return <>{value}</>;
  return (
    <>
      {value.slice(0, at + 1)}
      <wbr />
      {value.slice(at + 1)}
    </>
  );
}

/** Cached with the static shell; refreshed on each deploy. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
