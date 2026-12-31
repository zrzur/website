import test from "node:test";
import assert from "node:assert/strict";

import { readFileSync, readdirSync } from "node:fs";

import { LOCALES, detectLanguage, languageOfTag, localizedPath, splitLocale, tagOf } from "../src/i18n.ts";
import { features } from "../src/content.ts";

const codes = LOCALES.map((locale) => locale.code);
/** every language's words, as the site loads them */
const packs = Object.fromEntries(
  await Promise.all(codes.map(async (code) => [code, (await import(`../src/locales/${code}.ts`)).default])),
);

test("seven languages are listed with native names, tags and direction", () => {
  assert.deepEqual(codes.toSorted(), ["ar", "de", "en", "es", "fr", "ru", "zh"]);
  assert.equal(LOCALES.find((l) => l.code === "ar").dir, "rtl");
  for (const code of ["en", "de", "fr", "es", "ru", "zh"]) assert.equal(LOCALES.find((l) => l.code === code).dir, "ltr", code);
  assert.equal(LOCALES.find((l) => l.code === "de").name, "Deutsch");
  assert.equal(LOCALES.find((l) => l.code === "fr").name, "Français");
  assert.equal(LOCALES.find((l) => l.code === "es").name, "Español");
  assert.equal(LOCALES.find((l) => l.code === "ru").name, "Русский");
  assert.equal(LOCALES.find((l) => l.code === "zh").name, "简体中文");
  assert.equal(tagOf("zh"), "zh-Hans");
  assert.equal(tagOf("fr"), "fr");
});

test("every listed language has every text (no half-translated language)", () => {
  const keys = Object.keys(packs.en.labels).sort();
  for (const code of codes) {
    const pack = packs[code];
    assert.deepEqual(Object.keys(pack.labels).sort(), keys, `labels.${code}`);
    for (const [key, value] of Object.entries(pack.labels)) assert(value.trim(), `labels.${code}.${key} is empty`);
    for (const feature of features)
      for (const field of ["title", "body"]) assert(pack.features[feature.id]?.[field]?.trim(), `feature ${feature.id}.${field}.${code}`);
    assert.equal(pack.faqs.length, packs.en.faqs.length, `faqs ${code}`);
    assert.deepEqual(Object.keys(pack.pageFaqs), Object.keys(packs.en.pageFaqs), `pageFaqs ${code}`);
    for (const [page, asked] of Object.entries(pack.pageFaqs)) {
      assert.equal(asked.length, packs.en.pageFaqs[page].length, `${page} ${code}`);
      for (const faq of asked) {
        assert.match(faq.question, /[?？؟]$/, `${page} ${code}: ${faq.question}`);
        // an answer stands alone and is short enough to be quoted whole
        assert(faq.answer.length > 40 && faq.answer.length < 420, `${page} ${code}: ${faq.answer.length}`);
      }
    }
    for (const faq of pack.faqs) {
      assert(faq.question.trim(), `faq question ${code}`);
      assert(faq.answer.trim(), `faq answer ${code}`);
    }
  }
});

test("a new language is translated, not English left in place", () => {
  // words that stay the same in every language: names, units, codes
  const same = new Set(["brand", "flockName", "copyright", "demoPeople1", "demoPeople3", "dlSize", "blog", "menu", "documents", "questions", "rolesP2", "why2", "rolesP1", "legalLinkContact", "demoChat", "demoChatCategory", "demoInfo", "demoLobby", "help", "rolesP3", "dlVersion", "footerLegal", "sourceVersion", "sourceCommit", "hpFig", "legalVersion", "hpIx1T", "hpTrust1", "hpPlatWeb", "dlPhoneAndroidTitle", "ab2T", "ab4T", "hpDayZrzur", "brTile", "blogShelfGuides", "scGeneral", "scClips", "apMessage", "scMira", "scSami", "scJonas"]);
  for (const code of ["fr", "es", "ru", "zh"]) {
    const copied = Object.entries(packs[code].labels).filter(([key, value]) => !same.has(key) && value === packs.en.labels[key]);
    assert.deepEqual(copied.map(([key]) => key), [], `${code}: still in English`);
  }
});

