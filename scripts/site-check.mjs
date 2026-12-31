/**
 * Checks every page of zrzur.com in every language (the route manifest,
 * scripts/route-manifest.mjs): status, lang and dir, canonical, the hreflang
 * set, a title, and no placeholder text. Then the site-wide rules: robots,
 * sitemap = manifest, a real 404, the /source page, http → https and
 * www → apex.
 *
 *   node --experimental-strip-types scripts/site-check.mjs --dist dist
 *     the build output, offline (part of `npm run build`)
 *   node --experimental-strip-types scripts/site-check.mjs --live https://zrzur.com
 *     the published site (after each publish)
 *
 * The "app not switched on yet" dialog text counts as a placeholder whenever
 * the build has an app address (VITE_PUBLIC_APP_URL), and always live.
 * Exit code 1 when anything fails; every failure is listed.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/** Text that must never reach a page */
export const PLACEHOLDERS = ["lorem ipsum", "TODO", "TBD:", "[object Object]", "{{", "https\\:", "__VITE_"];

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? null;
// &amp; last: decoding it first would turn "&amp;lt;" into "<"
const decode = (text) => text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/**
 * The problems of one page.
 * @param {string} html
 * @param {{ url: string, tag: string, dir: string, alternates: { hreflang: string, href: string }[] }} route
 * @param {{ banned?: string[] }} [options] extra text that must not appear (the dialog text)
 * @returns {string[]}
 */
export function checkPage(html, route, options = {}) {
  const problems = [];
  const htmlTag = html.match(/<html\b[^>]*>/)?.[0] ?? "";
  if (attr(htmlTag, "lang") !== route.tag) problems.push(`lang is "${attr(htmlTag, "lang")}", expected "${route.tag}"`);
  if (attr(htmlTag, "dir") !== route.dir) problems.push(`dir is "${attr(htmlTag, "dir")}", expected "${route.dir}"`);
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)].map((m) => attr(m[0], "href"));
  if (canonicals.length !== 1 || canonicals[0] !== route.url)
    problems.push(`canonical is ${JSON.stringify(canonicals)}, expected "${route.url}"`);
  const found = [...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*>/g)]
    .map((m) => `${attr(m[0], "hreflang")} ${attr(m[0], "href")}`)
    .sort();
  const wanted = route.alternates.map((alt) => `${alt.hreflang} ${alt.href}`).sort();
  if (JSON.stringify(found) !== JSON.stringify(wanted))
    problems.push(`hreflang set differs: missing ${JSON.stringify(wanted.filter((x) => !found.includes(x)))}, extra ${JSON.stringify(found.filter((x) => !wanted.includes(x)))}`);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "").trim();
  if (!title) problems.push("no title");
  for (const text of [...PLACEHOLDERS, ...(options.banned ?? [])])
    if (html.includes(text)) problems.push(`placeholder text: ${JSON.stringify(text.slice(0, 60))}`);
  // an indexable page has a description and a share picture
  if (!/<meta\s+name="robots"\s+content="noindex"/.test(html)) {
    if (!/<meta\s+name="description"\s+content="[^"]{20,}"/.test(html)) problems.push("no meta description");
    if (!/<meta\s+property="og:image"\s+content="https:\/\/zrzur\.com\//.test(html)) problems.push("no og:image on zrzur.com");
  }
  // a stray control character is a lost punctuation mark (it once replaced the colons of the French texts)
  const control = html.match(/[\u0000-\u0008\u000b\u000c\u000e-\u001f�]/);
  if (control) problems.push(`control character U+${control[0].charCodeAt(0).toString(16).padStart(4, "0")} in the page`);
  const backslashLinks = [...html.matchAll(/\shref="([^"]*\\[^"]*)"/g)].map((m) => m[1]);
  if (backslashLinks.length) problems.push(`link with a backslash: ${backslashLinks.slice(0, 3).join(", ")}`);
  return problems;
}

/** Hosts whose links must never appear: the upstream project's own sites */
export const FORBIDDEN_HOSTS = ["stoat.chat", "revolt.chat", "revolt.wiki"];

/**
 * The broken links of one built page: an internal link to a page or file that
 * is not in the build, an anchor (#id) that the target page does not have, an
 * empty link or one that runs script, a link to the upstream project's sites,
 * and a GitHub link outside github.com/zrzur.
 * @param {string} html
 * @param {string} pagePath the page's own path, "/de/download"
 * @param {(pathname: string) => { ids: Set<string> | null } | null} lookup the built target of a path (null: not in the build; ids: its element ids, null for a file that is not a page)
 * @returns {string[]}
 */
