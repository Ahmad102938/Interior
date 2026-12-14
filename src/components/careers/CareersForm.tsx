"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Paperclip } from "lucide-react";
import { readFields, validateFields, validateFile, type EnquiryErrors } from "@/lib/validation/enquiry";
import { careersForm as t, enquiryForm } from "@/content/pages/forms";
import { Field, input } from "@/components/sections/EnquiryForm";
import { cn } from "@/lib/utils";

/**
 * Job application form for /careers — one short page, resume required.
 * Posts to /api/enquiry as enquiryType "Careers", so it shares the server's
 * validation, spam checks and delivery. Field names are the API's own (see forms.ts).
 */
const RESUME_TYPES = ["pdf", "doc", "docx"];
const RESUME_ACCEPT = RESUME_TYPES.map((e) => `.${e}`).join(",");
/** Order fields are checked in, for moving focus to the first problem. */
const ORDER: (keyof EnquiryErrors)[] = ["fullName", "email", "phone", "location", "projectType", "capacity", "requirements", "document", "consent"];

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export function CareersForm() {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [fileName, setFileName] = useState("");
  const form = useRef<HTMLFormElement>(null);
  // Time trap for bots: measured from mount, sent with the submission.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function validate(fd: FormData) {
    const f = readFields(fd);
    const errs = validateFields(f);
    if (errs.requirements) errs.requirements = f.requirements.length > 4000 ? t.validation.aboutLong : t.validation.about;
    if (errs.consent) errs.consent = t.validation.consent;
    const doc = fd.get("document");
    const file = doc instanceof File && doc.size > 0 ? doc : null;
    const ext = file?.name.split(".").pop()?.toLowerCase() ?? "";
    if (!file) errs.document = t.validation.resume;
    else if (!RESUME_TYPES.includes(ext)) errs.document = t.validation.resumeType;
    else {
      const fileErr = validateFile(file);
      if (fileErr) errs.document = fileErr;
    }
    return errs;
  }

  function focusFirst(errs: EnquiryErrors) {
    const name = ORDER.find((k) => errs[k]);
    if (name) form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(form.current!);
    fd.set("startedAt", String(startedAt.current));
    const errs = validate(fd);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirst(errs);
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: fd });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: EnquiryErrors };
      if (res.ok && body.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      if (body.errors) {
        setErrors(body.errors);
        focusFirst(body.errors);
      }
      setStatus({ kind: "error", message: body.error ?? enquiryForm.errors.generic });
    } catch {
      setStatus({ kind: "error", message: enquiryForm.errors.network });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="border border-line bg-white p-8 text-center lg:p-12">
        <CheckCircle2 aria-hidden className="mx-auto size-10 text-emerald" strokeWidth={1.5} />
        <p className="display mt-5 text-3xl text-navy">{t.success.title}</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate">{t.success.copy}</p>
      </div>
    );
  }

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="relative scroll-mt-28 self-start border border-line bg-white p-5 sm:p-8 xl:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="display text-3xl text-navy">{t.title}</h2>
        <p className="text-xs text-slate">
          <span aria-hidden className="text-maroon">*</span> {t.requiredLabel}
        </p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate">{t.intro}</p>

      <input type="hidden" name="enquiryType" value="Careers" />

      <div className="mt-6 grid grid-cols-1 gap-5 border-t border-line pt-6 sm:grid-cols-2">
        <Field label={t.fields.fullName} name="fullName" error={errors.fullName} required>
          <input name="fullName" autoComplete="name" className={input(errors.fullName)} />
        </Field>
        <Field label={t.fields.email} name="email" error={errors.email} required>
          <input name="email" type="email" autoComplete="email" inputMode="email" className={input(errors.email)} />
        </Field>
        <Field label={t.fields.phone} name="phone" error={errors.phone} required>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={input(errors.phone)} />
        </Field>
        <Field label={t.fields.location.label} name="location" error={errors.location}>
          <input name="location" autoComplete="address-level2" placeholder={t.fields.location.placeholder} className={input(errors.location)} />
        </Field>
        <Field label={t.fields.role} name="projectType" error={errors.projectType}>
          <select name="projectType" defaultValue="" className={input(errors.projectType)}>
            <option value="">{t.fields.selectPlaceholder}</option>
            {t.roleOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label={t.fields.experience} name="capacity" error={errors.capacity}>
          <select name="capacity" defaultValue="" className={input(errors.capacity)}>
            <option value="">{t.fields.selectPlaceholder}</option>
            {t.experienceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label={t.fields.about.label} name="requirements" error={errors.requirements} required className="sm:col-span-2">
          <textarea name="requirements" rows={4} placeholder={t.fields.about.placeholder} className={cn(input(errors.requirements), "min-h-28 py-3")} />
        </Field>
        <Field label={t.fields.resume.label} name="document" error={errors.document} required className="sm:col-span-2">
          <label
            className={cn(
              "flex min-h-12 cursor-pointer items-center gap-3 border border-dashed px-4 text-sm transition-colors hover:border-navy has-focus-visible:border-navy",
              errors.document ? "border-maroon" : "border-navy/25",
            )}
          >
            <Paperclip aria-hidden className="size-4 shrink-0 text-slate" />
            <span className={cn("truncate", fileName ? "text-navy" : "text-slate")}>{fileName || t.fields.resume.placeholder}</span>
            <input
              id="field-document"
              name="document"
              type="file"
              accept={RESUME_ACCEPT}
              aria-required
              aria-invalid={!!errors.document}
              aria-describedby={errors.document ? "error-document" : undefined}
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
              className="sr-only"
            />
          </label>
        </Field>
      </div>

      <div className="mt-6">
        <label className="flex gap-3 text-sm leading-relaxed text-slate">
          <input
            name="consent"
            type="checkbox"
            value="yes"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "error-consent" : undefined}
            className="mt-1 size-4 shrink-0 accent-maroon"
          />
          <span>
            {t.consent.before}{" "}
            <Link href={t.consent.linkHref} className="text-maroon underline underline-offset-2">
              {t.consent.linkLabel}
            </Link>
            {t.consent.after}
          </span>
        </label>
        {errors.consent && (
          <p id="error-consent" className="mt-2 text-xs font-medium text-maroon">
            {errors.consent}
          </p>
        )}
      </div>

      {/* Spam protection: honeypot + time trap */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-6 flex gap-3 border border-maroon/30 bg-maroon/5 p-4 text-sm text-maroon">
          <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-7 flex min-h-13 w-full items-center justify-center bg-maroon px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-maroon-light disabled:opacity-60"
      >
        {status.kind === "sending" ? t.button.sending : t.button.submit}
      </button>
    </form>
  );
}