test("no text of any language holds a control character or a broken character", () => {
  // a lost punctuation mark once left U+0001 in 19 French texts
  const stray = /[\u0000-\u0008\u000b\u000c\u000e-\u001f�]/;
  const check = (where, value) => {
    if (typeof value === "string") assert(!stray.test(value), `${where} holds a control character`);
    else if (value && typeof value === "object") for (const [key, inner] of Object.entries(value)) check(`${where}.${key}`, inner);
  };
  for (const code of codes) check(code, packs[code]);
});

test("placeholders survive translation", () => {
  for (const code of codes)
    for (const [key, value] of Object.entries(packs.en.labels))
      for (const holder of value.match(/\{[a-z]+\}/g) ?? [])
        assert(packs[code].labels[key].includes(holder), `${code}.${key} keeps ${holder}`);
});

test("Russian and Chinese use the glossary words for the shared terms", () => {
  assert.equal(packs.ru.labels.discover, "Обзор");
  assert.equal(packs.zh.labels.discover, "发现");
  assert.equal(packs.fr.labels.discover, "Découvrir");
  assert.equal(packs.es.labels.discover, "Descubrir");
  assert.match(packs.fr.labels.seoHomeBody, /serveurs/);
  assert.match(packs.es.labels.seoHomeBody, /servidores/);
  assert.match(packs.ru.labels.seoHomeBody, /серверы/);
  assert.match(packs.zh.labels.seoHomeBody, /服务器/);
  // the product name is never translated or transliterated
  for (const code of ["fr", "es", "ru", "zh"]) assert.equal(packs[code].labels.brand, "Zrzur");
});

test("French puts a no-break space before : ; ? !", () => {
  for (const file of ["../src/locales/fr.ts", "../src/report-text/fr.ts"]) {
    const source = readFileSync(new URL(file, import.meta.url), "utf8");
    const strings = [...source.matchAll(/"([^"\n]*)"|`([^`]*)`/g)].map((m) => m[1] ?? m[2]);
    for (const text of strings) assert.doesNotMatch(text, / [:;?!]/, `${file}: ${text}`);
  }
});

test("other languages live under their prefix, English at the root", () => {
  assert.deepEqual(splitLocale("/de/download"), { language: "de", path: "/download" });
  assert.deepEqual(splitLocale("/ar/"), { language: "ar", path: "/" });
  assert.deepEqual(splitLocale("/ar"), { language: "ar", path: "/" });
  assert.deepEqual(splitLocale("/fr/download"), { language: "fr", path: "/download" });
  assert.deepEqual(splitLocale("/zh/legal/privacy"), { language: "zh", path: "/legal/privacy" });
  assert.deepEqual(splitLocale("/download"), { language: null, path: "/download" });
  // English has no prefix; unknown codes are ordinary paths
  assert.deepEqual(splitLocale("/en/download"), { language: null, path: "/en/download" });
  assert.deepEqual(splitLocale("/it/download"), { language: null, path: "/it/download" });
  assert.equal(localizedPath("/download", "de"), "/de/download");
  assert.equal(localizedPath("/", "ar"), "/ar/");
  assert.equal(localizedPath("/", "ru"), "/ru/");
  assert.equal(localizedPath("/legal/privacy", "en"), "/legal/privacy");
});

test("the sitemap lists every page in every language with its alternates", async () => {
  const { readFile } = await import("node:fs/promises");
  const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const page of ["/", "/features", "/download", "/legal", "/report", "/blog"]) {
    assert(locs.includes(`https://zrzur.com${page}`), page);
    for (const code of ["de", "ar", "fr", "es", "ru", "zh"])
      assert(locs.includes(`https://zrzur.com/${code}${page === "/" ? "" : page}`), `${code} ${page}`);
  }
  assert.match(xml, /hreflang="x-default"/);
  assert.match(xml, /hreflang="ar" href="https:\/\/zrzur\.com\/ar\/download"/);
  assert.match(xml, /hreflang="zh-Hans" href="https:\/\/zrzur\.com\/zh\/download"/);
  assert.doesNotMatch(xml, /hreflang="zh"/);
});

