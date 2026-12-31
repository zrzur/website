import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import {
  legalDocuments,
  legalFooterLinks,
  legalGroups,
  policyVersions,
} from "../src/legal.ts";
import { CREATOR_TERMS_VERSION } from "../src/policies/creator-terms.ts";
import { bindingLanguages, hasLanguage, shownLanguage } from "../src/legal-binding.ts";
import { LOCALES } from "../src/i18n.ts";
import en from "../src/locales/en.ts";

const EXPECTED_SLUGS = [
  "terms",
  "privacy",
  "community-guidelines",
  "enforcement-appeals",
  "paid-services",
  "server-owner-rules",
  "discover-guidelines",
  "developer-terms",
  "creator-terms",
  "imprint",
  "contact",
];

test("every expected policy exists exactly once", () => {
  const slugs = legalDocuments.map((doc) => doc.slug);
  assert.deepEqual([...slugs].sort(), [...EXPECTED_SLUGS].sort());
  assert.equal(new Set(slugs).size, slugs.length);
});

test("every policy has Arabic and English title, intro and sections", () => {
  for (const doc of legalDocuments) {
    for (const lang of ["ar", "en"]) {
      assert(doc.title[lang]?.trim(), `${doc.slug} title.${lang}`);
      assert(doc.intro[lang]?.trim(), `${doc.slug} intro.${lang}`);
      assert(doc.lastUpdated[lang]?.trim(), `${doc.slug} lastUpdated.${lang}`);
    }
    assert(doc.sections.length > 0, `${doc.slug} has sections`);
    const ids = doc.sections.map((section) => section.id);
    assert.equal(new Set(ids).size, ids.length, `${doc.slug} unique ids`);
    for (const section of doc.sections)
      for (const lang of ["ar", "en"]) {
        assert(section.title[lang]?.trim(), `${doc.slug}#${section.id}`);
        assert(section.body[lang]?.trim(), `${doc.slug}#${section.id}`);
      }
  }
});

// privacy was revised again on 21 November (Zrzur Team applications and volunteers)
// 28 November: mature content by stated age (terms, privacy, community
// guidelines) and badge applications (privacy)
// 30 November 2026: brought in line with the app after 26.3.3; the Creator Terms show the
// new date but keep the version people accepted (CREATOR_TERMS_VERSION)
// 6 December 2026: Zrzur Plus and Feathers, Zrzur Shield, activity status,
// accounts of one person, the one-year plan, Zrzur Voice, two players
// 7 December 2026 (26.4.0): the privacy policy (voice room chat, polls, events, screen-share
// still, Zrzur Voice sign-in, staff admin panel) and the paid services (acknowledged loss of the
// withdrawal right). Terms, guidelines and enforcement stay at 6 December: the backend records them.
const REVISED_07 = ["privacy", "paid-services"];
const REVISED_06 = ["privacy", "terms", "community-guidelines", "enforcement-appeals", "paid-services", "server-owner-rules", "discover-guidelines"];
const REVISED_30 = ["privacy", "terms", "community-guidelines", "enforcement-appeals", "server-owner-rules", "discover-guidelines", "developer-terms"];
const DATED_30 = [...REVISED_30, "creator-terms"];
const REVISED_28 = ["privacy", "terms", "community-guidelines"];
const REVISED_21 = ["privacy"];
const REVISED_15 = ["privacy", "terms", "paid-services", "enforcement-appeals", "creator-terms", "community-guidelines"];