export function linkProblems(html, pagePath, lookup) {
  const problems = [];
  const seen = new Set();
  for (const match of html.matchAll(/<(a|img)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
    const [, tag, raw] = match;
    const url = decode(raw);
    if (seen.has(tag + url)) continue;
    seen.add(tag + url);
    if (tag === "a" && (url === "" || url === "#" || /^javascript:/i.test(url))) {
      problems.push(`link to nowhere (href="${url}")`);
      continue;
    }
    if (/^(mailto:|tel:|data:)/i.test(url)) continue;
    if (/^https?:\/\//i.test(url)) {
      const target = new URL(url);
      const host = target.hostname.replace(/^www\./, "");
      if (FORBIDDEN_HOSTS.some((bad) => host === bad || host.endsWith(`.${bad}`))) problems.push(`link to the upstream project: ${url}`);
      if (host === "github.com" && !/^\/zrzur(\/|$)/.test(target.pathname)) problems.push(`GitHub link outside github.com/zrzur: ${url}`);
      continue;
    }
    const [withoutHash, hash] = url.split("#");
    const path = withoutHash.split("?")[0];
    const pathname = path === "" ? pagePath : path.startsWith("/") ? path : new URL(path, `https://zrzur.com${pagePath}`).pathname;
    const found = lookup(pathname);
    if (!found) {
      problems.push(`${url} is not in the build`);
      continue;
    }
    if (hash && found.ids && !found.ids.has(decodeURIComponent(hash))) problems.push(`${url}: the page has no #${hash}`);
  }
  return problems;
}

/** The built target of a site path: a page (with its element ids), a file, or nothing */
export function distLookup(dist) {
  const ids = new Map();
  return (pathname) => {
    const clean = decodeURIComponent(pathname).replace(/\/+$/, "");
    for (const candidate of [`${clean}.html`, join(clean, "index.html"), clean === "" ? "index.html" : clean]) {
      const file = join(dist, candidate);
      if (!existsSync(file) || statSync(file).isDirectory()) continue;
      if (!file.endsWith(".html")) return { ids: null };
      if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
      return { ids: ids.get(file) };
    }
    return null;
  };
}

/**
 * What a running service says about itself, checked against the version its
 * row in src/releases.ts names (ZR-002, ZR-003). `answer` is what the live check read from it.
 * @param {{ repo: string, url: string, versionKey: string }} part
 * @param {{ status: number, allowOrigin: string | null, json: unknown, public: boolean | null }} answer
 * @param {string} expected the version the row names
 * @param {(json: unknown, key: string) => { version: string, commit: string } | null} readLive
 * @returns {string[]}
 */
export function runningProblems(part, answer, expected, readLive) {
  const problems = [];
  if (answer.status !== 200) return [`${part.url}: status ${answer.status}`];
  if (answer.allowOrigin !== "*" && answer.allowOrigin !== "https://zrzur.com")
    problems.push(`${part.url}: zrzur.com may not read it (Access-Control-Allow-Origin: ${answer.allowOrigin ?? "none"})`);
  const live = readLive(answer.json, part.versionKey);
  if (!live) return [...problems, `${part.url}: no version under "${part.versionKey}" or no full commit`];
  if (live.version !== expected) problems.push(`${part.repo} runs ${live.version}, the site says ${expected}`);
  if (answer.public === false) problems.push(`${part.repo} runs ${live.commit.slice(0, 12)}, which is not public at github.com/zrzur/${part.repo}`);
  return problems;
}

/**
 * Pages that were taken off the site and must answer "not found": the Plugin
 * Policy (owner, 2026-11-15: plugins are not offered).
 */
export const WITHDRAWN_PATHS = ["/legal/plugin-policy", "/de/legal/plugin-policy", "/ar/legal/plugin-policy"];

/** The URLs a sitemap lists */
export const sitemapUrls = (xml) => [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);

/** The dialog text of every language (src/locales/*.ts, label modalBody) */
async function dialogTexts() {
  const texts = [];
  for (const code of ["en", "de", "ar", "fr", "es", "ru", "zh"]) {
    const pack = (await import(`../src/locales/${code}.ts`)).default;
    texts.push(pack.labels.modalBody);
  }
  return texts;
}

/** dist/<page>.html for a canonical URL */
function distFile(dist, url) {
  const path = new URL(url).pathname.replace(/^\//, "");
  return join(dist, path === "" ? "index.html" : `${path}.html`);
}

async function fetchText(url, init = {}) {
  const response = await fetch(url, { redirect: "manual", ...init, headers: { "user-agent": "zrzur-site-check" } });
  return { status: response.status, location: response.headers.get("location"), text: response.status === 200 ? await response.text() : "" };
}

/** Runs `work` over `items`, `limit` at a time */
async function pool(items, limit, work) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await work(items[index]);
      }
    }),
  );
  return results;
}

