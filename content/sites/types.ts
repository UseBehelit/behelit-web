import type { Locale } from "@/lib/sites";

export interface Feature {
  title: string;
  body: string;
  /** Screenshot under public/<id>/assets/shots/, without extension. */
  shot?: string;
  shotAlt?: string;
}

export interface SiteCopy {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lede: string };
  features: { eyebrow: string; title: string; items: Feature[] };
  facts: string[];
  closing: string;
}

export type LocalizedSiteCopy = Partial<Record<Locale, SiteCopy>> & { en: SiteCopy };

export interface LegalLink {
  path: string;
  label: Record<Locale, string>;
}
