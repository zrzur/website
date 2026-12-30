import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

import { features } from "../src/content.ts";
import { LOCALES } from "../src/i18n.ts";
import { validatePublicUrl, resolveAppUrl, resolvePreviewUrl } from "../src/config.ts";
import { legalDocuments } from "../src/legal.ts";

const packs = Object.fromEntries(
  await Promise.all(LOCALES.map(async ({ code }) => [code, (await import(`../src/locales/${code}.ts`)).default])),
);
const labels = Object.fromEntries(LOCALES.map(({ code }) => [code, packs[code].labels]));

test("English and Arabic cover the same complete content", () => {
  assert.deepEqual(
    Object.keys(labels.ar).sort(),
    Object.keys(labels.en).sort(),
  );
  for (const lang of ["ar", "en"]) {
    for (const value of Object.values(labels[lang]))
      assert(value.trim().length > 0);
    for (const feature of features)
      for (const field of ["title", "body"])
        assert(packs[lang].features[feature.id][field].trim());
    for (const faq of packs[lang].faqs) {
      assert(faq.question.trim());
      assert(faq.answer.trim());
    }
  }
});
test("public links fail closed for upstream, credential-bearing, invalid and non-Zrzur hosts", () => {
  for (const value of [
    undefined,
    "",
    "invalid",
    "http://zrzur.com",
    "https://stoat.chat",
    "https://api.revolt.chat",
    "https://zrzur.com.evil.test",
    "https://evilzrzur.com",
    "https://user:password@zrzur.com",
    "javascript:alert(1)",
    "https://127.0.0.1",
  ])
    assert.equal(validatePublicUrl(value), null);
  assert.equal(
    validatePublicUrl("https://zrzur.com/app"),
    "https://zrzur.com/app",
  );
  assert.equal(
    validatePublicUrl("https://app.zrzur.com/"),
    "https://app.zrzur.com/",
  );
});
test("local app shortcut is restricted to loopback previews", () => {
  assert.equal(
    resolveAppUrl("127.0.0.1", undefined),
    "http://127.0.0.1:14707/",
  );
  assert.equal(
    resolveAppUrl("localhost", undefined),
    "http://127.0.0.1:14707/",
  );
  assert.equal(resolveAppUrl("zrzur.com", undefined), null);
  assert.equal(resolveAppUrl("preview.example", undefined), null);
  assert.equal(resolveAppUrl("zrzur.com", "https://stoat.chat"), null);
});
// Owner decisions 2026-11-01 and 2026-11-20: the site shows real screens of
// the app only, no illustrations, stock pictures or drawn mock-ups. For 26.2.0
// they are the owner's own screenshots (internal/assets/website-26.2.0/SHOT-LIST.md),
// made into page sizes by scripts/site-shots.py; a slot without its shot shows
// an empty frame of the same size.
test("product pictures are the owner's screenshots, one per slot, with their size", async () => {
  const app = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert(!app.includes("ScreenshotGallery"), "Image gallery must not return");
  // the only product <img> is the Slot component; blog posts show their own pictures
  // Our drawings of devices (owner, 2026-12-12: the support and self-hosting
  // pages) are no app screens: one <img>, inside Art, from public/assets/art
  // the brand page shows the logo itself (class br-mark), no app screen either
  assert.equal((app.match(/<img\b(?![^>]*class="(?:blog-|art-figure"|br-mark"))/g) ?? []).length, 1, "one product <img>, inside Slot");
  assert.equal((app.match(/<img class="art-figure" src=\{`\/assets\/art\//g) ?? []).length, 1, "one drawing <img>, inside Art");
  for (const name of ["selfhost-box", "selfhost-devices", "support-heart"]) {
    const art = await readFile(new URL(`../public/assets/art/${name}.svg`, import.meta.url), "utf8");
    assert.match(art, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, name);
    assert.doesNotMatch(art, /<script|<image|href="http|\son[a-z]+=/i, `${name}: a drawing is plain vector, nothing loaded or run`);
  }
  // the drawn call (owner, 2026-11-20) frames a real shot; no other drawn screens
  assert.doesNotMatch(app, /VoiceChannels|<Shot\b/, "no drawn app screens on the page");
  // the drawn call is gone (owner, 2026-11-30); voice waits for the owner's own call screenshots
  assert.doesNotMatch(app, /CallScene/);
  const { SLOTS, shotFor, shotFiles, heroPreload } = await import("../src/shots.ts");
  const ids = [...app.matchAll(/<Slot id="(\w+)"|"(m\d)"/g)].flatMap((m) => m.slice(1).filter(Boolean));
  // d2 (the lobby) rests for now: the home page's voice room shows the call itself (owner, 2026-11-30)
  for (const id of ["d1", "d6", "d7", "m1", "m2", "m3", "m4", "m5", "m6"]) assert(ids.includes(id), `slot ${id} is on a page`);
  for (const id of Object.keys(SLOTS)) assert.match(SLOTS[id].alt, /^shot[DM]\dAlt$/);
  // Arabic pages take the Arabic shot, the others the English one, else the other language
  const shots = { "ar-d1": { w: 2400, h: 1500, widths: [800, 1400, 2400], v: "abc" }, "en-d2": { w: 1400, h: 875, widths: [800, 1400], v: "def" } };
  assert.equal(shotFor(shots, "d1", "ar").language, "ar");
  assert.equal(shotFor(shots, "d1", "de").language, "ar");
  assert.equal(shotFor(shots, "d1", "de", true), null, "a German phone needs its own German shot");
  assert.equal(shotFor(shots, "d2", "ar").language, "en");
  assert.equal(shotFor(shots, "d4", "en"), null);
  const files = shotFiles("d1", "ar", shots["ar-d1"], "100vw");
  assert.equal(files.avif, "/assets/shots/ar-d1-800.avif?v=abc 800w, /assets/shots/ar-d1-1400.avif?v=abc 1400w, /assets/shots/ar-d1-2400.avif?v=abc 2400w");
  assert.equal(files.src, "/assets/shots/ar-d1-2400.webp?v=abc");
  assert.deepEqual([files.width, files.height], [2400, 1500]);
  assert.equal(heroPreload({}, "en"), null);
  assert.equal(heroPreload(shots, "en").dark[0].type, "image/avif");
  // every shot in the manifest has its files
  const { SHOTS } = await import("../src/shot-manifest.ts");
  for (const [key, entry] of Object.entries(SHOTS))
    for (const width of entry.widths)
      for (const ext of ["avif", "webp"]) await access(new URL(`../public/assets/shots/${key}-${width}.${ext}`, import.meta.url));
  assert(!/filter:\s*invert/.test(await readFile(new URL("../src/site.css", import.meta.url), "utf8")));
});

test("the site has no native select and is dark only", async () => {
  for (const file of ["App.tsx", "report.tsx", "legal-page.tsx"]) {
    const source = await readFile(new URL(`../src/${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /<select\b/, file);
  }
  const theme = await readFile(new URL("../public/theme.js", import.meta.url), "utf8");
  // dark only, in the app's colours (owner, 2026-11-30; behaviour: test/theme-script.test.mjs)
  assert(theme.includes('root.dataset.theme = "dark";'));
  assert.doesNotMatch(theme, /prefers-color-scheme/);
});

// The page policy (Content-Security-Policy in the zrzur.com Caddy block) has
// script-src 'self' without 'unsafe-inline': every page loads its scripts as
// files. Only JSON data blocks (application/ld+json) may be inline.
test("no page has an inline script; the theme script is a file in the head", async () => {
  for (const file of ["index.html", "about.html", "download.html", "features.html", "404.html"]) {
    const html = await readFile(new URL(`../${file}`, import.meta.url), "utf8");
    for (const [tag] of html.matchAll(/<script\b[^>]*>/gi)) {
      const data = /type="application\/(ld\+)?json"/.test(tag);
      assert.ok(/\bsrc="/.test(tag) || data, `${file}: inline script ${tag}`);
    }
    assert.doesNotMatch(html, /\son[a-z]+="/, `${file}: inline event handler`);
  }
  const index = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const head = index.slice(0, index.indexOf("</head>"));
  assert.match(head, /<script src="\/theme\.js"><\/script>/);
  const prerender = await readFile(new URL("../scripts/prerender.mjs", import.meta.url), "utf8");
  // it writes data blocks only; the other tags it names are the page's own
  // script files (it moves the stylesheet after theme.js, lowers the entry's priority)
  for (const [tag] of prerender.matchAll(/<script\b[^>\n]*/gi))
    assert.match(tag, /application\/ld\+json|src="\/theme\.js"|type="module"/, `prerender adds ${tag}`);
  // and it refuses a rendered page that carries a script
  assert.match(prerender, /the rendered page carries a script/);
});

// Owner, 2026-11-08: the Windows desktop app is offered for download. The copy
// promises nothing that does not exist yet (no other platforms or stores) and
// shows no prices or paid extras.
test("launch copy: only what exists, no prices, no paid extras", async () => {
  const copy = JSON.stringify(packs);
  // the desktop app exists for Windows, macOS and Linux; there are no phone stores
  assert.doesNotMatch(copy, /App Store|Play Store|Feather|ريشة/);
  assert.doesNotMatch(copy, /Nothing to install|Nichts zu installieren|لا حاجة إلى التثبيت|لا تثبيت/);
  for (const language of ["ar", "en", "de"])
    assert.doesNotMatch(labels[language].heroBody, /Download|تنزيل/);
  for (const [language, word] of [["fr", /Télécharg/], ["es", /Descarg/], ["ru", /Скача/], ["zh", /下载/]])
    assert.doesNotMatch(labels[language].heroBody, word, language);
  // every system the copy names has a real file on the GitHub release
  // (the release manifest the download page reads; checksums: release-manifest test)
  const { DESKTOP_DOWNLOADS } = await import("../src/releases.ts");
  const names = (system) => DESKTOP_DOWNLOADS[system].map((file) => file.url.split("/").pop());
  // 27: every system gets the native app (K51), named as zrzur-native's build scripts name them
  assert.deepEqual(names("windows").map((n) => /^Zrzur-[\w.-]+-native-windows-x64-setup\.exe$/.test(n)), [true]);
  assert.deepEqual(names("mac").map((n) => /^Zrzur-[\w.-]+-macos-(arm64|x86_64)\.dmg$/.test(n)), [true, true]);
  assert.ok(names("linux").some((n) => /^zrzur_[\w.-]+_amd64\.deb$/.test(n)), names("linux").join());
  assert.ok(names("linux").some((n) => /^zrzur-[\w.-]+-linux-x86_64\.tar\.gz$/.test(n)), names("linux").join());
});

test("the flock fills a shape with exactly as many birds as it has", async () => {
  const { flockSize, sampleMask } = await import("../src/flock.ts");
  assert.equal(flockSize(375, 812), 634);
  assert(flockSize(4000, 2000) <= 2400, "a big screen does not mean a slow flock");
  assert(flockSize(320, 480) >= 420, "a small screen still reads as a flock");
  const inside = (x, y) => x >= 10 && x < 30 && y >= 10 && y < 30;
  const { xs, ys } = sampleMask(inside, 40, 40, 200, () => 0.5);
  assert.equal(xs.length, 200);
  for (let i = 0; i < 200; i++) {
    assert(xs[i] >= 8 && xs[i] <= 32, String(xs[i]));
    assert(ys[i] >= 8 && ys[i] <= 32, String(ys[i]));
  }
  const empty = sampleMask(() => false, 40, 40, 10, () => 0.5);
  assert.equal(empty.xs.length, 10);
});

test("the logo is the controller face B in every served place", async () => {
  // B, the laughing face, has "M 68 126"; A had the narrowed eyes (path "M 68 113")
  const logo = await readFile(new URL("../public/assets/logo.svg", import.meta.url), "utf8");
  assert.match(logo, /fill="currentColor"/);
  for (const file of ["../public/assets/logo.svg", "../public/brand/favicon.svg", "../public/assets/loader-glide.svg"]) {
    const svg = await readFile(new URL(file, import.meta.url), "utf8");
    assert.match(svg, /M 84 78 L 172 78/, `${file} is the controller face`);
    assert.match(svg, /M 68 126/, `${file} is not version B`);
    assert.doesNotMatch(svg, /M 68 113/, `${file} is version A`);
  }
  const css = await readFile(new URL("../src/site.css", import.meta.url), "utf8");
  assert.match(css, /mask: url\("\/assets\/logo\.svg"\)/);
  assert.doesNotMatch(css, /bird\.svg/);
});
test("all bundled fonts and approved marks exist", async () => {
  for (const file of [
    "logo.svg",
    "loader-glide.svg",
    "plex-arabic-400.woff2",
    "plex-arabic-600.woff2",
    "plex-arabic-700.woff2",
    "plex-latin-wght.woff2",
    "plex-cyrillic-wght.woff2",
    "Plex-Arabic-LICENSE.txt",
    "alexandria-arabic-wght.woff2",
    "Alexandria-LICENSE.txt",
    "Plex-Latin-LICENSE.txt",
    "Upstream-AGPL-LICENSE.txt",
  ])
    await access(new URL(`../public/assets/${file}`, import.meta.url));
});
test("legal documents are bilingual, without invented operator details", () => {
  // 11 since the Plugin Policy was withdrawn (owner, 2026-11-15)
  assert.equal(legalDocuments.length, 11);
  for (const doc of legalDocuments) {
    assert(doc.title.ar && doc.title.en);
    for (const section of doc.sections)
      assert(section.body.ar && section.body.en);
    assert(!JSON.stringify(doc.sections).includes("Revolt Platforms Ltd"));
    assert(!JSON.stringify(doc.sections).includes("16260658"));
  }
});

test("canonical URLs always point at the zrzur.com homepage domain", async () => {
  const { canonicalUrl } = await import("../src/config.ts");
  assert.equal(canonicalUrl("/"), "https://zrzur.com/");
  assert.equal(canonicalUrl("/features.html"), "https://zrzur.com/features");
  assert.equal(canonicalUrl("/about"), "https://zrzur.com/project");
  assert.equal(canonicalUrl("/legal/privacy/"), "https://zrzur.com/legal/privacy");
  // old aliases resolve inside a language prefix too
  assert.equal(canonicalUrl("/de/about"), "https://zrzur.com/de/project");
  assert.equal(canonicalUrl("/ar/index.html"), "https://zrzur.com/ar");
  // every listed language, not only the first three
  assert.equal(canonicalUrl("/fr/about"), "https://zrzur.com/fr/project");
  assert.equal(canonicalUrl("/zh/index.html"), "https://zrzur.com/zh");
  assert.equal(canonicalUrl("/ru/legal/privacy/"), "https://zrzur.com/ru/legal/privacy");
});

test("robots.txt and sitemap.xml list only zrzur.com pages", async () => {
  const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  assert.match(robots, /^Sitemap: https:\/\/zrzur\.com\/sitemap\.xml$/m);
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert(locs.some((loc) => loc === "https://zrzur.com/"));
  for (const loc of locs) assert.match(loc, /^https:\/\/zrzur\.com\//);
  for (const doc of legalDocuments)
    assert(locs.includes(`https://zrzur.com/legal/${doc.slug}`), doc.slug);
});

test("search engines and AI assistants may read the site, and llms.txt points to live pages", async () => {
  const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  // nothing is shut out: no Disallow line with a path
  assert(!/^Disallow:\s*\/\S*/im.test(robots), "robots.txt blocks a path");
  for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"])
    assert.match(robots, new RegExp(`^User-agent: ${bot}$`, "m"), bot);
  assert.match(robots, /^Content-Signal: search=yes, ai-input=yes$/m);

  const llms = await readFile(new URL("../public/llms.txt", import.meta.url), "utf8");
  assert.match(llms, /^# Zrzur$/m);
  assert.match(llms, /^> /m);
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const pages = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/\/$/, "")));
  const links = [...llms.matchAll(/\]\((https:\/\/zrzur\.com[^)]*)\)/g)].map((m) => m[1].replace(/\/$/, ""));
  assert(links.length >= 10, `only ${links.length} links`);
  // a link to a page that is not in the sitemap would send assistants to a 404
  for (const link of links) assert(pages.has(link) || link === "https://zrzur.com", link);
  // no draft words or placeholders
  assert(!/\[(?:country|region|todo|tbd)\]|owner to confirm|lorem/i.test(llms));
});


test("explicit preview destinations stay restricted to loopback", () => {
  assert.equal(resolvePreviewUrl("127.0.0.1", "http://127.0.0.1:31060/"), "http://127.0.0.1:31060/");
  assert.equal(resolvePreviewUrl("zrzur.com", "http://127.0.0.1:31060/"), null);
  assert.equal(resolvePreviewUrl("127.0.0.1", "http://example.com/"), null);
  assert.equal(resolvePreviewUrl("127.0.0.1", "http://user:password@127.0.0.1/"), null);
});

test("search results show the whole home description (170 characters at most)", async () => {
  for (const code of ["en", "ar", "de", "fr", "es", "ru", "zh"]) {
    const { labels } = (await import(`../src/locales/${code}.ts`)).default;
    assert(labels.seoHomeBody.length <= 170, `${code}: ${labels.seoHomeBody.length}`);
  }
});

test("the sitemap dates each policy by its version, and nothing by the build day", async () => {
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  for (const doc of legalDocuments) {
    const loc = `<loc>https://zrzur.com/legal/${doc.slug}</loc>`;
    const at = sitemap.indexOf(loc);
    assert(at >= 0, doc.slug);
    const entry = sitemap.slice(at + loc.length).match(/^\s*<lastmod>([^<]+)<\/lastmod>/);
    assert(entry, doc.slug);
    assert.equal(entry[1], doc.version, doc.slug);
  }
  // pages without a known change date carry none
  assert.doesNotMatch(sitemap, /<loc>https:\/\/zrzur\.com\/features<\/loc>\s*<lastmod>/);
});

test("a post points at its English page in languages it is not written in", async () => {
  const { readPosts } = await import("../scripts/blog-files.mjs");
  const { postLanguages } = await import("../src/blog-languages.ts");
  const { pageLanguages, canonicalLanguage } = await import("../src/seo.ts");
  for (const post of readPosts()) {
    const written = Object.keys(post.text).sort();
    assert.deepEqual([...postLanguages[post.slug]].sort(), written, `${post.slug}: run the build to refresh src/blog-languages.ts`);
    for (const { code } of LOCALES) {
      const path = `/blog/${post.slug}`;
      assert.equal(pageLanguages(path).includes(code), written.includes(code), `${post.slug} ${code}`);
      assert.equal(canonicalLanguage(path, code), written.includes(code) ? code : "en", `${post.slug} ${code}`);
    }
  }
});

test("the IndexNow key file serves the key the publish step sends", async () => {
  const { INDEXNOW_KEY, SEARCH_VERIFICATION } = await import("../src/search-engines.ts");
  assert.match(INDEXNOW_KEY, /^[0-9a-f]{32}$/);
  const served = await readFile(new URL(`../public/${INDEXNOW_KEY}.txt`, import.meta.url), "utf8");
  assert.equal(served, INDEXNOW_KEY);
  // the codes are pasted bare, never as a whole <meta> tag
  for (const code of Object.values(SEARCH_VERIFICATION)) assert.match(code, /^[\w-]*$/);
  const workflow = await readFile(new URL("../.github/workflows/publish.yml", import.meta.url), "utf8");
  assert.match(workflow, /scripts\/indexnow\.mjs https:\/\/zrzur\.com/);
});

// 26.5 (owner, 2026-12-12): support, self-hosting and developer pages, in
// every language, in the sitemap; money support by links only (K20)
test("the support, self-hosting and developer pages exist in every language", async () => {
  const { sitePaths } = await import("../scripts/route-manifest.mjs");
  const paths = sitePaths();
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  for (const path of ["/support", "/selfhost", "/developers"]) {
    assert(paths.includes(path), path);
    for (const { code } of LOCALES) assert(sitemap.includes(`<loc>https://zrzur.com${code === "en" ? "" : `/${code}`}${path}</loc>`), `${code} ${path}`);
  }
  const prerender = await readFile(new URL("../scripts/prerender.mjs", import.meta.url), "utf8");
  for (const key of ["seoSupportTitle", "seoSelfhostTitle", "seoDevelopersTitle"]) assert(prerender.includes(`t.${key}`), key);
  const app = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");
  for (const path of ["/support", "/selfhost", "/developers"]) assert(app.includes(`"${path}": "${path.slice(1)}"`), `route ${path}`);
  // the self-hosting page names only what the self-hosted repository has: no one-line installer
  const copy = JSON.stringify(packs);
  assert.doesNotMatch(copy, /curl [^"]*\| *(ba)?sh|one-click install|single command/i);
  // the support copy sells nothing yet
  for (const { code } of LOCALES) assert.doesNotMatch(labels[code].spComingBody, /\d+ ?(€|\$|EUR|USD)/, code);
});

test("money support links: owner-set https addresses only, Ko-fi otherwise", async () => {
  const { validateSupportUrl } = await import("../src/config.ts");
  for (const value of [undefined, "", "  ", "http://ko-fi.com/zrzur", "https://user:pw@ko-fi.com/zrzur", "javascript:alert(1)", "https://127.0.0.1/give", "https://localhost/give", "https://stoat.chat/donate", "https://opencollective.revolt.chat", "not a url"])
    assert.equal(validateSupportUrl(value), null, String(value));
  assert.equal(validateSupportUrl("https://ko-fi.com/zrzur"), "https://ko-fi.com/zrzur");
  assert.equal(validateSupportUrl(" https://github.com/sponsors/zrzur "), "https://github.com/sponsors/zrzur");
  const app = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert.match(app, /validateSupportUrl\(import\.meta\.env\.VITE_SUPPORT_URL\) \?\? KOFI_URL/);
  const example = await readFile(new URL("../.env.example", import.meta.url), "utf8");
  assert.match(example, /^VITE_SUPPORT_URL=$/m);
  assert.match(example, /^VITE_SUPPORT_SPONSORS_URL=$/m);
});

test("the release history: newest first, every version with words, links to pages that exist", async () => {
  const { RELEASE_HISTORY } = await import("../src/release-history.ts");
  const { PRODUCT_VERSION } = await import("../src/releases.ts");
  const { postLanguages } = await import("../src/blog-languages.ts");
  assert.equal(RELEASE_HISTORY[0].version, PRODUCT_VERSION, "add the new release to src/release-history.ts");
  const number = (v) => v.split(".").reduce((sum, part) => sum * 1000 + Number(part), 0);
  for (const [i, entry] of RELEASE_HISTORY.entries()) {
    if (i) assert(number(entry.version) < number(RELEASE_HISTORY[i - 1].version) && entry.date <= RELEASE_HISTORY[i - 1].date, entry.version);
    if (entry.post) assert(postLanguages[entry.post], entry.post);
    const points = labels.en[entry.words].split("|").length;
    assert(points > 1, entry.version);
    for (const { code } of LOCALES) assert.equal(labels[code][entry.words].split("|").length, points, `${code} ${entry.version}`);
  }
});
