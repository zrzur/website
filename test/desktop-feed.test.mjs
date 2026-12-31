// The native app's update feed (public/desktop/latest.json) and the tools that check and fill it.
import assert from "node:assert/strict";
import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { allowedUrl, feedProblems, makeEntry, parseSignature, signatureProblems } from "../scripts/desktop-feed.mjs";
import { desktopFeedProblems } from "../scripts/check-release-ready.mjs";
import { DESKTOP_DOWNLOADS, NATIVE_FILES, PRODUCT_VERSION, RELEASE_DATE } from "../src/releases.ts";
import { readPosts } from "../scripts/blog-files.mjs";

// left out until the installer is signed with the update key (scripts/check-release-ready.mjs)
const feedPath = new URL("../public/desktop/latest.json", import.meta.url);
const feedFile = existsSync(feedPath) ? JSON.parse(readFileSync(feedPath, "utf8")) : null;
const realKey = readFileSync(new URL("../scripts/desktop-update.pub", import.meta.url), "utf8");

/** A minisign key pair and signer, as zrzur-sign / minisign -S make them (prehashed ED) */
function testSigner() {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const raw = Buffer.from(publicKey.export({ format: "jwk" }).x, "base64url");
  const keyId = Buffer.from([1, 2, 3, 4, 5, 6, 7, 8]);
  const pub = `untrusted comment: test key\n${Buffer.concat([Buffer.from("Ed"), keyId, raw]).toString("base64")}\n`;
  const minisig = (file, comment) => {
    const sig = sign(null, createHash("blake2b512").update(file).digest(), privateKey);
    const global = sign(null, Buffer.concat([sig, Buffer.from(comment)]), privateKey);
    return `untrusted comment: test\n${Buffer.concat([Buffer.from("ED"), keyId, sig]).toString("base64")}\ntrusted comment: ${comment}\n${global.toString("base64")}\n`;
  };
  return { pub, minisig };
}

const URL_WIN = DESKTOP_DOWNLOADS.windows[0].url;

test("the feed in the repository has the shape the app reads, and is refused while it holds placeholders", { skip: feedFile ? false : "no feed until the installer is signed" }, () => {
  assert.equal(feedFile.version, PRODUCT_VERSION);
  const entry = feedFile.platforms["windows-x86_64"];
  assert.equal(entry.url, URL_WIN);
  assert.ok(URL_WIN.endsWith(`/${NATIVE_FILES.windowsSetup}`));
  assert.ok(allowedUrl(entry.url));
  const problems = desktopFeedProblems(feedFile, PRODUCT_VERSION, DESKTOP_DOWNLOADS, realKey);
  if (/^[0-9a-f]{64}$/.test(entry.sha256)) assert.deepEqual(problems, []);
  else assert.ok(problems.some((p) => /no SHA-256/.test(p)), problems.join("\n"));
});

test("the copied public key is the one the native app trusts (key id 88617BFF6C0BF480)", () => {
  assert.match(realKey, /88617BFF6C0BF480/);
  const raw = Buffer.from(realKey.trim().split("\n")[1], "base64");
  assert.equal(raw.subarray(2, 10).reverse().toString("hex").toUpperCase(), "88617BFF6C0BF480");
});

test("only https links on zrzur.com or Zrzur's GitHub are allowed, as in the app", () => {
  assert.ok(allowedUrl("https://zrzur.com/desktop/a.exe"));
  assert.ok(allowedUrl("https://cdn.zrzur.com/a.exe"));
  assert.ok(allowedUrl("https://github.com/zrzur/desktop/releases/download/v1/a.exe"));
  for (const bad of ["http://zrzur.com/a.exe", "https://zrzur.com:8443/a.exe", "https://evilzrzur.com/a.exe", "https://github.com/other/a.exe", "https://u:p@zrzur.com/a.exe", "nonsense"])
    assert.ok(!allowedUrl(bad), bad);
});

