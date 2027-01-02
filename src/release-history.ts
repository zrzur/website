/**
 * The release history page (/releases): every version people noticed, newest
 * first. The words are in the language packs (rel<version>: one line, then its
 * points, split by "|"); the full notes and the files are on GitHub Releases.
 * Add a row, and its words in all seven languages, with every release.
 */
export interface ReleaseEntry {
  version: string;
  /** the day it came out */
  date: string;
  words: `rel${number}`;
  /** the blog post that explains it, if there is one */
  post?: string;
  /** the repositories under github.com/zrzur with a release page for it */
  notes: readonly ("native" | "desktop" | "web" | "backend")[];
}

export const RELEASE_HISTORY = [
  { version: "27.2.0", date: "2027-01-02", words: "rel2720", notes: ["native"] },
  { version: "27.1.0", date: "2027-01-01", words: "rel2710", notes: ["native", "web", "backend"] },
  { version: "27.0.4", date: "2026-12-31", words: "rel2704", notes: ["native"] },
  { version: "27.0.3", date: "2026-12-24", words: "rel2703", notes: ["native", "web"] },
  { version: "27.0.2", date: "2026-12-24", words: "rel2702", notes: ["native", "backend"] },
  { version: "27.0.1", date: "2026-12-21", words: "rel2701", notes: ["native"] },
  { version: "27.0.0", date: "2026-12-19", words: "rel2700", post: "zrzur-27", notes: ["native", "web", "backend"] },
  { version: "26.5.0", date: "2026-12-12", words: "rel2650", post: "zrzur-26-5", notes: ["desktop", "web", "backend"] },
  { version: "26.4.0", date: "2026-12-09", words: "rel2640", post: "zrzur-26-4-0", notes: ["desktop"] },
  { version: "26.3.6", date: "2026-12-05", words: "rel2636", notes: ["web", "backend"] },
  { version: "26.3.3", date: "2026-11-29", words: "rel2633", post: "zrzur-26-3-3", notes: ["desktop"] },
  { version: "26.3.0", date: "2026-11-26", words: "rel2630", notes: ["desktop", "web", "backend"] },
  { version: "26.2.0", date: "2026-11-20", words: "rel2620", notes: ["desktop", "web", "backend"] },
  { version: "26.0.0", date: "2026-11-08", words: "rel2600", notes: ["desktop", "web", "backend"] },
] as const satisfies readonly ReleaseEntry[];

export const releaseNotesUrl = (repo: string, version: string) => `https://github.com/zrzur/${repo}/releases/tag/v${version}`;
