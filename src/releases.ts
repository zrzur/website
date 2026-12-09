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
  /** the file on GitHub Releases (github.com/zrzur/desktop/releases/tag/v<version>) */
  url: string;
  /** null until the release files are built; a CI build refuses that (scripts/check-release-ready.mjs) */
  sha256: string | null;
  /** size in MiB, as shown on the page; null until the files are built */
  size: number | null;
  /** the label key in the language packs */
  label: "dlWindowsSetup" | "dlWindowsMsi" | "dlMacArm" | "dlMacIntel" | "dlLinuxDeb" | "dlLinuxAppImage";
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
 * The one product version (owner rule ZR-002): the desktop app, the web app
 * and the server name the same version. The live check fails when a running
 * part says otherwise.
 */
export const PRODUCT_VERSION = "26.4.0";

export const RELEASES = {
  // web and backend: the values of the last deploy, shown only when the
  // page cannot read the running service (no JavaScript, service down)
  web: {
    repo: "web",
    version: "26.4.0",
    commit: "7489462a84f9be85f0fe512cd49f0c33014c4e49",
    live: { url: "https://app.zrzur.com/build.json", versionKey: "version" },
  },
  backend: {
    repo: "backend",
    version: "26.4.0",
    commit: "7e50c401f8bda129a00dc1708f90a6298c87e836",
    live: { url: "https://api.zrzur.com/", versionKey: "zrzur" },
  },
  desktop: {
    repo: "desktop",
    version: "26.4.0",
    commit: "09535bbd842f7a42e26e3766694dfbff6717e42f",
  },
} as const satisfies Record<ComponentId, Component>;

/**
 * Still to fill in at the release (coordinator): the desktop commit above and
 * the SHA-256 and size of each file below, from SHA256SUMS-<version>.txt on
 * the release; then set this to false. While it is true, or a checksum is
 * null, a CI build stops (scripts/check-release-ready.mjs): the page cannot
 * be published without them.
 */
export const DESKTOP_RELEASE_PENDING: boolean = false;

/** The desktop release on GitHub */
export const RELEASE_PAGE = `https://github.com/zrzur/desktop/releases/tag/v${PRODUCT_VERSION}`;
/** The checksum list beside the files on the release */
export const CHECKSUMS_FILE = `SHA256SUMS-${PRODUCT_VERSION}.txt`;
const asset = (name: string) => `https://github.com/zrzur/desktop/releases/download/v${PRODUCT_VERSION}/${name}`;

/** The desktop files on GitHub Releases, per system, named as the release names them */
export const DESKTOP_DOWNLOADS = {
  windows: [
    { url: asset("Zrzur_26.4.0_x64-setup.exe"), sha256: "fe353ef2631acb3f2307d31241c907664c511a8db5289b7effca1b810224b129", size: 3, label: "dlWindowsSetup" },
    { url: asset("Zrzur_26.4.0_x64_en-US.msi"), sha256: "77bd5bfb9503cf40e14cb9dddd854cacfa169303f56198e92c3bf88c38c1433d", size: 4, label: "dlWindowsMsi" },
  ],
  mac: [
    { url: asset("Zrzur_26.4.0_aarch64.dmg"), sha256: "e11620b3e68ed810b4060920603ee45343dc2d1a10ca17faabb6a7b7ded906c4", size: 3, label: "dlMacArm" },
    { url: asset("Zrzur_26.4.0_x64.dmg"), sha256: "8a5a5cf94555397e253e0c578a1f14fdc50f9b4c26e74206825c4502e99f5638", size: 4, label: "dlMacIntel" },
  ],
  linux: [
    { url: asset("Zrzur_26.4.0_amd64.deb"), sha256: "347a9a7120d407232865d0131e59c3863e3b511ba21ae2cf0827c23cd74709f2", size: 4, label: "dlLinuxDeb" },
    { url: asset("Zrzur_26.4.0_amd64.AppImage"), sha256: "b54bf11bdd68688d8e2d21c59bc2ea2a31fa885c46937915e0bb5509809e191d", size: 79, label: "dlLinuxAppImage" },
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
