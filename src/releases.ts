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
  label: "dlWindowsSetup" | "dlWindowsZip" | "dlMacArm" | "dlMacIntel" | "dlLinuxDeb" | "dlLinuxZip";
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
export const PRODUCT_VERSION = "26.3.3";

export const RELEASES = {
  // web and backend: the values of the last deploy, shown only when the
  // page cannot read the running service (no JavaScript, service down)
  web: {
    repo: "web",
    version: "26.3.3",
    commit: "1ea072800b2e80014e4bef646fe0a9465ec383b9",
    live: { url: "https://app.zrzur.com/build.json", versionKey: "version" },
  },
  backend: {
    repo: "backend",
    version: "26.3.3",
    commit: "8bffe96aa8145cfa3dc782c24b02378f1ff92542",
    live: { url: "https://api.zrzur.com/", versionKey: "zrzur" },
  },
  desktop: {
    repo: "desktop",
    version: "26.3.3",
    commit: "f18c2a3e22f0909938728b84c1d36dab04cba9c9",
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
    { url: asset("Zrzur-Setup-26.3.3-x64.exe"), sha256: "3f716478dc0d7650807b4ffcffe5dd26759416d616ed7786423a92cdc732ec37", size: 147, label: "dlWindowsSetup" },
    { url: asset("Zrzur-win32-x64-26.3.3.zip"), sha256: "c79d1c95cc98a454b3f16f0082f1ee6ec65a7f788d45bd59f096747d04f10c06", size: 151, label: "dlWindowsZip" },
  ],
  mac: [
    { url: asset("Zrzur-darwin-arm64-26.3.3.zip"), sha256: "6c81e872bf28a3e2731dcff916c486b9331f204c2267b92cdf61c879f9bf77b4", size: 122, label: "dlMacArm" },
    { url: asset("Zrzur-darwin-x64-26.3.3.zip"), sha256: "caa41468caccf003c19a3455988f2a6199f2c02e9fb65b51225932a7b62fb1e0", size: 128, label: "dlMacIntel" },
  ],
  linux: [
    { url: asset("zrzur-desktop_26.3.3_amd64.deb"), sha256: "ab73f4ddf71b51e87ccf45a203a6c7d27a14c614ad3872c04ad616ddb176b700", size: 92, label: "dlLinuxDeb" },
    { url: asset("Zrzur-linux-x64-26.3.3.zip"), sha256: "30a96d385dd75c0e48e6d512bc8e5ccbbf21846d983e836b85008bd5e46b9ee2", size: 118, label: "dlLinuxZip" },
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
