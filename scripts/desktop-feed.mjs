/**
 * The native desktop app's update feed, served at https://zrzur.com/desktop/latest.json
 * (public/desktop/latest.json). The app reads it as zrzur-native
 * apps/desktop/src/platform/update.rs does:
 *
 *   { "version": "27.0.0",
 *     "platforms": { "windows-x86_64": { "url": "https://…", "sha256": "<64 hex>",
 *                                        "signature": "<the .minisig file in base64>" } } }
 *
 * - `url` must be https on zrzur.com, *.zrzur.com or github.com/zrzur/…, without a port
 *   or a user name;
 * - without a valid `sha256` and signature the app installs nothing and only opens the
 *   download page;
 * - the signature is minisign, prehashed Ed25519 (`ED`, over the file's BLAKE2b-512),
 *   made with the key in scripts/desktop-update.pub (a copy of zrzur-native
 *   apps/desktop/keys/update.pub: replace both together), and its trusted comment names
 *   `version=<v>` and `platform=<p>`.
 *
 * This module checks a feed (scripts/check-release-ready.mjs refuses a CI build while
 * it holds placeholders) and builds an entry (scripts/make-desktop-feed.mjs). It never
 * reads or handles the secret key.
 */
import { createHash, createPublicKey, verify } from "node:crypto";

/** The platforms the native app asks for (update.rs, the Tauri updater's names) */
export const FEED_PLATFORMS = [
  "windows-x86_64",
  "windows-x86_64-nsis",
  "linux-x86_64",
  "linux-aarch64",
  "linux-x86_64-appimage",
  "darwin-aarch64",
  "darwin-x86_64",
  "darwin-universal",
];

/** Larger than any signature file (update.rs MAX_SIG_BYTES is about this) */
const MAX_SIGNATURE = 4096;

/** update.rs `allowed`: https on Zrzur's site or Zrzur's GitHub only */
export function allowedUrl(url) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return false;
  }
  if (u.protocol !== "https:" || u.username || u.password || u.port) return false;
  const host = u.hostname;
  return host === "zrzur.com" || host.endsWith(".zrzur.com") || (host === "github.com" && u.pathname.split("/")[1] === "zrzur");
}

/** A minisign public key file → { keyId, key } (raw 32 bytes) */
export function parsePublicKey(text) {
  const line = text.split(/\r?\n/).map((l) => l.trim()).find((l) => l && !l.startsWith("untrusted comment:"));
  const raw = Buffer.from(line ?? "", "base64");
  if (raw.length !== 42 || raw.subarray(0, 2).toString("latin1") !== "Ed") return null;
  return { keyId: raw.subarray(2, 10), key: raw.subarray(10) };
}

/**
 * A minisign signature, as the .minisig text or that text in base64 (as the feed
 * carries it) → { keyId, sig, trustedComment, global } or null
 */
export function parseSignature(signature) {
  let text = String(signature ?? "").trim();
  if (!text) return null;
  if (!text.includes("\n")) text = Buffer.from(text, "base64").toString("utf8");
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  if (!lines[0]?.startsWith("untrusted comment:")) return null;
  const raw = Buffer.from(lines[1] ?? "", "base64");
  const comment = lines[2]?.startsWith("trusted comment: ") ? lines[2].slice("trusted comment: ".length) : null;
  const global = Buffer.from(lines[3] ?? "", "base64");
  // only prehashed Ed25519 (ED), as the app accepts
  if (raw.length !== 74 || raw.subarray(0, 2).toString("latin1") !== "ED" || comment === null || global.length !== 64) return null;
  return { keyId: raw.subarray(2, 10), sig: raw.subarray(10), trustedComment: comment, global };
}

const ed25519 = (key) => createPublicKey({ key: { kty: "OKP", crv: "Ed25519", x: Buffer.from(key).toString("base64url") }, format: "jwk" });

/**
 * Checks a signature against the public key, and (when `file` is given) against the
 * file itself; the trusted comment must name the version and the platform.
 * @returns {string[]} the problems
 */
