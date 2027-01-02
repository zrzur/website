/**
 * The release manifest: which version of each Zrzur part runs on zrzur.com,
 * from which commit, and (for the desktop app) which files are offered.
 *
 * One file, read by the download page, the /source page (AGPL section 13:
 * the exact source of what runs), the tests (test/release-manifest.test.mjs)
 * and the post-publish checks (scripts/site-check.mjs, scripts/check-downloads.mjs).
 * The website's own version and commit come from its build (src/buildInfo.ts).
 *
 * Update it with every deploy of web, backend or the desktop installers (the
 * web and backend rows are only a fallback: /source reads the running ones):
 * version = the component's RELEASE.json, commit = the commit the deployed
 * build or image was made from (full 40 characters, pushed to GitHub).
 */

export type ComponentId = "web" | "backend" | "desktop";

export interface DesktopFile {
  /** the file on GitHub Releases (github.com/zrzur/native/releases/tag/v<version>) */
  url: string;
  /** null until the release files are built; a CI build refuses that (scripts/check-release-ready.mjs) */
  sha256: string | null;
  /** size in MiB, as shown on the page; null until the files are built */
  size: number | null;
  /** the label key in the language packs */
  label: "dlWindowsSetup" | "dlMacArm" | "dlMacIntel" | "dlLinuxDeb" | "dlLinuxTar";
}

export interface Component {
  /** the GitHub repository under github.com/zrzur */
  repo: string;
  version: string;
  commit: string;
  /**
   * Where the running service says what it is, read by /source in the
   * visitor's browser and by the live check: a JSON document with the
   * version under `versionKey` and the full commit under `commit`. A part
   * without it (the desktop app is a download, not a service) shows the
   * values above.
   */
  live?: { url: string; versionKey: string };
}

/**
 * The one product version (owner rule ZR-002): the version the site offers,
 * the desktop app's. The web app and the server may run an earlier patch of
 * it (Maher, 2026-12-21: 27.0.1 is a desktop-only release); each row below
 * says what runs, and the live check holds every running part to its row.
 */
export const PRODUCT_VERSION = "27.2.0";

export const RELEASES = {
  // web and backend: the values of the last deploy, shown only when the
  // page cannot read the running service (no JavaScript, service down)
  web: {
    repo: "web",
    version: "27.2.0",
    commit: "d2f7f3145a4ebdb10a05c8e5df82c2cb30a3203c",
    live: { url: "https://app.zrzur.com/build.json", versionKey: "version" },
  },
  backend: {
    repo: "backend",
    version: "27.2.0",
    commit: "1e8e746c57e2d74aa9a75b386f81cb7d15546d05",
    live: { url: "https://api.zrzur.com/", versionKey: "zrzur" },
  },
  // the native app (K51: the only desktop app): the zrzur/native commit the
  // 27.2.0 installers were built from
  desktop: {
    repo: "native",
    version: "27.2.0",
    commit: "b7190b696400229bb19e508ce2317fa7fc4a450f",
  },
} as const satisfies Record<ComponentId, Component>;

/**
 * The release day of Zrzur 27 (Maher, K51: 2026-12-19; 27.0.1 to 27.2.0 follow it). The release post
 * content/blog/zrzur-27/*.md carries the same date (test/desktop-feed.test.mjs checks it).
 */
export const RELEASE_DATE = "2026-12-19";
export const RELEASE_DATE_CONFIRMED: boolean = true;

/**
 * Still to fill in at the release (coordinator): the desktop commit above and
 * the SHA-256 and size of each file below, from SHA256SUMS-<version>.txt on
 * the release (see CHECKSUMS_FILE); then set this to false. While it is true, or a checksum is
 * null, a CI build stops (scripts/check-release-ready.mjs): the page cannot
 * be published without them.
 */
export const DESKTOP_RELEASE_PENDING: boolean = false;

/**
 * Where the desktop files are published (Maher, K50/K51): the native app is the only desktop
 * app, and its installers for Windows, macOS and Linux are assets of the GitHub release
 * v<version> of the public repository zrzur/native. zrzur/desktop (Tauri) has no 27 release.
 */
export const DESKTOP_RELEASE_REPO = "native";
/** The desktop release on GitHub */
export const RELEASE_PAGE = `https://github.com/zrzur/${DESKTOP_RELEASE_REPO}/releases/tag/v${PRODUCT_VERSION}`;
/**
 * The checksum list beside the files on the release. The native build writes one
 * SHA256SUMS.txt per platform (Windows, Linux, each Mac), which cannot share one name on
 * a GitHub release: the coordinator joins them into this one file
 * (`cat <each platform>/SHA256SUMS.txt > SHA256SUMS-<version>.txt`, one "<sha256>  <file>" line each)
 * and uploads only it.
 */
