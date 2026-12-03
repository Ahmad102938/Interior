import type { Cta } from "../types";

/** 404 page. */
export const notFoundPage = {
  eyebrow: "404",
  title: "This page isn't available.",
  copy: "It may have moved, or it is not published yet. Try the homepage or get in touch.",
  primary: { label: "Back to home", href: "/" } satisfies Cta,
  secondary: { label: "Contact us", href: "/contact" } satisfies Cta,
};