test("a signature made by the native tool's test key reads the same here (zrzur-native sig.rs vectors)", () => {
  const key = "untrusted comment: Zrzur desktop update key B0F1F6CA80402176\nRWR2IUCAyvbxsKYpCmOfC+/61iObNX+FCA3fSVC9YH8vXVO2THqt/UHn\n";
  const sig = "untrusted comment: signature from Zrzur update key B0F1F6CA80402176\nRUR2IUCAyvbxsEigf4wI4gL2leToNQ6fMhLN1RQ4nv5iGeHB9/UP0Qp3pGjbCi8NCaOJRk+NIo/6vbiT9ibrWV9oDGTGiVXP5QY=\ntrusted comment: zrzur-update version=26.6.0 platform=windows-x86_64 file=setup.exe\nxz4Bka6Pn2cI6uDsVO7sEFx5NlMMMksiSohcpMw6InbOevcb/d8ncXboRqyzSvLAXKEh6sE1M7YYynhc6h/kCg==\n";
  assert.ok(parseSignature(sig));
  assert.ok(parseSignature(Buffer.from(sig).toString("base64")), "the base64 form the feed carries");
  assert.deepEqual(signatureProblems(sig, key, { version: "26.6.0", platform: "windows-x86_64" }), []);
  assert.match(signatureProblems(sig, key, { version: "27.0.0", platform: "windows-x86_64" }).join(), /version=27\.0\.0/);
  assert.match(signatureProblems(sig, key, { version: "26.6.0", platform: "linux-x86_64" }).join(), /platform=linux-x86_64/);
  assert.match(signatureProblems(sig, realKey, { version: "26.6.0", platform: "windows-x86_64" }).join(), /B0F1F6CA80402176, the app trusts 88617BFF6C0BF480/);
  const edited = sig.replace("version=26.6.0", "version=27.0.0");
  assert.match(signatureProblems(edited, key, { version: "27.0.0", platform: "windows-x86_64" }).join(), /trusted comment's signature/);
});

test("an entry is made from an installer and its signature, and a wrong one is refused", () => {
  const { pub, minisig } = testSigner();
  const file = Buffer.from("an installer");
  const comment = `zrzur-update version=${PRODUCT_VERSION} platform=windows-x86_64 file=${NATIVE_FILES.windowsSetup}`;
  const entry = makeEntry({ file, signature: minisig(file, comment), publicKey: pub, version: PRODUCT_VERSION, platform: "windows-x86_64", url: URL_WIN });
  assert.equal(entry.sha256, createHash("sha256").update(file).digest("hex"));
  assert.ok(!entry.signature.includes("\n"), "base64, one line");
  const feed = { version: PRODUCT_VERSION, platforms: { "windows-x86_64": entry } };
  assert.deepEqual(feedProblems(feed, { version: PRODUCT_VERSION, publicKey: pub }), []);
  // the download page and the feed must name the same file and checksum
  const downloads = { windows: [{ url: URL_WIN, sha256: "0".repeat(64), size: 1, label: "dlWindowsSetup" }] };
  assert.match(desktopFeedProblems(feed, PRODUCT_VERSION, downloads, pub).join(), /SHA-256 differs/);
  downloads.windows[0].sha256 = entry.sha256;
  assert.deepEqual(desktopFeedProblems(feed, PRODUCT_VERSION, downloads, pub), []);
  // another file, another version, a host the app refuses
  assert.throws(() => makeEntry({ file: Buffer.from("other"), signature: minisig(file, comment), publicKey: pub, version: PRODUCT_VERSION, platform: "windows-x86_64", url: URL_WIN }), /does not match the file/);
  assert.throws(() => makeEntry({ file, signature: minisig(file, comment), publicKey: pub, version: "99.0.0", platform: "windows-x86_64", url: URL_WIN }), /version=99\.0\.0/);
  assert.throws(() => makeEntry({ file, signature: minisig(file, comment), publicKey: pub, version: PRODUCT_VERSION, platform: "windows-x86_64", url: "https://example.com/a.exe" }), /url must be/);
  // a feed for another version or with an unknown platform is refused
  assert.match(feedProblems({ ...feed, version: "26.5.0" }, { version: PRODUCT_VERSION, publicKey: pub }).join(), /version 26\.5\.0/);
  assert.match(feedProblems({ version: PRODUCT_VERSION, platforms: { "windows-arm": entry } }, { version: PRODUCT_VERSION, publicKey: pub }).join(), /never reads/);
});

test("the 27 release post carries the release day in every language", () => {
  const post = readPosts().find((entry) => entry.slug === "zrzur-27");
  assert.ok(post, "content/blog/zrzur-27");
  assert.equal(post.date, RELEASE_DATE);
  assert.deepEqual(Object.keys(post.text).sort(), ["ar", "de", "en", "es", "fr", "ru", "zh"]);
});
