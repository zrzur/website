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
export const PRODUCT_VERSION = "26.5.0";

export const RELEASES = {
  // web and backend: the values of the last deploy, shown only when the
  // page cannot read the running service (no JavaScript, service down)
  web: {
    repo: "web",
    version: "26.5.0",
    commit: "d8a70f0590d4c0231137408c5997657601223b3c",
    live: { url: "https://app.zrzur.com/build.json", versionKey: "version" },
  },
  backend: {
    repo: "backend",
    version: "26.5.0",
    commit: "385c6754f26c780b38cd52733d043f8e1b084994",
    live: { url: "https://api.zrzur.com/", versionKey: "zrzur" },
  },
  desktop: {
    repo: "desktop",
    version: "26.5.0",
    commit: "ca0b693abf3313cf31824430fb260d955a4c90cf",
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
    { url: asset("Zrzur_26.5.0_x64-setup.exe"), sha256: "98aa180834899b2dfdf8510d306cebed0b03f65fbf8b46cce074d250cf35810e", size: 3, label: "dlWindowsSetup" },
    { url: asset("Zrzur_26.5.0_x64_en-US.msi"), sha256: "2710f03b5656c8fbba64a3ae36af23136d35fbe6fe3598291282deab1f905ea3", size: 4, label: "dlWindowsMsi" },
  ],
  mac: [
    { url: asset("Zrzur_26.5.0_aarch64.dmg"), sha256: "ea1d03c8a642f7ac98728274a2796d78a7bbedca9c5acee851dbc8c463960064", size: 4, label: "dlMacArm" },
    { url: asset("Zrzur_26.5.0_x64.dmg"), sha256: "4c69131e41edf458e7f75d904cffa795ed5197e895ba6301afcbe39a4c185833", size: 4, label: "dlMacIntel" },
  ],
  linux: [
    { url: asset("Zrzur_26.5.0_amd64.deb"), sha256: "9618d1bbe020ab87a81953d2209703bef12ff55e89b27bf0209ff1a726c60332", size: 5, label: "dlLinuxDeb" },
    { url: asset("Zrzur_26.5.0_amd64.AppImage"), sha256: "e5da83d535a348c2304cbc978b6cc2dcf4112c84d443b586ef7f2d74272d904b", size: 80, label: "dlLinuxAppImage" },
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
