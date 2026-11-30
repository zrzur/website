/**
 * Tells the IndexNow search engines (Bing, Yandex, Seznam, Naver and the
 * ones that share with them) every page on zrzur.com, so a new or changed
 * page is read within hours instead of waiting for the next crawl. Google
 * does not take IndexNow; it reads the sitemap from Search Console.
 *
 *   node --experimental-strip-types scripts/indexnow.mjs https://zrzur.com
 *   node --experimental-strip-types scripts/indexnow.mjs https://zrzur.com --dry-run
 *
 * The page list comes from the live sitemap, and the key file must already be
 * live (the engines fetch it to check the key). A failure here never undoes a
 * publish: it is reported and the script exits 0, the next publish tries again.
 */
import { INDEXNOW_KEY } from "../src/search-engines.ts";

const site = (process.argv[2] ?? "https://zrzur.com").replace(/\/$/, "");
const dryRun = process.argv.includes("--dry-run");
const host = new URL(site).host;
const keyLocation = `${site}/${INDEXNOW_KEY}.txt`;

function warn(message) {
  console.log(`::warning::IndexNow: ${message}`);
  process.exit(0);
}

const key = await fetch(keyLocation).then((r) => (r.ok ? r.text() : null), () => null);
if (key?.trim() !== INDEXNOW_KEY) warn(`${keyLocation} does not serve the key; nothing sent`);

const sitemap = await fetch(`${site}/sitemap.xml`).then((r) => (r.ok ? r.text() : null), () => null);
if (!sitemap) warn(`${site}/sitemap.xml could not be read; nothing sent`);
const urls = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>|href="([^"]+)"/g)].map((m) => (m[1] ?? m[2]).trim()))].filter(
  (url) => new URL(url).host === host,
);
if (urls.length === 0) warn("the sitemap lists no pages; nothing sent");

if (dryRun) {
  console.log(`IndexNow (dry run): would send ${urls.length} pages for ${host}, key at ${keyLocation}`);
  process.exit(0);
}

// one request carries up to 10,000 addresses; the site is far below that
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation, urlList: urls.slice(0, 10000) }),
}).catch((error) => warn(`the request failed (${error.message})`));
// 200 = taken, 202 = taken, the key is checked later
if (response.status !== 200 && response.status !== 202) warn(`answered ${response.status} ${await response.text().catch(() => "")}`.trim());
console.log(`IndexNow: sent ${urls.length} pages for ${host} (${response.status})`);
