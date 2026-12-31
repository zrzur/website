/**
 * Fills public/desktop/latest.json (the native app's update feed, served at
 * https://zrzur.com/desktop/latest.json) from a built installer and its
 * minisign signature file. It never sees the secret key: sign first, on the
 * computer that holds it (zrzur-native scripts/sign-update.sh or
 * `minisign -S -t "zrzur-update version=<v> platform=<p> file=<name>"`),
 * then run this with the installer and the .minisig beside it.
 *
 *   node --experimental-strip-types scripts/make-desktop-feed.mjs <installer>
 *       [--sig <installer>.minisig] [--platform windows-x86_64] [--version 27.0.0] [--url https://…]
 *
 * Defaults: the version is PRODUCT_VERSION, the url is the file's download on
 * the release (src/releases.ts), the signature file is <installer>.minisig.
 * It checks the signature against the file and scripts/desktop-update.pub
 * (the key the app trusts), sets this platform's url, sha256 and signature,
 * keeps the other platforms, and prints the SHA-256 and size for src/releases.ts.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
import { pathToFileURL } from "node:url";

import { FEED_PLATFORMS, feedProblems, makeEntry } from "./desktop-feed.mjs";

export const FEED_FILE = new URL("../public/desktop/latest.json", import.meta.url);
export const PUBLIC_KEY_FILE = new URL("./desktop-update.pub", import.meta.url);

function args(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) out[argv[i].slice(2)] = argv[++i];
    else out._.push(argv[i]);
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const a = args(process.argv.slice(2));
  const installer = a._[0];
  if (!installer) {
    console.error("usage: make-desktop-feed.mjs <installer> [--sig <file.minisig>] [--platform windows-x86_64] [--version <v>] [--url <https url>]");
    process.exit(2);
  }
  const { PRODUCT_VERSION, RELEASE_PAGE } = await import("../src/releases.ts");
  const version = a.version ?? PRODUCT_VERSION;
  const platform = a.platform ?? "windows-x86_64";
  if (!FEED_PLATFORMS.includes(platform)) {
    console.error(`unknown platform ${platform}; the app reads ${FEED_PLATFORMS.join(", ")}`);
    process.exit(2);
  }
  const name = basename(installer);
  const url = a.url ?? `${RELEASE_PAGE.replace("/releases/tag/", "/releases/download/")}/${name}`;
  const file = readFileSync(installer);
  const signature = readFileSync(a.sig ?? `${installer}.minisig`, "utf8");
  const publicKey = readFileSync(PUBLIC_KEY_FILE, "utf8");
  let entry;
  try {
    entry = makeEntry({ file, signature, publicKey, version, platform, url });
  } catch (error) {
    console.error(`refused: ${error.message}`);
    process.exit(1);
  }
  const feed = existsSync(FEED_FILE) ? JSON.parse(readFileSync(FEED_FILE, "utf8")) : {};
  mkdirSync(new URL(".", FEED_FILE), { recursive: true });
  feed.version = version;
  feed.platforms = { ...(feed.platforms ?? {}), [platform]: entry };
  writeFileSync(FEED_FILE, `${JSON.stringify(feed, null, 2)}\n`);
  const left = feedProblems(feed, { version, publicKey });
  console.log(`desktop/latest.json: ${platform} -> ${url}`);
  console.log(`for src/releases.ts: sha256 "${entry.sha256}", size ${Math.round(file.length / 1024 / 1024)}`);
  if (left.length) console.log(`still open:\n  ${left.join("\n  ")}`);
}
