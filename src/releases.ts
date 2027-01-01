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
export const PRODUCT_VERSION = "27.1.0";

export const RELEASES = {
  // web and backend: the values of the last deploy, shown only when the
  // page cannot read the running service (no JavaScript, service down)
  web: {
    repo: "web",
    version: "27.1.0",
    commit: "5cacf3c33c91ba82069ee39e9db236b5dc8a9fbe",
    live: { url: "https://app.zrzur.com/build.json", versionKey: "version" },
  },
  backend: {
    repo: "backend",
    version: "27.1.0",
    commit: "2afbcbdcfede0d5c1e239d9911d5dcc60b7159aa",
    live: { url: "https://api.zrzur.com/", versionKey: "zrzur" },
  },
  // the native app (K51: the only desktop app): the zrzur/native commit the
  // 27.1.0 installers were built from
  desktop: {
    repo: "native",
    version: "27.1.0",
    commit: "250fa5a7ea6878f8066a55bb84cd8426d36141d2",
  },
} as const satisfies Record<ComponentId, Component>;

/**
 * The release day of Zrzur 27 (Maher, K51: 2026-12-19; 27.0.1 to 27.1.0 follow it). The release post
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
  windows: [{ url: asset(NATIVE_FILES.windowsSetup), sha256: "e26c9d2beea247bbbb5099eadc085d17186619c86607c92146e84e49537e9343", size: 49, label: "dlWindowsSetup" }],
  mac: [
    { url: asset(NATIVE_FILES.macArm), sha256: "c22e8c2980e8841417d75b8fdac83d03a803847960940398f44d3972190eb61f", size: 64, label: "dlMacArm" },
    { url: asset(NATIVE_FILES.macIntel), sha256: "56c885bdd929c901bd631e223725991b6d17ad54c021dffea5b16b9b76bfbf20", size: 72, label: "dlMacIntel" },
  ],
  linux: [
    { url: asset(NATIVE_FILES.linuxDeb), sha256: "4c876f2460d04f6a1c3742978933af8145e7e8d98fff903a5130b96b3e85a595", size: 57, label: "dlLinuxDeb" },
    { url: asset(NATIVE_FILES.linuxTar), sha256: "b168e1df8c839e55b2bf2fdbc7be1cc698d4599447202ba2874f1fde0d821034", size: 72, label: "dlLinuxTar" },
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
