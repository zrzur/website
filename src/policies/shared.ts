// legal texts exist in English, Arabic and German for every document; German
// is the binding reference text (owner, 2026-11-15) and the others translate it
import type { Partial as Localized } from "../content";

export type LegalSlug =
  | "contact"
  | "terms"
  | "privacy"
  | "community-guidelines"
  | "enforcement-appeals"
  | "paid-services"
  | "server-owner-rules"
  | "discover-guidelines"
  | "developer-terms"
  | "creator-terms"
  | "imprint";

/** Groups used by the legal hub and the side navigation. */
export type LegalGroup = "everyone" | "servers" | "builders" | "operator";

export type LegalSection = { id: string; title: Localized; body: Localized };

export type LegalDocument = {
  slug: LegalSlug;
  group: LegalGroup;
  title: Localized;
  intro: Localized;
  lastUpdated: Localized;
  /** Version string; the app re-asks acceptance when it changes. */
  version: string;
  sections: LegalSection[];
  sources: string[];
};

/** Date and version of every policy: all were revised on 12 November 2026. */
export const POLICY_DATE = "2026-11-12";

export const lastUpdated: Localized = {
  en: "Last updated: 12 November 2026",
  ar: "آخر تحديث: ١٢ نوفمبر ٢٠٢٦",
  de: "Stand: 12. November 2026",
};

/**
 * Marks a policy that changed after the first version. Every policy now
 * carries {@link POLICY_DATE}; a later change gives its own date here.
 */
export const revised = (document: LegalDocument): LegalDocument => document;

/** A policy changed after {@link POLICY_DATE}: its own version and date */
export type Revision = { version: string; lastUpdated: Localized };
export const revisedOn = (revision: Revision, document: LegalDocument): LegalDocument => ({
  ...document,
  ...revision,
});

/** 13 November 2026: the privacy policy adds Ko-fi for voluntary support */
export const REVISION_2026_11_13: Revision = {
  version: "2026-11-13",
  lastUpdated: {
    en: "Last updated: 13 November 2026",
    ar: "آخر تحديث: ١٣ نوفمبر ٢٠٢٦",
    de: "Stand: 13. November 2026",
  },
};

/**
 * 15 November 2026: the privacy policy adds linked accounts; plugins are not
 * offered and the Plugin Policy was withdrawn (terms, privacy, community
 * guidelines, enforcement and appeals)
 */
export const REVISION_2026_11_15: Revision = {
  version: "2026-11-15",
  lastUpdated: {
    en: "Last updated: 15 November 2026",
    ar: "آخر تحديث: ١٥ نوفمبر ٢٠٢٦",
    de: "Stand: 15. November 2026",
  },
};

/** 21 November 2026: the privacy policy adds the Zrzur Team applications and volunteers */
export const REVISION_2026_11_21: Revision = {
  version: "2026-11-21",
  lastUpdated: {
    en: "Last updated: 21 November 2026",
    ar: "آخر تحديث: ٢١ نوفمبر ٢٠٢٦",
    de: "Stand: 21. November 2026",
  },
};

/**
 * 28 November 2026: mature channels and Servers open to accounts with a
 * stated age of 18 or over (terms, privacy, community guidelines); the
 * privacy policy adds badge applications
 */
export const REVISION_2026_11_28: Revision = {
  version: "2026-11-28",
  lastUpdated: {
    en: "Last updated: 28 November 2026",
    ar: "آخر تحديث: ٢٨ نوفمبر ٢٠٢٦",
    de: "Stand: 28. November 2026",
  },
};

/**
 * 30 November 2026: the texts brought in line with the app after 26.3.3:
 * mature channels are closed to everyone for now; the automatic link check;
 * effects go live without a review; report and suspension records as the
 * code keeps them (terms, privacy, community guidelines, enforcement and
 * appeals, server owner rules, Discover guidelines, developer terms)
 */
export const REVISION_2026_11_30: Revision = {
  version: "2026-11-30",
  lastUpdated: {
    en: "Last updated: 30 November 2026",
    ar: "آخر تحديث: ٣٠ نوفمبر ٢٠٢٦",
    de: "Stand: 30. November 2026",
  },
};

/**
 * 6 December 2026: Zrzur Plus and Feathers replace the names Feather and
 * Wings; the link check is named Zrzur Shield; activity status, accounts
 * staff link to one person, the one-year Plus plan, Zrzur Voice, and the
 * Streamable and Apple Music players (terms, privacy, community guidelines,
 * enforcement and appeals, paid services, server owner rules, Discover
 * guidelines)
 */
export const REVISION_2026_12_06: Revision = {
  version: "2026-12-06",
  lastUpdated: {
    en: "Last updated: 6 December 2026",
    ar: "آخر تحديث: ٦ ديسمبر ٢٠٢٦",
    de: "Stand: 6. Dezember 2026",
  },
};

/**
 * 7 December 2026 (release 26.4.0): the privacy policy adds the chat of voice
 * rooms, polls, Server events, the still preview of screen shares, signing in
 * to Zrzur Voice from a signed-in app, and the use of the admin panel; the
 * paid services terms say that the buyer also acknowledges losing the right
 * of withdrawal once the service has been fully provided. The terms, the
 * community guidelines and the enforcement and appeals policy stay at their
 * version of 6 December: the backend records those versions (TERMS_VERSION,
 * SAFETY_POLICY_VERSION), so changing them would need a backend change.
 */
export const REVISION_2026_12_07: Revision = {
  version: "2026-12-07",
  lastUpdated: {
    en: "Last updated: 7 December 2026",
    ar: "آخر تحديث: ٧ ديسمبر ٢٠٢٦",
    de: "Stand: 7. Dezember 2026",
  },
};

/**
 * Section bodies are plain text. Blocks are separated by a blank line.
 * A block whose lines all start with "- " is rendered as a bullet list.
 */
export const para = (...blocks: string[]) => blocks.join("\n\n");
export const list = (...items: string[]) =>
  items.map((item) => `- ${item}`).join("\n");

export const section = (
  id: string,
  title: Localized,
  body: Localized,
): LegalSection => ({ id, title, body });

export const doc = (
  value: Omit<LegalDocument, "lastUpdated" | "version" | "sources">,
): LegalDocument => ({
  ...value,
  lastUpdated,
  version: POLICY_DATE,
  sources: [],
});