export function signatureProblems(signature, publicKeyText, { version, platform, file }) {
  const sig = parseSignature(signature);
  if (!sig) return ["the signature is not a prehashed minisign signature (.minisig)"];
  const pub = parsePublicKey(publicKeyText);
  if (!pub) return ["the public key is unreadable"];
  if (!sig.keyId.equals(pub.keyId)) return [`signed with key ${hexId(sig.keyId)}, the app trusts ${hexId(pub.keyId)}`];
  const key = ed25519(pub.key);
  const problems = [];
  if (!verify(null, Buffer.concat([sig.sig, Buffer.from(sig.trustedComment, "utf8")]), key, sig.global))
    problems.push("the trusted comment's signature does not match");
  if (file && !verify(null, createHash("blake2b512").update(file).digest(), key, sig.sig))
    problems.push("the signature does not match the file");
  const tokens = sig.trustedComment.split(" ");
  if (!tokens.includes(`version=${version}`)) problems.push(`the trusted comment does not name version=${version}: "${sig.trustedComment}"`);
  if (!tokens.includes(`platform=${platform}`)) problems.push(`the trusted comment does not name platform=${platform}: "${sig.trustedComment}"`);
  return problems;
}

/** minisign shows key ids as 16 hex digits, little-endian */
const hexId = (id) => Buffer.from(id).reverse().toString("hex").toUpperCase();

/**
 * What stops the feed from going live.
 * @param {any} feed the parsed latest.json
 * @param {{ version: string, publicKey: string, files?: Record<string, { url: string, sha256: string | null }> }} want
 *   files: per platform, the download the feed must name (from src/releases.ts)
 * @returns {string[]} the problems (empty: ready)
 */
export function feedProblems(feed, { version, publicKey, files = {} }) {
  const problems = [];
  if (!feed || typeof feed !== "object") return ["desktop/latest.json is not a JSON object"];
  if (feed.version !== version) problems.push(`desktop/latest.json: version ${feed.version}, the release is ${version}`);
  const platforms = Object.entries(feed.platforms ?? {});
  if (!platforms.length) problems.push("desktop/latest.json: no platforms");
  for (const [platform, entry] of platforms) {
    const at = `desktop/latest.json ${platform}`;
    if (!FEED_PLATFORMS.includes(platform)) problems.push(`${at}: the app never reads this platform`);
    if (!allowedUrl(entry?.url)) problems.push(`${at}: url must be https on zrzur.com or github.com/zrzur (${entry?.url})`);
    if (!/^[0-9a-f]{64}$/.test(entry?.sha256 ?? "")) problems.push(`${at}: no SHA-256 (placeholder "${entry?.sha256}")`);
    if (!entry?.signature || entry.signature.length > MAX_SIGNATURE) problems.push(`${at}: no signature`);
    else for (const p of signatureProblems(entry.signature, publicKey, { version, platform })) problems.push(`${at}: ${p}`);
    const file = files[platform];
    if (file && entry?.url !== file.url) problems.push(`${at}: url ${entry?.url}, the download page offers ${file.url}`);
    if (file?.sha256 && entry?.sha256 !== file.sha256) problems.push(`${at}: SHA-256 differs from the download page's`);
  }
  return problems;
}

/**
 * One platform's entry, from the installer's bytes and its .minisig text; refuses a
 * signature that does not check out against the file and the public key.
 */
export function makeEntry({ file, signature, publicKey, version, platform, url }) {
  if (!allowedUrl(url)) throw new Error(`url must be https on zrzur.com or github.com/zrzur: ${url}`);
  const problems = signatureProblems(signature, publicKey, { version, platform, file });
  if (problems.length) throw new Error(problems.join("\n"));
  return {
    url,
    sha256: createHash("sha256").update(file).digest("hex"),
    signature: Buffer.from(signature.replace(/\r\n/g, "\n"), "utf8").toString("base64"),
  };
}
