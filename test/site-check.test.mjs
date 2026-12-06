// The page checks of scripts/site-check.mjs, and the route manifest it uses.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { checkPage, linkProblems, sitemapUrls } from "../scripts/site-check.mjs";
import { routeManifest } from "../scripts/route-manifest.mjs";

const route = {
  url: "https://zrzur.com/ar/download",
  tag: "ar",
  dir: "rtl",
  alternates: [
    { hreflang: "en", href: "https://zrzur.com/download" },
    { hreflang: "ar", href: "https://zrzur.com/ar/download" },
    { hreflang: "x-default", href: "https://zrzur.com/download" },
  ],
};
const good = `<!doctype html><html lang="ar" dir="rtl"><head><title>تنزيل زرزور</title>
<meta name="description" content="تنزيل تطبيق زرزور لسطح المكتب على ويندوز وماك ولينكس." />
<meta property="og:image" content="https://zrzur.com/brand/og-image.png" />
<link rel="canonical" href="https://zrzur.com/ar/download" />
<link rel="alternate" hreflang="en" href="https://zrzur.com/download" />
<link rel="alternate" hreflang="ar" href="https://zrzur.com/ar/download" />
<link rel="alternate" hreflang="x-default" href="https://zrzur.com/download" />
</head><body><a href="https://github.com/zrzur">x</a></body></html>`;

test("a correct page passes", () => {
  assert.deepEqual(checkPage(good, route), []);
});

test("each kind of mistake is reported", () => {
  const cases = [
    [good.replace('lang="ar"', 'lang="en"'), /lang is "en"/],
    [good.replace('dir="rtl"', 'dir="ltr"'), /dir is "ltr"/],
    [good.replace('canonical" href="https://zrzur.com/ar/download"', 'canonical" href="https://zrzur.com/ar/download/"'), /canonical/],
    [good.replace(/<link rel="alternate" hreflang="x-default"[^>]*>/, ""), /hreflang set differs/],
    [good.replace("<title>تنزيل زرزور</title>", "<title> </title>"), /no title/],
    [good.replace("<body>", "<body>lorem ipsum"), /placeholder/],
    [good.replace('href="https://github.com/zrzur"', 'href="https\\://github.com/zrzur"'), /placeholder|backslash/],
    [good.replace('href="https://github.com/zrzur"', 'href="https://github.com\\zrzur"'), /backslash/],
  ];
  for (const [html, expected] of cases) {
    const problems = checkPage(html, route);
    assert.ok(problems.some((p) => expected.test(p)), `expected ${expected} in ${JSON.stringify(problems)}`);
  }
});

test("the app dialog text fails a page when it is banned (a build with an app address)", () => {
  const dialog = "The public web app address has not been switched on yet.";
  const html = good.replace("<body>", `<body><p>${dialog}</p>`);
  assert.deepEqual(checkPage(html, route), []);
  assert.match(checkPage(html, route, { banned: [dialog] }).join("\n"), /placeholder text/);
});

test("the route manifest is the sitemap: same URLs, every language of every page", () => {
  const routes = routeManifest();
  const listed = sitemapUrls(readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8"));
  assert.deepEqual(routes.map((r) => r.url).sort(), [...listed].sort());
  // the main pages exist in all seven languages, with a right-to-left Arabic page
  for (const path of ["/", "/download", "/features", "/project"]) {
    const of = routes.filter((r) => r.path === path);
    assert.equal(of.length, 7, path);
    assert.equal(of.find((r) => r.code === "ar")?.dir, "rtl");
    assert.equal(of[0].alternates.length, 8, `${path}: 7 languages + x-default`);
  }
});

test("an indexable page needs a description and a share picture; a stray control character fails", () => {
  const noDescription = good.replace(/<meta name="description"[^>]*>\n/, "");
  assert.match(checkPage(noDescription, route).join("\n"), /no meta description/);
  const noPicture = good.replace(/<meta property="og:image"[^>]*>\n/, "");
  assert.match(checkPage(noPicture, route).join("\n"), /no og:image/);
  // a page that asks not to be indexed needs neither
  const hidden = noPicture.replace(/<meta name="description"[^>]*>\n/, "").replace("<title>", '<meta name="robots" content="noindex" /><title>');
  assert.deepEqual(checkPage(hidden, route), []);
  const lost = good.replace("<body>", `<body>Sur Debian${String.fromCharCode(1)} sudo`);
  assert.match(checkPage(lost, route).join("\n"), /control character U\+0001/);
});

test("links: a missing page, a missing anchor, an empty link and the upstream project's sites are reported", () => {
  const pages = { "/de/download": new Set(["main", "windows"]), "/de/legal/terms": new Set(["s1"]), "/brand/og-image.png": null };
  const lookup = (path) => (path in pages ? { ids: pages[path] } : null);
  const problems = (body) => linkProblems(`<body>${body}</body>`, "/de/download", lookup);
  assert.deepEqual(
    problems(
      '<a href="/de/legal/terms#s1">a</a><a href="#windows">b</a><a href="/brand/og-image.png">c</a><img src="/brand/og-image.png">' +
        '<a href="https://github.com/zrzur/web">d</a><a href="mailto:support@zrzur.com">e</a>',
    ),
    [],
  );
  assert.match(problems('<a href="/de/legal/nope">x</a>').join(), /\/de\/legal\/nope is not in the build/);
  assert.match(problems('<a href="/de/legal/terms#s9">x</a>').join(), /no #s9/);
  assert.match(problems('<a href="#nope">x</a>').join(), /no #nope/);
  assert.match(problems('<a href="#">x</a>').join(), /link to nowhere/);
  assert.match(problems('<a href="javascript:void(0)">x</a>').join(), /link to nowhere/);
  assert.match(problems('<a href="https://stoat.chat/">x</a>').join(), /upstream project/);
  assert.match(problems('<a href="https://app.revolt.chat/">x</a>').join(), /upstream project/);
  assert.match(problems('<a href="https://github.com/stoatchat/for-web">x</a>').join(), /outside github\.com\/zrzur/);
  assert.match(problems('<img src="/assets/missing.png">').join(), /not in the build/);
});
