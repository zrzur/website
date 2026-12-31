/**
 * The download page may only be published with the real release files: the
 * desktop commit, the SHA-256 and size of every file (src/releases.ts), the
 * owner's screenshot in every slot (src/shots.ts), and a filled, signed
 * update feed for the native app (public/desktop/latest.json, scripts/desktop-feed.mjs).
 * In CI (the publish job sets CI=true) a pending release stops the build;
 * on a computer it only warns, so the page can be drafted and checked.
 *   node --experimental-strip-types scripts/check-release-ready.mjs
 */
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

import { feedProblems } from "./desktop-feed.mjs";

/**
 * Every screenshot slot needs the owner's shot in Arabic and English (and
 * M2 in German, for the phones that show one screen in three languages):
 * a visitor must never see an empty frame with an internal code like "D1".
 */
export function slotProblems(slots, shots) {
  const problems = [];
  for (const id of Object.keys(slots))
    for (const code of id === "m2" ? ["ar", "en", "de"] : ["ar", "en"])
      if (!shots[`${code}-${id}`]) problems.push(`no screenshot ${code}-${id} (src/shots.ts)`);
  return problems;
}

/** What is still missing, as plain lines */
export function releaseProblems(pending, downloads) {
  const problems = [];
  if (pending) problems.push("DESKTOP_RELEASE_PENDING is still true in src/releases.ts");
  for (const file of Object.values(downloads).flat()) {
    if (!/^[0-9a-f]{64}$/.test(file.sha256 ?? "")) problems.push(`${file.url}: no SHA-256`);
    if (!(file.size > 0)) problems.push(`${file.url}: no size`);
  }
  return problems;
}

/**
 * The update feed against the download page: the feed's Windows and Linux
 * entries must name the same files (and, once filled, the same SHA-256).
 */
export function desktopFeedProblems(feed, version, downloads, publicKey) {
  const byLabel = (label) => Object.values(downloads).flat().find((file) => file.label === label);
  const files = {};
  // Linux has no self-update in 27 (.deb and .tar.gz, no AppImage): the feed carries Windows only
  for (const [platform, label] of [["windows-x86_64", "dlWindowsSetup"], ["windows-x86_64-nsis", "dlWindowsSetup"]]) {
    const file = byLabel(label);
    if (file) files[platform] = file;
  }
  return feedProblems(feed, { version, publicKey, files });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { DESKTOP_DOWNLOADS, DESKTOP_RELEASE_PENDING } = await import("../src/releases.ts");
  const { SLOTS, SHOTS } = await import("../src/shots.ts");
  const { PRODUCT_VERSION, RELEASE_DATE, RELEASE_DATE_CONFIRMED, RELEASES } = await import("../src/releases.ts");
  // The feed may be left out (no public/desktop/latest.json) while the installer waits for the
  // update key's signature: the app then finds no update, as before the feed existed. A feed that
  // is there must be complete and signed.
  const feedUrl = new URL("../public/desktop/latest.json", import.meta.url);
  const feed = existsSync(feedUrl) ? JSON.parse(readFileSync(feedUrl, "utf8")) : null;
  const publicKey = readFileSync(new URL("./desktop-update.pub", import.meta.url), "utf8");
  const problems = [
    ...releaseProblems(DESKTOP_RELEASE_PENDING, DESKTOP_DOWNLOADS),
    ...slotProblems(SLOTS, SHOTS),
    ...(feed ? desktopFeedProblems(feed, PRODUCT_VERSION, DESKTOP_DOWNLOADS, publicKey) : []),
    ...(/^0{40}$/.test(RELEASES.desktop.commit) ? ["the desktop (zrzur/native) commit is still the placeholder in src/releases.ts"] : []),
    ...(RELEASE_DATE_CONFIRMED ? [] : [`RELEASE_DATE ${RELEASE_DATE} is not confirmed in src/releases.ts (the release post carries it)`]),
  ];
  if (problems.length && process.env.CI) {
    console.error(`The release is not ready to publish:\n  ${problems.join("\n  ")}`);
    process.exit(1);
  }
  if (problems.length) console.warn(`draft build: the release is not filled in yet (${problems.length} items); CI refuses it`);
}