/**
 * @param {{ dist?: string, live?: string, appUrlSet?: boolean }} target
 * @returns {Promise<{ routes: number, failures: string[] }>}
 */
export async function runChecks(target) {
  const { routeManifest } = await import("./route-manifest.mjs");
  const { RELEASES, PRODUCT_VERSION } = await import("../src/releases.ts");
  const { readLive } = await import("./source-runtime.mjs");
  const routes = routeManifest();
  const banned = target.live || target.appUrlSet ? await dialogTexts() : [];
  const failures = [];
  const fail = (where, problem) => failures.push(`${where}: ${problem}`);
  const lookup = target.dist ? distLookup(target.dist) : null;

  // every page in every language
  await pool(routes, 8, async (route) => {
    let html;
    if (target.dist) {
      const file = distFile(target.dist, route.url);
      if (!existsSync(file)) return fail(route.url, `missing ${file}`);
      html = readFileSync(file, "utf8");
    } else {
      const page = await fetchText(target.live + new URL(route.url).pathname);
      if (page.status !== 200) return fail(route.url, `status ${page.status}`);
      html = page.text;
    }
    for (const problem of checkPage(html, route, { banned })) fail(route.url, problem);
    if (target.dist) for (const problem of linkProblems(html, new URL(route.url).pathname, lookup)) fail(route.url, problem);
  });

  // the sitemap lists exactly the manifest
  const sitemap = target.dist
    ? readFileSync(join(target.dist, "sitemap.xml"), "utf8")
    : (await fetchText(`${target.live}/sitemap.xml`)).text;
  const listed = sitemapUrls(sitemap).sort();
  const expected = routes.map((route) => route.url).sort();
  if (JSON.stringify(listed) !== JSON.stringify(expected))
    fail("sitemap.xml", `lists ${listed.length} URLs, the manifest has ${expected.length}`);

  // robots names the sitemap
  const robots = target.dist
    ? readFileSync(join(target.dist, "robots.txt"), "utf8")
    : (await fetchText(`${target.live}/robots.txt`)).text;
  if (!/^Sitemap: https:\/\/zrzur\.com\/sitemap\.xml$/m.test(robots)) fail("robots.txt", "no Sitemap line for https://zrzur.com/sitemap.xml");

  // the /source page in every language names each part's exact commit
  for (const code of ["en", "de", "ar", "fr", "es", "ru", "zh"]) {
    const path = code === "en" ? "/source" : `/${code}/source`;
    let html;
    if (target.dist) {
      const file = join(target.dist, `${path.slice(1)}.html`);
      html = existsSync(file) ? readFileSync(file, "utf8") : "";
      if (!html) fail(path, "missing");
    } else {
      const page = await fetchText(target.live + path);
      if (page.status !== 200) fail(path, `status ${page.status}${page.location ? ` → ${page.location}` : ""}`);
      html = page.text;
    }
    if (html) {
      for (const part of Object.values(RELEASES))
        if (!html.includes(`https://github.com/zrzur/${part.repo}/archive/${part.commit}.tar.gz`))
          fail(path, `no archive link for ${part.repo} ${part.commit.slice(0, 12)}`);
      // the running services are read in the browser; the page says when it could not
      if (!html.includes('<script type="module" src="/source.js"></script>')) fail(path, "does not load /source.js");
      if (!html.includes('id="source-status"')) fail(path, "has no status line");
      for (const part of Object.values(RELEASES))
        if (part.live && !html.includes(`data-live="${part.live.url}"`)) fail(path, `${part.repo} row is not read from ${part.live.url}`);
    }
  }
  if (target.dist) {
    if (!existsSync(join(target.dist, "source.js"))) fail("source.js", "missing");
  } else {
    const script = await fetchText(`${target.live}/source.js`);
    if (script.status !== 200 || !script.text.includes("applyLive")) fail("/source.js", `status ${script.status}`);
  }

  // one product version: the desktop download names it, and (live) every running part
  if (RELEASES.desktop.version !== PRODUCT_VERSION) fail("src/releases.ts", `desktop ${RELEASES.desktop.version}, product ${PRODUCT_VERSION}`);
  if (target.live) {
    const policy = (await fetch(`${target.live}/source`, { method: "HEAD" })).headers.get("content-security-policy") ?? "";
    const connect = policy.match(/connect-src([^;]*)/)?.[1] ?? "";
    for (const part of Object.values(RELEASES)) {
      if (!part.live) continue;
      const origin = new URL(part.live.url).origin;
      if (!connect.split(/\s+/).includes(origin)) fail("/source", `the page policy does not let it read ${origin}`);
      const answer = { status: 0, allowOrigin: null, json: null, public: null };
      try {
        const response = await fetch(part.live.url, { headers: { origin: "https://zrzur.com", "user-agent": "zrzur-site-check" }, cache: "no-store" });
        answer.status = response.status;
        answer.allowOrigin = response.headers.get("access-control-allow-origin");
        answer.json = response.ok ? await response.json().catch(() => null) : null;
      } catch (error) {
        answer.status = String(error.message);
      }
      const live = readLive(answer.json, part.live.versionKey);
      if (live) {
        // the running commit must be public: AGPL section 13 points people at it
        const headers = { "user-agent": "zrzur-site-check", accept: "application/vnd.github+json" };
        if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
        const github = await fetch(`https://api.github.com/repos/zrzur/${part.repo}/commits/${live.commit}`, { headers }).catch(() => null);
        answer.public = github ? (github.status === 200 ? true : github.status === 404 || github.status === 422 ? false : null) : null;
      }
      for (const problem of runningProblems({ repo: part.repo, url: part.live.url, versionKey: part.live.versionKey }, answer, part.version, readLive))
        fail("/source", problem);
    }
  }

  // the Imprint and contact addresses are plain mailto: links, also without JavaScript
  for (const route of routes.filter((r) => r.path === "/legal/imprint" || r.path === "/legal/contact")) {
    const html = target.dist
      ? (existsSync(distFile(target.dist, route.url)) ? readFileSync(distFile(target.dist, route.url), "utf8") : "")
      : (await fetchText(target.live + new URL(route.url).pathname)).text;
    if (!/href="mailto:[^"@]+@zrzur\.com"/.test(html)) fail(route.url, "no plain mailto: link (email protection rewrote it?)");
    if (html.includes("/cdn-cgi/l/email-protection")) fail(route.url, "an address is hidden behind the CDN's email protection");
  }

  if (target.dist) {
    for (const file of ["404.html", "ar/404.html"]) if (!existsSync(join(target.dist, file))) fail(file, "missing");
    for (const path of WITHDRAWN_PATHS)
      if (existsSync(join(target.dist, `${path.slice(1)}.html`)) || existsSync(join(target.dist, path.slice(1), "index.html")))
        fail(path, "a withdrawn page is still in the build");
  } else {
    // unknown and withdrawn addresses are a real 404, in the address's language
    for (const path of ["/zrzur-site-check-unknown", "/ar/zrzur-site-check-unknown", ...WITHDRAWN_PATHS]) {
      const page = await fetchText(target.live + path);
      if (page.status !== 404) fail(path, `status ${page.status}, expected 404`);
    }
    // http → https and www → the apex domain, each a permanent redirect
    const permanent = (status) => status === 301 || status === 308;
    const redirects = [
      ["http://zrzur.com/download", "https://zrzur.com/download"],
      ["https://www.zrzur.com/download", "https://zrzur.com/download"],
    ];
    for (const [from, to] of redirects) {
      const page = await fetchText(from);
      if (!permanent(page.status) || page.location !== to) fail(from, `${page.status} → ${page.location}, expected 301/308 → ${to}`);
    }
  }
  return { routes: routes.length, failures };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const args = process.argv.slice(2);
  const dist = args[0] === "--dist" ? args[1] : undefined;
  const live = args[0] === "--live" ? args[1]?.replace(/\/$/, "") : undefined;
  if (!dist && !live) {
    console.error("usage: site-check.mjs --dist <dir> | --live <origin>");
    process.exit(2);
  }
  const appUrlSet = Boolean(process.env.VITE_PUBLIC_APP_URL?.trim());
  if (dist && !appUrlSet) console.log("note: VITE_PUBLIC_APP_URL is not set, so the app dialog text is allowed in this build");
  const { routes, failures } = await runChecks({ dist, live, appUrlSet });
  for (const failure of failures) console.error(`FAIL ${failure}`);
  console.log(`site check (${dist ? `dist ${dist}` : live}): ${routes} pages, ${failures.length} failures`);
  process.exit(failures.length ? 1 : 0);
}