test("no policy shows a draft banner, a lawyer note or a placeholder (owner, 2026-11-12)", () => {
  for (const doc of legalDocuments) {
    assert.equal("banner" in doc, false, doc.slug);
    // revised on 15 November: privacy (linked accounts, legal audit), terms,
    // paid services, enforcement and appeals, creator terms (legal audit),
    // community guidelines (plugins withdrawn); the rest on 12 November
    const revised13 = REVISED_15.includes(doc.slug);
    if (REVISED_07.includes(doc.slug)) {
      assert.equal(doc.lastUpdated.en, "Last updated: 7 December 2026", doc.slug);
      assert.equal(doc.lastUpdated.ar, "آخر تحديث: 7 ديسمبر 2026", doc.slug);
      assert.equal(doc.lastUpdated.de, "Stand: 7. Dezember 2026", doc.slug);
    } else if (REVISED_06.includes(doc.slug)) {
      assert.equal(doc.lastUpdated.en, "Last updated: 6 December 2026", doc.slug);
      assert.equal(doc.lastUpdated.ar, "آخر تحديث: 6 ديسمبر 2026", doc.slug);
      assert.equal(doc.lastUpdated.de, "Stand: 6. Dezember 2026", doc.slug);
    } else if (DATED_30.includes(doc.slug)) {
      assert.equal(doc.lastUpdated.en, "Last updated: 30 November 2026", doc.slug);
      assert.equal(doc.lastUpdated.ar, "آخر تحديث: 30 نوفمبر 2026", doc.slug);
      assert.equal(doc.lastUpdated.de, "Stand: 30. November 2026", doc.slug);
    } else if (REVISED_28.includes(doc.slug)) {
      assert.equal(doc.lastUpdated.en, "Last updated: 28 November 2026", doc.slug);
      assert.equal(doc.lastUpdated.ar, "آخر تحديث: 28 نوفمبر 2026", doc.slug);
      assert.equal(doc.lastUpdated.de, "Stand: 28. November 2026", doc.slug);
    } else if (REVISED_21.includes(doc.slug)) {
      assert.equal(doc.lastUpdated.en, "Last updated: 21 November 2026", doc.slug);
      assert.equal(doc.lastUpdated.ar, "آخر تحديث: 21 نوفمبر 2026", doc.slug);
      assert.equal(doc.lastUpdated.de, "Stand: 21. November 2026", doc.slug);
    } else {
      assert.equal(doc.lastUpdated.en, revised13 ? "Last updated: 15 November 2026" : "Last updated: 12 November 2026", doc.slug);
      assert.equal(doc.lastUpdated.ar, revised13 ? "آخر تحديث: 15 نوفمبر 2026" : "آخر تحديث: 12 نوفمبر 2026", doc.slug);
      assert.equal(doc.lastUpdated.de, revised13 ? "Stand: 15. November 2026" : "Stand: 12. November 2026", doc.slug);
    }
    assert.deepEqual(doc.sources, []);
    const text = JSON.stringify(doc);
    for (const word of ["lawyer", "محامٍ", "محام", "anwaltlich", "Entwurf", "مسودة", "Owner to confirm", "<date>"])
      assert(!text.includes(word), `${doc.slug}: ${word}`);
  }
});

test("Arabic text is written in Arabic, not copied English", () => {
  for (const doc of legalDocuments)
    for (const section of doc.sections) {
      if (doc.slug === "imprint") continue;
      assert(/[\u0600-\u06FF]/.test(section.body.ar), `${doc.slug}#${section.id}`);
      assert.notEqual(section.body.ar, section.body.en);
    }
});

