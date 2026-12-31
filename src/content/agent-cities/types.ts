/**
 * Realtor pages by city: /real-estate/<slug>/ and /vi/real-estate/<slug>/.
 * One file per city in this folder. Write each city fresh: its own headings, order, facts and FAQs.
 * Rules: docs in LOCATION-PAGES.md. The mortgage page for the same city stays at /areas/<slug>/.
 */
export type CityBlock =
  | { kind: 'section'; h2: string; p?: string[]; list?: string[]; steps?: string[]; link?: { href: string; label: string } }
  | { kind: 'rows'; h2: string; p?: string[]; rows: { name: string; where: string; detail: string }[]; after?: string }
  | { kind: 'cta'; text: string };

export interface AgentCityCopy {
  title: string;
  description: string;
  h1: string;
  /** First words must match the H1. */
  lead: string;
  points: string[];
  blocks: CityBlock[];
  faqH2: string;
  faq: [string, string][];
  ctaEnd: string;
}

export interface AgentCity {
  slug: string;
  name: string;
  checked: string;
  sources: { name: string; url: string }[];
  en: AgentCityCopy;
  vi: AgentCityCopy;
}