export const CHECKSUMS_FILE = `SHA256SUMS-${PRODUCT_VERSION}.txt`;
const asset = (name: string) => `https://github.com/zrzur/${DESKTOP_RELEASE_REPO}/releases/download/v${PRODUCT_VERSION}/${name}`;

/**
 * The native app's file names, exactly as its build scripts write them
 * (zrzur-native: packaging/build-windows.ps1, scripts/build.sh, docs/BUILDING.md "Where the outputs land").
 * Windows: one per-user NSIS installer that also moves an existing 26.5 install over.
 * macOS: one disk image per processor, `Zrzur-<version>-macos-<arch>` with arch from `uname -m`
 * on the build Mac (arm64 for Apple silicon, x86_64 for Intel); ad-hoc signed, not notarised.
 * Linux: the .deb (Debian 13, Ubuntu 24.04 and later) and the .tar.gz for other systems. No
 * AppImage: the native-build workflow has no appimagetool, so it makes none (and Linux has no
 * self-update in 27: the feed carries Windows only).
 */
export const NATIVE_FILES = {
  windowsSetup: `Zrzur-${PRODUCT_VERSION}-native-windows-x64-setup.exe`,
  macArm: `Zrzur-${PRODUCT_VERSION}-macos-arm64.dmg`,
  macIntel: `Zrzur-${PRODUCT_VERSION}-macos-x86_64.dmg`,
  linuxDeb: `zrzur_${PRODUCT_VERSION}_amd64.deb`,
  linuxTar: `zrzur-${PRODUCT_VERSION}-linux-x86_64.tar.gz`,
} as const;

/** macOS gets the native app too (K51); nothing comes from the Tauri app any more */
export const MAC_FROM_TAURI = false;

// At the release (coordinator, proposal 0051 B10): fill in the desktop commit above, the SHA-256
// and size of each file from the release's checksum list, then set DESKTOP_RELEASE_PENDING false.
/** The desktop files on GitHub Releases, per system, named as the release names them */
export const DESKTOP_DOWNLOADS = {
  windows: [{ url: asset(NATIVE_FILES.windowsSetup), sha256: "c1c7887924452c0cd5e54aa174583c5d82e7421a85aba14b87bf672103073685", size: 49, label: "dlWindowsSetup" }],
  mac: [
    { url: asset(NATIVE_FILES.macArm), sha256: "bf104c2f111c88c105be321e0654058effad548eed32713e559691db1c3772ca", size: 65, label: "dlMacArm" },
    { url: asset(NATIVE_FILES.macIntel), sha256: "9d0e7ac5938baf36725a1bd4a3db233052fec8144bd67de4b5b84ede40a31594", size: 72, label: "dlMacIntel" },
  ],
  linux: [
    { url: asset(NATIVE_FILES.linuxDeb), sha256: "21a7deaa8c1a144dc0d568778d60f835c167d2b25ae822ea92b3b41c3af15108", size: 57, label: "dlLinuxDeb" },
    { url: asset(NATIVE_FILES.linuxTar), sha256: "7823ce1674a6a7a6ff74223123292e545a4baac1cf74d0b5f488af2413c5a065", size: 73, label: "dlLinuxTar" },
  ],
} as const satisfies Record<string, readonly DesktopFile[]>;

/** "26.1.0-beta.3" → "26.1.0 Beta 3", "26.1.0" → "26.1.0" */
export function displayVersion(version: string): string {
  const match = version.match(/^(\d+\.\d+\.\d+)(?:-(alpha|beta|rc)\.(\d+))?$/);
  if (!match) return version;
  const [, base, stage, number] = match;
  if (!stage) return base;
  const name = stage === "rc" ? "RC" : stage[0].toUpperCase() + stage.slice(1);
  return `${base} ${name} ${number}`;
}

const ORG = "https://github.com/zrzur";
/** The browsable source of one commit */
export const treeUrl = (repo: string, commit: string) => `${ORG}/${repo}/tree/${commit}`;
/** A download of exactly that source */
export const archiveUrl = (repo: string, commit: string) => `${ORG}/${repo}/archive/${commit}.tar.gz`;