test("no links to Stoat, Revolt or Discord legal pages or hosts", () => {
  const text = JSON.stringify(legalDocuments).toLowerCase();
  for (const host of [
    "stoat.chat",
    "revolt.chat",
    "discord.com",
    "discord.gg",
    "stoatusercontent.com",
    "revoltusercontent.com",
  ])
    assert(!text.includes(host), host);
  for (const url of text.match(/https?:\/\/[^\s"\\)]+/g) ?? [])
    // our own hosts, and the European Commission's list of dispute settlement bodies (DSA Art. 21)
    assert(/^https:\/\/(github\.com\/zrzur|([a-z0-9-]+\.)?zrzur\.(com|cc)|digital-strategy\.ec\.europa\.eu\/)/.test(url), url);
});

test("product names are used exactly", () => {
  const text = JSON.stringify(legalDocuments);
  for (const wrong of ["Zarzur", "Zarzoor", "ZARZOUR", "Zarzour", "Zarzour Plus", "Starling", "Toast"])
    assert(!text.includes(wrong), wrong);
  // 6 December 2026: the subscription is Zrzur Plus and server boosts are
  // Feathers, as in the app (en "Zrzur Plus" / "Feathers", de "Zrzur Plus" /
  // "Federn", ar "زرزور بلس" / "ريش")
  for (const name of ["Zrzur Plus", "Feathers", "Federn", "Promoted", "Spotlight", "Headline", "Top row"])
    assert(text.includes(name), name);
  for (const name of ["زرزور بلس", "«الريش»", "سيرفر", "زرزور"])
    assert(text.includes(name), name);
  // the old names stay only in change logs, and in the Creator Terms, whose
  // version is pinned with the backend and the web app
  for (const doc of legalDocuments.filter((d) => d.slug !== "creator-terms"))
    for (const lang of ["en", "ar", "de"]) {
      const current = [doc.intro[lang], ...doc.sections.filter((s) => s.id !== "changes").flatMap((s) => [s.title[lang], s.body[lang]])].join("\n");
      for (const old of ["Wings", "Flügel", "أجنحة", "«ريشة»", "Feather member", "Feather-", "Feather and", "Feather und"])
        assert(!current.includes(old), `${doc.slug} ${lang}: ${old}`);
    }
});

test("policyVersions covers every slug with the policy date", () => {
  assert.deepEqual(Object.keys(policyVersions).sort(), [...EXPECTED_SLUGS].sort());
  assert.equal(CREATOR_TERMS_VERSION, "2026-11-15");
  for (const slug of EXPECTED_SLUGS)
    assert.equal(policyVersions[slug], REVISED_07.includes(slug) ? "2026-12-07" : REVISED_06.includes(slug) ? "2026-12-06" : REVISED_30.includes(slug) ? "2026-11-30" : REVISED_28.includes(slug) ? "2026-11-28" : REVISED_21.includes(slug) ? "2026-11-21" : REVISED_15.includes(slug) ? "2026-11-15" : "2026-11-12", slug);
  // the date shown matches the version
  const privacy = legalDocuments.find((doc) => doc.slug === "privacy");
  assert.match(privacy.lastUpdated.en, /7 December 2026/);
  assert.match(JSON.stringify(privacy), /team-volunteers/);
  assert.match(JSON.stringify(privacy), /linked-accounts/);
  assert.match(JSON.stringify(privacy), /ko-fi\.com\/zrzur/);
});

test("the site footer says nothing about drafts or legal review", async () => {
  const app = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert(!app.includes("draftNote"));
  for (const code of ["ar", "en", "de"]) {
    const locale = await readFile(new URL(`../src/locales/${code}.ts`, import.meta.url), "utf8");
    assert(!locale.includes("draftNote"), code);
  }
});

const policy = (slug) => legalDocuments.find((doc) => doc.slug === slug);
const body = (slug, id, lang) => policy(slug).sections.find((s) => s.id === id).body[lang];
const all = (slug, lang) => policy(slug).sections.map((s) => s.body[lang]).join("\n");

test("the Creator Terms say what the code does", () => {
  // the backend and the web app pin the same version (CREATOR_TERMS_VERSION)
  assert.equal(CREATOR_TERMS_VERSION, "2026-11-15");
  for (const lang of ["en", "ar"]) {
    assert(!all("creator-terms", lang).includes(lang === "en" ? "aged 13" : "13"), lang);
    assert(!all("creator-terms", lang).includes("[7]"), lang);
    for (const id of ["animated", "repeat", "public"])
      assert(body("creator-terms", id, lang)?.trim(), `${id} ${lang}`);
    assert(body("creator-terms", "animated", lang).includes("WebM"), lang);
  }
  assert(!all("creator-terms", "en").includes("Every item is reviewed before it is published"));
  assert(body("creator-terms", "content", "en").includes("aged 16 and 17"));
  assert(body("creator-terms", "content", "ar").includes("16"));
  assert(body("creator-terms", "review", "en").includes("automatic checks"));
  // 26.3.3: effects go live without a review; their length depends on the creator's rank
  // (backend DesignTier::limits: Creator 8 s, Super Creator 15 s), never one fixed "4 seconds"
  assert(!all("creator-terms", "en").includes("a reviewer must approve"));
  assert(body("creator-terms", "review", "en").includes("go live as soon as you publish them"));
  for (const lang of ["en", "ar", "de"]) assert(!/\b4 (seconds|Sekunden)|4 ثوان/.test(all("creator-terms", lang)), lang);
  assert.match(body("creator-terms", "animated", "en"), /8 seconds as a Creator and up to 15 seconds as a Super Creator/);
  assert(body("creator-terms", "public", "en").includes("Show my name on the public Designs site"));
});

test("the Creator Terms are complete in German and match the English", () => {
  const terms = legalDocuments.find((item) => item.slug === "creator-terms");
  assert(terms.intro.de?.trim());
  for (const { id, title, body } of terms.sections) {
    assert(title.de?.trim(), `title of ${id}`);
    assert(body.de?.trim(), `body of ${id}`);
    assert.notEqual(body.de, body.en, id);
    assert.equal(body.de.split(/\n/).length, body.en.split(/\n/).length, `lines of ${id}`);
    assert.equal((body.de.match(/^- /gm) ?? []).length, (body.en.match(/^- /gm) ?? []).length, `list of ${id}`);
  }
  assert(body("creator-terms", "animated", "de").includes("WebM"));
  assert(body("creator-terms", "content", "de").includes("16 und 17"));
  assert(body("creator-terms", "review", "de").includes("automatischen Prüfungen"));
  assert(body("creator-terms", "public", "de").includes("Meinen Namen auf der öffentlichen Designs-Seite zeigen"));
});

test("the Creator Terms state the age of a creator and what erasure does", () => {
  const scope = { en: "18", ar: "18", de: "18" };
  const erased = { en: "account is erased", ar: "محو حسابك", de: "Konto gelöscht wird" };
  for (const lang of ["en", "ar", "de"]) {
    assert(body("creator-terms", "scope", lang).includes(scope[lang]), lang);
    assert(body("creator-terms", "licence", lang).includes(erased[lang]), lang);
  }
  assert(!body("creator-terms", "removal", "en").includes("removed effect are told"));
});

test("the Privacy Policy says what erasure does to designs", () => {
  const words = {
    en: ["your items and these records are deleted", "Your designs, published or not, and their files go too"],
    ar: ["تُحذف عناصرك وهذه السجلات", "تصاميمك، المنشورة وغير المنشورة، وملفاتها"],
    de: ["deine Elemente und diese Aufzeichnungen", "deine Designs, ob veröffentlicht oder nicht"],
  };
  for (const [lang, list] of Object.entries(words)) {
    for (const word of list) assert(all("privacy", lang).includes(word), `${lang} ${word}`);
    assert(!all("privacy", lang).includes("Q17.5"), lang);
  }
});

test("the Privacy Policy names effects, creators, links and what bots get, in all three languages", () => {
  const words = {
    en: ["profile effects", "links to other sites", "in what order", "rights confirmation", "Bots do not get more", "We do not record who opened your profile."],
    ar: ["مؤثرات الملف الشخصي", "الروابط إلى مواقع أخرى", "وترتيبها", "تأكيد حقوقك", "ولا تحصل البوتات على أكثر من ذلك", "ولا نسجّل من فتح ملفك الشخصي."],
    de: ["Profileffekte", "Links zu anderen Websites", "in welcher Reihenfolge", "Rechtebestätigung", "Bots bekommen nicht mehr", "Wir speichern nicht, wer dein Profil geöffnet hat."],
  };
  for (const [lang, list] of Object.entries(words))
    for (const word of list) assert(all("privacy", lang).includes(word), `${lang} ${word}`);
  for (const lang of ["en", "ar", "de"]) assert(!all("privacy", lang).includes("P-23"), lang);
});

test("Enforcement and Appeals names profile effects where items are removed and reported", () => {
  const word = { en: "profile effect", ar: "مؤثر ملف شخصي", de: "Profileffekt" };
  const place = { en: "profile effect", ar: "مؤثر الملف الشخصي", de: "Profileffekt" };
  for (const lang of ["en", "ar", "de"]) {
    assert(body("enforcement-appeals", "actions", lang).includes(word[lang]), lang);
    assert(body("enforcement-appeals", "illegal-content", lang).includes(place[lang]), lang);
  }
});

test("Paid Services names only what Zrzur Plus gives", () => {
  assert(!all("paid-services", "en").includes("profile customisation"));
  assert(!all("paid-services", "ar").includes("تخصيص الملف الشخصي"));
  assert(body("paid-services", "what", "en").includes("longer messages"));
  assert(body("paid-services", "what", "ar").includes("رسائل أطول"));
});

test("hub groups and footer links point at real policies", () => {
  const slugs = new Set(legalDocuments.map((doc) => doc.slug));
  const groups = new Set(legalGroups.map((group) => group.id));
  for (const doc of legalDocuments) assert(groups.has(doc.group), doc.slug);
  assert.deepEqual(
    legalFooterLinks.map((link) => en.labels[link.label]),
    ["Terms", "Privacy", "Community guidelines", "Developer terms", "Imprint", "Contact", "Paid services"],
  );
  for (const group of legalGroups) assert(en.labels[group.title], group.id);
  for (const link of legalFooterLinks) assert(slugs.has(link.slug));
});

test("the site routes every policy at /legal/<slug>", async () => {
  const app = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert(app.includes("`/legal/${slug}`"));
  assert(app.includes("legalFooterLinks"));
  // the routes load without the long texts, so the short list must match them
  const { legalSlugs } = await import("../src/legal-nav.ts");
  assert.deepEqual(legalSlugs, legalDocuments.map((doc) => doc.slug));
  // direction comes from the language list (Arabic is right to left)
  assert(app.includes("root.dir = directionOf(code)"));
});

test("privacy names the services that run and none that were removed", () => {
  const privacy = legalDocuments.find((doc) => doc.slug === "privacy");
  for (const lang of ["en", "ar", "de"]) {
    const text = privacy.sections.map((s) => s.body[lang]).join("\n");
    for (const name of ["hCaptcha", "LiveKit", "Resend", "Stripe", "PayPal", "Cloudflare", "privacy@zrzur.com"])
      assert(text.includes(name), `${lang} ${name}`);
    // GIF search (Klipy) is off: the service list does not name it
    const processors = privacy.sections.find((s) => s.id === "processors").body[lang];
    assert(!processors.includes("Klipy"), `${lang} Klipy`);
    assert(processors.includes("Datalix"), `${lang} Datalix`);
    for (const left of ["[country]", "owner to confirm", "Transfer safeguard", "[Hosting provider]", "[region]"])
      assert(!text.includes(left), `${lang} ${left}`);
    // "Shield" was Authifier Shield, an outside service; Zrzur Shield is our own link check
    for (const gone of ["Sentry", "Shield", "easypwned", "Tenor", "Lightspeed", "Zrzur@proton.me"])
      assert(!text.replaceAll("Zrzur Shield", "").includes(gone), `${lang} ${gone}`);
  }
  assert(privacy.sections.some((s) => s.id === "players"));
});

test("privacy, imprint and enforcement have German bodies and use one contact address", () => {
  for (const slug of ["privacy", "imprint", "enforcement-appeals"]) {
    const d = legalDocuments.find((doc) => doc.slug === slug);
    for (const s of d.sections) assert(s.body.de?.trim() && s.title.de?.trim(), `${slug}#${s.id}`);
  }
  // zrzur@proton.me may appear only in the "Our official emails" section
  const withoutEmails = legalDocuments.map((d) => ({ ...d, sections: d.sections.filter((s) => s.id !== "official-emails") }));
  assert(!/zrzur@proton.me/i.test(JSON.stringify(withoutEmails)));
});

test("enforcement page makes no claim the code does not keep", () => {
  const text = JSON.stringify(legalDocuments.find((d) => d.slug === "enforcement-appeals"));
  assert(!/did not make the original decision/.test(text));
  assert(!/removed automatically/.test(text));
  assert(/at least 6 months/.test(text));
});

// Owner brief 2026-11-10: translations may be shown, but each translated
// policy says which version is binding and links to it. Owner 2026-11-15:
// German is the one reference language; English only stands in for a policy
// that has no complete German text yet.
test("the German text is the binding one", () => {
  for (const doc of legalDocuments) {
    const binding = bindingLanguages(doc);
    assert.deepEqual(binding, hasLanguage(doc, "de") ? ["de"] : ["en"], doc.slug);
  }
  const privacy = legalDocuments.find((doc) => doc.slug === "privacy");
  assert.deepEqual(bindingLanguages(privacy), ["de"]);
  // a policy without a German text still names a binding version
  const noGerman = { ...privacy, title: { ...privacy.title, de: "" } };
  assert.deepEqual(bindingLanguages(noGerman), ["en"]);
});

// Owner 2026-11-30: no notice about translations or the binding version on
// the pages; a page without its own text shows the English one and says so
test("a policy page carries no translation notice, and shows English where its language is missing", async () => {
  const page = await readFile(new URL("../src/legal-page.tsx", import.meta.url), "utf8");
  for (const word of ["legalTranslationNote", "legalBindingDe", "legalHubNote", "id=\"legal-binding\""]) assert(!page.includes(word), word);
  assert(page.includes("legalShownInEnglish"));
  for (const doc of legalDocuments)
    for (const { code } of LOCALES) assert.equal(shownLanguage(doc, code), hasLanguage(doc, code) ? code : "en", `${doc.slug} ${code}`);
});

// Review 2026-11-10: a policy page that shows the English text under another
// language prefix is not a page of its own: its canonical is the English
// address, and it stays out of the hreflang sets and the sitemap.
test("the language list per policy matches the texts", async () => {
  const { legalLanguages } = await import("../src/legal-nav.ts");
  for (const doc of legalDocuments) {
    const real = LOCALES.map((l) => l.code).filter((code) => code === "en" || hasLanguage(doc, code));
    assert.deepEqual([...legalLanguages[doc.slug]].sort(), real.sort(), doc.slug);
  }
});

// Legal check 2026-11-12 (F-2): every policy is complete in German, not only
// in English and Arabic, so no German page falls back to English.
test("every policy is complete in English, Arabic and German", () => {
  for (const doc of legalDocuments)
    for (const code of ["en", "ar", "de"]) assert(hasLanguage(doc, code), `${doc.slug} ${code}`);
});

test("pages in English under another prefix point at the English page", async () => {
  const { canonicalLanguage, pageLanguages } = await import("../src/seo.ts");
  assert.deepEqual(pageLanguages("/legal/privacy").toSorted(), ["ar", "de", "en"]);
  assert.equal(canonicalLanguage("/legal/privacy", "fr"), "en");
  assert.equal(canonicalLanguage("/legal/privacy", "de"), "de");
  assert.equal(canonicalLanguage("/legal/terms", "de"), "de");
  assert.equal(canonicalLanguage("/legal/terms", "fr"), "en");
  assert.equal(canonicalLanguage("/legal/terms", "ar"), "ar");
  // every other page exists in every language
  assert.equal(pageLanguages("/features").length, LOCALES.length);
  assert.equal(pageLanguages("/legal").length, LOCALES.length);
  assert.equal(canonicalLanguage("/report", "zh"), "zh");
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.doesNotMatch(sitemap, /https:\/\/zrzur\.com\/fr\/legal\/privacy\b/);
  assert(!sitemap.includes('hreflang="fr" href="https://zrzur.com/fr/legal/privacy"'));
  assert(sitemap.includes("<loc>https://zrzur.com/ar/legal/privacy</loc>"));
  assert(sitemap.includes("<loc>https://zrzur.com/fr/legal</loc>"));
});

// Owner, 2026-11-15: plugins are switched off for good. The Plugin Policy is
// gone, and no policy promises, describes or regulates plugins; each changed
// policy only says, in its changes text, that the Plugin Policy was withdrawn.
const WITHDRAWN = {
  en: /[Pp]lugins are not offered; the Plugin Policy was withdrawn\./g,
  ar: /لا تُقدَّم الإضافات، وسُحبت سياسة الإضافات\./g,
  de: /Plugins werden nicht angeboten; die Richtlinie für Erweiterungen wurde zurückgezogen\./g,
};
const PLUGIN_WORDS = { en: /plugin/i, ar: /الإضافات|سياسة الإضافات|أو إضافة|البوت أو الإضافة/, de: /Plugin|Erweiterung/ };

test("plugins are not offered: no Plugin Policy and no plugin text in any policy", async () => {
  assert(!legalDocuments.some((doc) => doc.slug === "plugin-policy"));
  assert(!("plugin-policy" in policyVersions));
  const { legalSlugs, legalLanguages } = await import("../src/legal-nav.ts");
  assert(!legalSlugs.includes("plugin-policy"));
  assert(!("plugin-policy" in legalLanguages));
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert(!sitemap.includes("plugin-policy"));
  for (const doc of legalDocuments)
    for (const lang of ["en", "ar", "de"]) {
      const parts = [doc.title[lang], doc.intro[lang], ...doc.sections.flatMap((s) => [s.title[lang], s.body[lang]])];
      const text = parts.join("\n").replace(WITHDRAWN[lang], "");
      assert(!PLUGIN_WORDS[lang].test(text), `${doc.slug} ${lang}: ${text.match(PLUGIN_WORDS[lang])?.[0]}`);
    }
});

test("each policy changed for the withdrawal says so in en, ar and de, with the 15 November version or a later one", () => {
  for (const slug of ["terms", "privacy", "community-guidelines", "enforcement-appeals"]) {
    assert.equal(policyVersions[slug], REVISED_07.includes(slug) ? "2026-12-07" : REVISED_06.includes(slug) ? "2026-12-06" : REVISED_30.includes(slug) ? "2026-11-30" : REVISED_28.includes(slug) ? "2026-11-28" : "2026-11-15", slug);
    const changes = policy(slug).sections.find((s) => s.id === "changes");
    assert(changes, `${slug} has a changes section`);
    for (const lang of ["en", "ar", "de"]) assert.match(changes.body[lang], new RegExp(WITHDRAWN[lang].source), `${slug} ${lang}`);
  }
  // the terms no longer incorporate a Plugin Policy, and bots and apps keep their sentence
  assert.match(body("terms", "about", "en"), /the Developer Terms and the Creator Terms\./);
  assert.match(body("terms", "about", "de"), /den Entwicklerbedingungen und den Bedingungen für Creator\./);
  assert.match(body("terms", "about", "ar"), /وشروط المطوّرين، وشروط المبدعين\./);
  assert.match(body("terms", "servers", "en"), /Bots and apps are made by third parties\. Their makers are responsible for them under the Developer Terms\./);
});

// Outside legal audit, 2026-11-15 (internal legal/external-legal-audit-check-2026-11-15.md)
test("the fixes from the outside legal audit stay in every policy language", async () => {
  const text = (slug) => ["en", "ar", "de"].map((lang) => all(slug, lang)).join("\n");
  // P-82: no legal obligation under Art. 8 GDPR for the age rule
  assert(!/under Art\. 8 GDPR/.test(all("privacy", "en")));
  assert.match(all("privacy", "en"), /contract, Art\. 6\(1\)\(b\)/);
  // P-83 (CSAM retention) waits for the backend change D-19, so its text is not checked here
  // P-86: Resend named with entity and safeguards in en, ar and de
  for (const lang of ["en", "ar", "de"]) assert.match(all("privacy", lang), /Plus Five Five, Inc\./, lang);
  // D-45 / D-46: no yearly report promised; appeals and out-of-court route not written as mandatory
  assert(!/at least once a year/.test(all("enforcement-appeals", "en")));
  assert.match(all("enforcement-appeals", "en"), /Our appeal process is voluntary/);
  assert.match(all("enforcement-appeals", "en"), /Art\. 19/);
  // D-47: no native or store apps
  assert(!/mobile apps|App Store|Google Play|app store/.test(text("terms") + text("paid-services")));
  // D-48: "political propaganda" replaced by a definition (election and campaign material)
  assert(!/political propaganda|politische Propaganda|دعاية سياسية/.test(text("creator-terms")));
  assert.match(all("creator-terms", "en"), /election or campaign material/);
  // P-84: the report form names every purpose, not "only" one
  const { default: report } = await import("../src/report-text/en.ts");
  assert.match(JSON.stringify(report), /protect reporting from misuse/);
});

// owner 2026-11-30: production keeps mature content blocked (Revolt.toml
// [features.age_safety] mature_content = "blocked"), so every policy says it
// is closed for now, and that it opens by stated age 18+ once it does
test("mature channels are closed for now and will open by stated age 18+, and badge applications are in the privacy policy, in en, ar and de", () => {
  for (const slug of ["terms", "privacy", "community-guidelines", "server-owner-rules"]) {
    const text = JSON.stringify(policy(slug));
    assert.match(text, /closed to everyone/, slug);
    assert.match(text, /مغلقة أمام الجميع/, slug);
    assert.match(text, /vorerst für alle geschlossen/, slug);
    // only channels can be marked as mature by owners, not whole Servers
    assert.doesNotMatch(text, /channels or Servers (you )?mark/, slug);
  }
  for (const slug of ["terms", "privacy", "community-guidelines"]) {
    const text = JSON.stringify(policy(slug));
    assert.match(text, /18 or over/, slug);
    assert.match(text, /18 عامًا فأكثر/, slug);
    assert.match(text, /18 Jahre/, slug);
  }
  const badges = policy("privacy").sections.find((s) => s.id === "badge-applications");
  assert(badges, "privacy has a badge applications section");
  for (const lang of ["en", "ar", "de"]) assert(badges.body[lang].length > 800, lang);
  assert.match(badges.body.en, /never the code itself/);
  assert.match(badges.body.en, /do not send is deleted after 30 days/);
});

test("26.4.0: the privacy policy covers voice room chat, polls, events, screen-share stills, Zrzur Voice sign-in and staff access in en, ar and de", () => {
  const privacy = legalDocuments.find((doc) => doc.slug === "privacy");
  const staff = privacy.sections.find((s) => s.id === "staff-access");
  assert(staff, "staff-access section");
  const retention = privacy.sections.find((s) => s.id === "retention").body;
  const data = privacy.sections.find((s) => s.id === "data").body;
  const stays = privacy.sections.find((s) => s.id === "retention").body;
  for (const lang of ["en", "ar", "de"]) {
    assert(staff.title[lang] && staff.body[lang], lang);
    const latin = (text) => text.replace(/[0-9]/g, (d) => "0123456789".indexOf(d));
    assert.match(latin(retention[lang]), /75/, `${lang} still kept 75 seconds`);
    assert.match(latin(retention[lang]), /5 (minutes|دقائق|Minuten)/, `${lang} handoff 5 minutes`);
    assert.match(data[lang], /Zrzur Voice/, lang);
    assert.match(latin(data[lang]), /25/, `${lang} still every 25 seconds`);
    assert.match(latin(stays[lang]), /12/, lang);
  }
  assert.match(staff.body.en, /It never shows your password/);
});

test("Arabic uses Western digits on every page, legal texts included (Maher, 2026-12-12)", async () => {
  const { readdirSync } = await import("node:fs");
  const files = [
    ...readdirSync(new URL("../src/policies/", import.meta.url)).map((f) => `../src/policies/${f}`),
    "../src/legal-page.tsx",
    "../src/locales/ar.ts",
    ...readdirSync(new URL("../content/blog/", import.meta.url)).map((d) => `../content/blog/${d}/ar.md`),
  ];
  for (const file of files) {
    const text = await readFile(new URL(file, import.meta.url), "utf8").catch(() => "");
    assert(!/[٠-٩]/.test(text), file);
  }
  assert(!(await readFile(new URL("../src/legal-page.tsx", import.meta.url), "utf8")).includes("ar-EG"));
});