test("the URL decides first, then the saved choice, then the browser, then English", () => {
  assert.equal(detectLanguage("/de/", "ar", ["en-US"]), "de");
  assert.equal(detectLanguage("/", "ar", ["de-DE"]), "ar");
  assert.equal(detectLanguage("/", null, ["de-AT", "en"]), "de");
  assert.equal(detectLanguage("/", "xx", ["it-IT", "ar-SY"]), "ar");
  assert.equal(detectLanguage("/", null, ["it-IT"]), "en");
  assert.equal(detectLanguage("/", null, ["fr-CA"]), "fr");
  assert.equal(detectLanguage("/", null, ["es-MX"]), "es");
  assert.equal(detectLanguage("/", null, ["ru"]), "ru");
  assert.equal(detectLanguage("/", "fr", ["ru"]), "fr");
  assert.equal(detectLanguage("/ru/features", "fr", ["zh-CN"]), "ru");
});

test("Chinese is offered only to simplified-script browsers", () => {
  for (const tag of ["zh", "zh-CN", "zh-SG", "zh-Hans", "zh-Hans-CN", "zh_CN"]) assert.equal(languageOfTag(tag), "zh", tag);
  for (const tag of ["zh-TW", "zh-HK", "zh-MO", "zh-Hant", "zh-Hant-TW"]) assert.equal(languageOfTag(tag), null, tag);
  // a traditional-script reader falls through to their next language
  assert.equal(detectLanguage("/", null, ["zh-TW", "en-US"]), "en");
  assert.equal(detectLanguage("/", null, ["zh-HK", "de"]), "de");
});

test("the first-paint script knows every language prefix", () => {
  const theme = readFileSync(new URL("../public/theme.js", import.meta.url), "utf8");
  const prefixes = theme.match(/\^\\\/\(([a-z|]+)\)/)[1].split("|").toSorted();
  assert.deepEqual(prefixes, codes.filter((code) => code !== "en").toSorted());
  assert.match(theme, /"zh-Hans"/);
  // it preloads the words of the address language from the map the build writes
  assert(theme.includes('meta[name="zrzur-words"]'));
  const savedCodes = theme.match(/\/\^\(([a-z|]+)\)\$\//)[1].split("|").toSorted();
  assert.deepEqual(savedCodes, codes.toSorted());
  const prerender = readFileSync(new URL("../scripts/prerender.mjs", import.meta.url), "utf8");
  assert(prerender.includes('<meta name="zrzur-words"'));
});

test("Arabic text says سيرفر, never خادم or خوادم", () => {
  const root = new URL("../src/", import.meta.url);
  const files = [
    ...readdirSync(root).filter((f) => f.endsWith(".ts")),
    ...readdirSync(new URL("policies/", root)).map((f) => `policies/${f}`),
    "locales/ar.ts",
    "report-text/ar.ts",
  ];
  assert(files.length > 10);
  for (const file of files)
    assert.doesNotMatch(readFileSync(new URL(file, root), "utf8"), /خادم|خوادم/, file);
});

// Review 2026-11-10: a failed fetch of a language's words must not stay
// cached; the next request tries again.
test("a failed load is tried again, a good one is kept", async () => {
  const { cachedLoad } = await import("../src/strings.ts");
  const cache = new Map();
  let calls = 0;
  const flaky = () => (++calls === 1 ? Promise.reject(new Error("offline")) : Promise.resolve(`words ${calls}`));
  await assert.rejects(cachedLoad(cache, "fr", flaky), /offline/);
  assert.equal(await cachedLoad(cache, "fr", flaky), "words 2");
  assert.equal(await cachedLoad(cache, "fr", flaky), "words 2", "kept after success");
  assert.equal(calls, 2);
});

test("every language says who builds Zrzur, and links the FAQ answer to it", () => {
  for (const code of codes) {
    const { labels, faqs } = packs[code];
    for (const key of ["volunteerTitle", "volunteerBody", "volunteerLine", "volunteerMore", "volunteerDownload"])
      assert(labels[key]?.trim(), `${code}.${key}`);
    const linked = faqs.filter((faq) => faq.more);
    assert.equal(linked.length, 1, `${code}: one FAQ answer links on`);
    assert.equal(linked[0].more.path, "/project#volunteers", code);
    assert(labels[linked[0].more.label], `${code}: the link has words`);
    // the volunteer copy never promises a price: no "free" in any form
    const copy = Object.entries(labels).filter(([key]) => key.startsWith("volunteer")).map(([, value]) => value).join(" ");
    assert.doesNotMatch(copy, /\bfree\b|مجان/i, code);
  }
});
