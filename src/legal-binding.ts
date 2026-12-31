/**
 * Which version of a policy is binding, and which text
 * a page shows. The policies are binding in German, the reference language
 * (BINDING_LANGUAGES). Pages no longer carry a notice about it (owner,
 * 2026-11-30); a page without its own text shows the English one and says so.
 */
import { BINDING_LANGUAGES, type Language } from "./i18n.ts";
import type { LegalDocument } from "./policies/shared.ts";

/** A full text in this language: the title and every section */
export const hasLanguage = (doc: LegalDocument, language: Language) =>
  Boolean(doc.title[language]?.trim()) &&
  doc.sections.every((section) => section.title[language]?.trim() && section.body[language]?.trim());

/** The language a policy page shows its text in: the page's own, or English */
export const shownLanguage = (doc: LegalDocument, language: Language): Language =>
  hasLanguage(doc, language) ? language : "en";

/**
 * The binding version of one policy: German, the reference language (owner,
 * 2026-11-15). A policy without a complete German text binds in English
 * until its German text exists, so a page always names a binding version.
 */
export const bindingLanguages = (doc: LegalDocument): Language[] => {
  const complete = BINDING_LANGUAGES.filter((language) => hasLanguage(doc, language));
  return complete.length ? complete : ["en"];
};
