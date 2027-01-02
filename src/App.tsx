import {
  For,
  Match,
  Show,
  Suspense,
  Switch,
  batch,
  createEffect,
  createSignal,
  lazy,
  onCleanup,
  onMount,
  type JSX,
} from "solid-js";
import { Portal } from "solid-js/web";
import type { Label, Pack } from "./content";
import type { Flock } from "./flock";
import { loadPack, type FaqPage } from "./strings";
import { canonicalUrl, resolveAppUrl, resolvePreviewUrl, validateSupportUrl } from "./config";
import {
  LOCALES,
  directionOf,
  localizedPath,
  saveLanguage,
  splitLocale,
  tagOf,
  type Language,
} from "./i18n";
import { legalFooterLinks, legalSlugs } from "./legal-nav";
import { LiveChat, LiveCommands, LiveEvent, LiveVoice } from "./home-live";
import { Icon, Brand as SystemMark } from "./icon";
import { hasPost, loadPosts, type Post } from "./blog";
import { canonicalLanguage, metaDescription, metaTitle, pageLanguages } from "./seo";
import { DEFAULT_SIZES, EMPTY_SIZE, HERO_SIZES, PHONE_SIZES, SHOTS, SLOTS, shotFiles, shotFor, type SlotId } from "./shots";
import { loadReportText } from "./report-text";
import { plain, type Block, type Inline } from "./blog-md";
import { CHECKSUMS_FILE, DESKTOP_DOWNLOADS, RELEASES, RELEASE_PAGE, displayVersion } from "./releases";
import { RELEASE_HISTORY, releaseNotesUrl, type ReleaseEntry } from "./release-history";

/**
 * The desktop app on zrzur.com, for each system: version, files and
 * checksums come from the release manifest (src/releases.ts). The files are
 * not in this repository: they are put on the server beside the site
 * (`downloads/`), and each checksum is shown so people can check what they got.
 */
const DESKTOP_VERSION = displayVersion(RELEASES.desktop.version);
type DesktopSystem = keyof typeof DESKTOP_DOWNLOADS;
/** The visitor's own system, read once from the browser (Windows when unsure) */
function visitorSystem(): DesktopSystem {
  const agent = typeof navigator === "undefined" ? "" : navigator.userAgent;
  if (/Mac OS X|Macintosh/.test(agent) && !/iPhone|iPad/.test(agent)) return "mac";
  if (/Linux|X11/.test(agent) && !/Android/.test(agent)) return "linux";
  return "windows";
}

export type Page =
  | "home"
  | "features"
  | "project"
  | "download"
  | "guide"
  | "support"
  | "selfhost"
  | "developers"
  | "brand"
  | "releases"
  | "blog"
  | "legal"
  | "report"
  | "404";
/** The post slug a /blog/<slug> path names, undefined for the list, null for no such post */
const slugForPath = (path: string) => {
  const slug = path.replace(/\/$/, "").split("/")[2];
  if (!slug) return undefined;
  return hasPost(slug) ? slug : null;
};
export const pageForPath = (path: string): Page => {
  if (
    path === "/legal" ||
    legalSlugs.some((slug) => path === `/legal/${slug}`)
  )
    return "legal";
  if (/^\/blog(\/[a-z0-9-]+)?\/?$/.test(path) && slugForPath(path) !== null) return "blog";
  const clean = path.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  return (
    (
      {
        "/": "home",
        "/index": "home",
        "/features": "features",
        "/project": "project",
        "/about": "project",
        "/download": "download",
        "/guide": "guide",
        "/support": "support",
        "/selfhost": "selfhost",
        "/developers": "developers",
        "/brand": "brand",
        "/releases": "releases",
        "/report": "report",
      } as Record<string, Page>
    )[clean] || "404"
  );
};

// the long legal texts and the report form load only on their own pages
const LegalPage = lazy(() => import("./legal-page"));
const ReportPage = lazy(() => import("./report"));
/**
 * The code (and for the report form, the words) of a page that loads apart
 * from the first bundle: fetched before the page is drawn, so the page can
 * take the prerendered HTML over as it is, with no blank moment.
 */
export const preparePage = (page: Page, language: Language): Promise<unknown> =>
  page === "legal"
    ? LegalPage.preload()
    : page === "report"
      ? Promise.all([ReportPage.preload(), loadReportText(language)])
      : Promise.resolve();

/** The pages where the flock flies; legal and report pages stay quiet */
/** An own server, from nothing to running (the guide in zrzur/self-hosted) */
const SELFHOST_LINES = [
  "git clone https://github.com/zrzur/self-hosted.git",
  "cd self-hosted",
  "./generate_config.sh your.domain",
  "docker compose up -d",
] as const;
const FLOCK_PAGES: readonly Page[] = ["home", "features", "project", "guide", "download", "support", "selfhost", "developers", "brand", "blog", "404"];

/**
 * What you can do in Zrzur, in four groups of three: each group is one panel
 * with its own real screen (src/shots.ts), so there is no row of identical cards.
 */
const GROUPS = [
  { id: "talk", title: "groupTalkTitle", body: "groupTalkBody", items: ["fServers", "fDms", "fVoice"], slot: "d1" },
  { id: "run", title: "groupRunTitle", body: "groupRunBody", items: ["fRoles", "fEvents", "fTournaments", "fTeams", "fApplications", "fBots"], slot: "d8" },
  { id: "find", title: "groupFindTitle", body: "groupFindBody", items: ["fDiscover", "fJoin", "fImport"], slot: "d4" },
  { id: "yours", title: "groupYoursTitle", body: "groupYoursBody", items: ["fDesigns", "fSaved", "fSaveData"], slot: "d5" },
] as const satisfies readonly { id: string; title: Label; body: Label; items: readonly Label[]; slot: SlotId }[];
/**
 * About how wide the longest unbreakable word of a headline is, in em of the
 * bold headline font: Latin and Cyrillic letters ~0.62 em, Arabic ~0.5 em,
 * Chinese characters 1 em each but each may start a new line.
 */
export function longestWord(text: string): number {
  const width = (word: string) =>
    [...word].reduce((sum, c) => sum + (/[؀-ۿݐ-ݿ]/.test(c) ? 0.5 : 0.62), 0);
  const words = text.split(/\s+|(?=[　-鿿＀-￯])|(?<=[　-鿿＀-￯])/u).filter(Boolean);
  return Math.round(Math.max(1, ...words.map((word) => (/[　-鿿＀-￯]/.test(word) ? 1 : width(word)))) * 100) / 100;
}

/** "n minutes" in Arabic, with the noun agreeing with the number */
export function arabicMinutes(n: number, shown = String(n)): string {
  if (n === 1) return "دقيقة واحدة";
  if (n === 2) return "دقيقتان";
  const rest = n % 100;
  return rest >= 3 && rest <= 10 ? `${shown} دقائق` : `${shown} دقيقة`;
}

/** The two posts of the 26.2.0 launch */
const FEATURES_POST = "/blog/everything-in-zrzur";
const FAMILIAR_POST = "/blog/why-it-looks-familiar";
const GITHUB = "https://github.com/zrzur";
/** The project's front page: what it is, pictures, and the one command */
const GITHUB_HOME = `${GITHUB}/zrzur`;
/** The public repositories of the GitHub organization (its README, 2026-11-30) */
const REPOS = [
  { name: "backend", what: "hpRepoBackend", lang: "Rust" },
  { name: "web", what: "hpRepoWeb", lang: "Solid.js" },
  { name: "native", what: "hpRepoDesktop", lang: "Rust" },
  { name: "sdk-js", what: "hpRepoSdk", lang: "TypeScript" },
  { name: "self-hosted", what: "hpRepoSelf", lang: "Docker" },
  { name: "website", what: "hpRepoSite", lang: "Solid.js" },
] as const satisfies readonly { name: string; what: Label; lang: string }[];

/** The self-hosting stack (github.com/zrzur/self-hosted, docs/self-hosting.md on main) */
const SELF_HOSTED = `${GITHUB}/self-hosted`;
const SELF_HOSTED_GUIDE = `${SELF_HOSTED}/blob/main/docs/self-hosting.md`;
/** The commands as the self-hosting guide gives them; a command reads the same in every language */
const SELFHOST_START = `git clone https://github.com/zrzur/self-hosted.git
cd self-hosted
./generate_config.sh chat.example.com
docker compose pull
docker compose up -d`;
const SELFHOST_UPDATE = `git pull
docker compose pull
docker compose up -d`;
/** What a self-hosted server shows at a glance: a fact that needs no translation, and its line */
const SELFHOST_FACTS = [
  { value: "AGPL-3.0", body: "shFact1" },
  { value: "Docker", body: "shFact2" },
  { value: "HTTPS", body: "shFact3" },
  { value: "LiveKit", body: "shFact4" },
] as const satisfies readonly { value: string; body: Label }[];
/** Your own server next to zrzur.com, row by row (self-hosted compose.yml and guide, 2026-12) */
const SELFHOST_ROWS = ["shCmpAddress", "shCmpRuns", "shCmpData", "shCmpJoin", "shCmpUpdates", "shCmpExtras"] as const satisfies readonly Label[];
/** The bot SDK (github.com/zrzur/sdk-js, README on main) */
const SDK = `${GITHUB}/sdk-js`;
const DEVELOPER_PORTAL = "https://developers.zrzur.com";
const SDK_INSTALL = "npm install @zrzur/sdk";
/** The README's first bot: /ping answers Pong! */
const SDK_EXAMPLE = `import { Client, Events, GatewayIntentBits } from "@zrzur/sdk/bot";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on(Events.ClientReady, (readyClient) => {
  console.log(\`Logged in as \${readyClient.user.tag}!\`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === "ping") {
    await interaction.reply("Pong!");
  }
});

client.login(process.env.ZRZUR_BOT_TOKEN);`;
/** Zrzur Voice, the light voice app (github.com/zrzur/voice) */
const VOICE_RELEASES = `${GITHUB}/voice/releases/latest`;
/** Zrzur's own Ko-fi page (the GitHub organization's profile, the privacy policy) */
const KOFI_URL = "https://ko-fi.com/zrzur";
/**
 * Where money support goes (owner decision K20: links only, no payment
 * provider yet): Ko-fi unless the build sets another address
 * (.env.example); the sponsor button only when its address is set
 */
const SUPPORT_LINKS = [
  { url: validateSupportUrl(import.meta.env.VITE_SUPPORT_URL) ?? KOFI_URL, label: "spMoneyOnce" },
  { url: validateSupportUrl(import.meta.env.VITE_SUPPORT_SPONSORS_URL), label: "spMoneySponsors" },
] as const satisfies readonly { url: string | null; label: Label }[];

/**
 * The site. main.tsx hands it the words of the first language (already
 * loaded); another language's words load when the visitor picks it.
 */
export default function App(props: { language: Language; pack: Pack; posts: Post[] }) {
  const { language: urlLanguage, path } = splitLocale(location.pathname);
  const page = pageForPath(path);
  const slug = page === "blog" ? slugForPath(path) : undefined;
  // the first values only: later ones come through the setters below
  const [language, setLanguageSignal] = createSignal<Language>(props.language);
  const [pack, setPack] = createSignal<Pack>(props.pack);
  const [posts, setPosts] = createSignal<Post[]>(props.posts);
  const post = () => (slug ? posts().find((entry) => entry.slug === slug) : undefined);
  /** Words and posts of a language, then the page switches to it in one step */
  // only the newest request may change the page: a slow language that
  // arrives after the visitor picked another one is dropped
  let latest = 0;
  async function switchTo(next: Language): Promise<boolean> {
    const ticket = ++latest;
    try {
      const [words, list] = await Promise.all([loadPack(next), page === "blog" ? loadPosts(next) : Promise.resolve(posts())]);
      if (ticket !== latest) return false;
      batch(() => {
        setPack(words);
        setPosts(list);
        setLanguageSignal(next);
      });
      return true;
    } catch {
      // the words did not arrive: the page stays as it is, in its language
      return false;
    }
  }
  // a visitor whose browser prefers another language gets that page's own address
  if (!urlLanguage && language() !== "en" && page !== "404")
    history.replaceState(null, "", localizedPath(path, language()) + location.search + location.hash);

  // dark as at build time, so the page takes the prerendered nodes over as
  // they are; the visitor's theme (set by theme.js) right after
  const [theme] = createSignal<"dark">("dark");
  const [menuOpen, setMenuOpen] = createSignal(false);
  const [scrolled, setScrolled] = createSignal(false);
  // only drawn while there is no app address (ZR-004): a build with
  // VITE_PUBLIC_APP_URL ships no "not switched on yet" text
  let dialog: HTMLDialogElement | undefined;
  let flockCanvas: HTMLCanvasElement | undefined;
  let flock: Flock | undefined;
  const t = (key: Label) => pack().labels[key];
  /** A site path in the current language */
  const href = (target: string) => localizedPath(target, language());
  /** Where the app and Discover open for a host */
  const linksFor = (host: string) => {
    const app = resolveAppUrl(host, import.meta.env.VITE_PUBLIC_APP_URL);
    return { app, discover: resolvePreviewUrl(host, import.meta.env.VITE_PUBLIC_DISCOVER_URL) ?? (app ? new URL("discover", app).href : null) };
  };
  // first as on zrzur.com, the host the page was rendered for at build time,
  // so the page takes over the prerendered HTML as it is; then for this host
  const [links, setLinks] = createSignal(linksFor("zrzur.com"));
  onMount(() => setLinks(linksFor(location.hostname)));
  const appUrl = () => links().app;
  const discoverUrl = () => links().discover;
  const SUPPORT_MAIL = "mailto:support@zrzur.com";

  async function setLanguage(next: Language) {
    if (next === language()) return;
    if (!(await switchTo(next))) return;
    saveLanguage(next);
    history.pushState(null, "", localizedPath(path, next) + location.search + location.hash);
  }

  const nav = [
    { page: "features", href: "/features", label: "features" },
    { page: "project", href: "/project", label: "project" },
    { page: "guide", href: "/guide", label: "help" },
    { page: "download", href: "/download", label: "navDownload" },
    { page: "blog", href: "/blog", label: "blog" },
    { page: "support", href: "/support", label: "navSupport" },
  ] as const;

  // language, direction, titles, canonical and alternates for every page
  createEffect(() => {
    const code = language();
    saveLanguage(code);
    const root = document.documentElement;
    root.lang = tagOf(code);
    root.dir = directionOf(code);
    const title =
      page === "legal"
        ? t("legalTitle")
        : page === "report"
          ? t("reportTitle")
        : page === "blog"
          ? (post()?.text.title ?? t("seoBlogTitle"))
          : t(({ features: "seoFeaturesTitle", project: "seoProjectTitle", download: "seoDownloadTitle", guide: "seoGuideTitle", support: "seoSupportTitle", selfhost: "seoSelfhostTitle", developers: "seoDevelopersTitle", brand: "seoBrandTitle", releases: "seoReleasesTitle", "404": "notFound" } as const)[page as "features"]);
    // the same title and description as the prerendered page (src/seo.ts)
    document.title = page === "home" ? t("seoHomeTitle") : metaTitle(title, t("brand"), code);
    const description = metaDescription(
      page === "report"
        ? t("reportIntro")
        : page === "blog"
          ? (post()?.text.summary ?? t("seoBlogBody"))
          : t(({ home: "seoHomeBody", features: "seoFeaturesBody", project: "seoProjectBody", download: "seoDownloadBody", guide: "seoGuideBody", support: "seoSupportBody", selfhost: "seoSelfhostBody", developers: "seoDevelopersBody", brand: "seoBrandBody", releases: "seoReleasesBody", "404": "notFoundBody", legal: "legalIntro" } as const)[page as "home"]),
      code,
    );
    const meta = (selector: string, value: string) =>
      document.querySelector(selector)?.setAttribute("content", value);
    meta('meta[name="description"]', description);
    meta('meta[property="og:title"]', document.title);
    meta('meta[property="og:description"]', description);
    meta('meta[property="og:url"]', canonicalUrl(localizedPath(path, canonicalLanguage(path, code))));
    // one canonical URL per page and language, plus its alternates
    // the prerendered page brought its own canonical and alternates: after a
    // language switch they would name the old language, so they go too
    document
      .querySelectorAll('link[data-seo], link[rel="canonical"], link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());
    if (page !== "404") {
      const add = (rel: string, url: string, hreflang?: string) => {
        const link = document.createElement("link");
        link.rel = rel;
        link.href = url;
        if (hreflang) link.hreflang = hreflang;
        link.dataset.seo = "";
        document.head.append(link);
      };
      // a policy shown in English here points at the English page (src/seo.ts)
      add("canonical", canonicalUrl(localizedPath(path, canonicalLanguage(path, code))));
      for (const locale of LOCALES.filter((entry) => pageLanguages(path).includes(entry.code)))
        add("alternate", canonicalUrl(localizedPath(path, locale.code)), locale.tag);
      add("alternate", canonicalUrl(path), "x-default");
    }
  });
  createEffect(() => {
    // dark only, in the app's colours (owner, 2026-11-30); an old saved
    // "light" choice is forgotten
    document.documentElement.dataset.theme = theme();
    try {
      localStorage.removeItem("zrzur-site-theme");
    } catch {
      /* optional */
    }
  });
  // back and forward between languages
  onMount(() => {
    const popped = () => void switchTo(splitLocale(location.pathname).language ?? "en");
    window.addEventListener("popstate", popped);
    onCleanup(() => window.removeEventListener("popstate", popped));
  });
  // the flock comes after the first paint and never holds the page back
  onMount(() => {
    // on a phone the flock would fly over the words, so it stays home (owner, 2026-11-30)
    if (!flockCanvas || matchMedia("(max-width: 720px)").matches) return;
    const start = () =>
      void import("./flock").then(({ startFlock }) => {
        flock = startFlock(flockCanvas!);
        flockCanvas!.dataset.ready = "";
      });
    if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 600 });
    else setTimeout(start, 200);
    onCleanup(() => flock?.destroy());
  });
  createEffect(() => {
    language();
    theme();
    queueMicrotask(() => flock?.refresh());
  });
  // entrance motion: parts rise in once as they enter; skipped without script
  // or with reduced motion, so nothing is ever hidden for those visitors
  onMount(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const parts = document.querySelectorAll<HTMLElement>("[data-rise]");
    // whole numbers count up from zero once, as their part comes in; the page
    // itself holds the final number, so without script it simply shows it
    const countUp = (part: HTMLElement) =>
      part.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const start = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - start) / 900);
          el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            countUp(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    // what is already on screen stays as the prerendered page showed it: only
    // the parts below rise in as the visitor scrolls to them
    const watch = (part: HTMLElement) => {
      if (part.getBoundingClientRect().top < innerHeight) part.classList.add("is-in");
      else observer.observe(part);
    };
    parts.forEach(watch);
    // parts that arrive later (the legal pages and the report form load on their own)
    // rise the same way, never stay hidden
    new MutationObserver((records) => {
      for (const record of records)
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-rise]:not(.is-in)")) watch(node);
          node.querySelectorAll<HTMLElement>("[data-rise]:not(.is-in)").forEach(watch);
        });
    }).observe(document.body, { childList: true, subtree: true });
    // a jump (an anchor link, the End key) can pass a part without it ever crossing
    // the line: anything at or above the bottom of the screen is shown, never left hidden
    let queued = false;
    const sweep = () => {
      queued = false;
      document.querySelectorAll<HTMLElement>("[data-rise]:not(.is-in)").forEach((part) => {
        if (part.getBoundingClientRect().top < innerHeight) {
          part.classList.add("is-in");
          observer.unobserve(part);
        }
      });
    };
    addEventListener("scroll", () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(sweep);
      }
    }, { passive: true });
    document.documentElement.classList.add("rise-ready");
  });
  onMount(() => {
    const update = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", update, { passive: true });
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", escape);
    update();
    onCleanup(() => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    });
  });
  // the mobile menu locks the page behind it while open
  createEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen());
  });

  /** The word goes to the sky; on a phone the sky may have scrolled away, so go there */
  function say(text: string) {
    flock?.say(text);
    if ((document.querySelector(".hero-stage")?.getBoundingClientRect().top ?? 0) < 0)
      window.scrollTo({ top: 0 });
  }
  function openAvailability() {
    dialog?.showModal();
  }
  function AppAction(props: { class?: string; arrow?: boolean; label?: Label }) {
    const cls = () => `button ${props.class || "button-primary"}`;
    const text = () => t(props.label ?? "open");
    return (
      <Show
        when={appUrl()}
        fallback={
          <button type="button" class={cls()} onClick={openAvailability}>
            {text()}
            {props.arrow !== false && <Icon name="arrow" class="directional" />}
          </button>
        }
      >
        <a class={cls()} href={appUrl()!} target="_blank" rel="noopener noreferrer">
          {text()}
          {props.arrow !== false && <Icon name="arrow" class="directional" />}
        </a>
      </Show>
    );
  }
  /** The logo (controller face A): white on dark, ink on light (CSS mask of logo.svg) */
  function Brand(props: { footer?: boolean }) {
    return (
      <a
        class={`brand ${props.footer ? "brand-footer" : ""}`}
        href={href("/")}
        aria-label={`${t("brand")} — ${t("home")}`}
      >
        <span class="brand-symbol" aria-hidden="true" />
        <span>{t("brand")}</span>
      </a>
    );
  }
  /** A design-system menu instead of a native select: keyboard, Escape and outside click */
  function LanguageMenu(props: { id: string; up?: boolean }) {
    const [open, setOpen] = createSignal(false);
    const [focus, setFocus] = createSignal(0);
    let root!: HTMLDivElement;
    let button!: HTMLButtonElement;
    let list: HTMLDivElement | undefined;
    const current = () => LOCALES.find((locale) => locale.code === language())!;
    /**
     * The list lives in <body>, not in the header or footer: the footer cuts
     * off whatever leaves its box, which hid the first languages. It goes
     * where it fits whole: above the footer's button, below the header's,
     * the other way when there is more room there.
     */
    function place() {
      if (!list) return;
      const gap = 8;
      const edge = 8;
      const at = button.getBoundingClientRect();
      if (props.up) list.style.width = `${at.width}px`;
      list.style.maxHeight = "";
      const height = list.offsetHeight;
      const width = list.offsetWidth;
      const above = at.top - gap - edge;
      const below = window.innerHeight - at.bottom - gap - edge;
      const up = props.up ? above >= height || above > below : below < height && above > below;
      const room = Math.max(up ? above : below, 132);
      if (height > room) list.style.maxHeight = `${room}px`;
      const shown = Math.min(height, room);
      const rtl = document.documentElement.dir === "rtl";
      // the footer's list starts with its button, the header's ends with it
      const fromStart = !!props.up !== rtl;
      const left = fromStart ? at.left : at.right - width;
      list.style.left = `${Math.max(edge, Math.min(left, window.innerWidth - width - edge)) + window.scrollX}px`;
      list.style.top = `${(up ? at.top - gap - shown : at.bottom + gap) + window.scrollY}px`;
    }
    function show() {
      setFocus(LOCALES.findIndex((locale) => locale.code === language()));
      setOpen(true);
      queueMicrotask(() => {
        place();
        list?.focus({ preventScroll: true });
      });
    }
    function hide(returnFocus = true) {
      setOpen(false);
      if (returnFocus) button.focus();
    }
    function choose(code: Language) {
      setLanguage(code);
      hide();
    }
    function keys(event: KeyboardEvent) {
      const last = LOCALES.length - 1;
      const moves: Record<string, number> = {
        ArrowDown: (focus() + 1) % LOCALES.length,
        ArrowUp: (focus() + last) % LOCALES.length,
        Home: 0,
        End: last,
      };
      if (event.key in moves) {
        event.preventDefault();
        setFocus(moves[event.key]);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        choose(LOCALES[focus()].code);
      } else if (event.key === "Escape") {
        event.stopPropagation();
        hide();
      } else if (event.key === "Tab") hide(false);
    }
    onMount(() => {
      const outside = (event: PointerEvent) => {
        const target = event.target as Node;
        if (open() && !root.contains(target) && !list?.contains(target)) hide(false);
      };
      const moved = () => open() && place();
      window.addEventListener("resize", moved);
      // the header stays in place while the page scrolls under it
      window.addEventListener("scroll", moved, { passive: true });
      onCleanup(() => {
        window.removeEventListener("resize", moved);
        window.removeEventListener("scroll", moved);
      });
      document.addEventListener("pointerdown", outside);
      onCleanup(() => document.removeEventListener("pointerdown", outside));
    });
    return (
      <div class="language-menu" ref={root}>
        <button
          ref={button}
          type="button"
          class="language-button"
          aria-haspopup="listbox"
          aria-expanded={open()}
          aria-controls={`${props.id}-list`}
          aria-label={`${t("language")}: ${current().name}`}
          onClick={() => (open() ? hide() : show())}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              show();
            }
          }}
        >
          <Icon name="globe" />
          <span lang={current().tag}>{current().name}</span>
        </button>
        <Show when={open()}>
          <Portal>
          <div
            ref={list}
            id={`${props.id}-list`}
            class="language-list"
            role="listbox"
            tabindex="-1"
            aria-label={t("language")}
            aria-activedescendant={`${props.id}-${LOCALES[focus()].code}`}
            onKeyDown={keys}
          >
            <For each={LOCALES}>
              {(locale, index) => (
                <div
                  id={`${props.id}-${locale.code}`}
                  role="option"
                  aria-selected={locale.code === language()}
                  classList={{ "language-option": true, "is-focus": focus() === index() }}
                  lang={locale.tag}
                  dir={locale.dir}
                  onPointerEnter={() => {
                    setFocus(index());
                    // the words start loading before the click lands
                    loadPack(locale.code).catch(() => {
                      /* the click tries again */
                    });
                  }}
                  onClick={() => choose(locale.code)}
                >
                  {locale.name}
                  <Show when={locale.code === language()}>
                    <Icon name="check" />
                  </Show>
                </div>
              )}
            </For>
          </div>
          </Portal>
        </Show>
      </div>
    );
  }
  function FAQ(props: { of?: FaqPage }) {
    return (
      <div class="faq-list">
        <For each={props.of ? pack().pageFaqs[props.of] : pack().faqs}>
          {(item, index) => (
            <details open={index() === 0} data-rise>
              <summary>
                <span>{item.question}</span>
                <Icon name="chevron" class="faq-sign" />
              </summary>
              <p>{item.answer}</p>
              <Show when={item.more}>
                {(more) => (
                  <a class="text-link faq-more" href={href(more().path)}>
                    {t(more().label)}
                    <Icon name="arrow" class="directional" />
                  </a>
                )}
              </Show>
            </details>
          )}
        </For>
      </div>
    );
  }
  /**
   * One app screen: the owner's screenshot for this slot (src/shots.ts), or
   * until it exists a marked empty frame of the same size. Only the home
   * page's first picture loads at once; the rest load as they come near.
   */
  function Slot(props: { id: SlotId; hero?: boolean; in?: "ar" | "en" | "de" }) {
    const slot = SLOTS[props.id];
    const wanted = () => props.in ?? language();
    const found = () => shotFor(SHOTS, props.id, wanted(), !!props.in);
    const sizes = () => (props.hero ? HERO_SIZES : slot.phone ? PHONE_SIZES : DEFAULT_SIZES);
    const empty = slot.phone ? EMPTY_SIZE.phone : EMPTY_SIZE.desktop;
    return (
      <figure
        classList={{ "product-shot": true, "phone-shot": slot.phone, "shot-empty": !found(), "shot-rtl": found()?.language === "ar" }}
        data-slot={props.id}
        // the frame takes the shot's own ratio, so it is shown whole and never jumps
        style={found() ? { "aspect-ratio": `${found()!.entry.w} / ${found()!.entry.h}` } : undefined}
      >
        <Show
          when={found()}
          fallback={
            <div class="shot-placeholder" role="img" aria-label={t(slot.alt)} style={{ "aspect-ratio": `${empty.w} / ${empty.h}` }}>
              <span class="shot-placeholder-id" dir="ltr">{props.id.toUpperCase()}</span>
              <span class="shot-placeholder-note">{slot.note[language() === "ar" ? "ar" : "en"]}</span>
              <Show when={props.in}>{(code) => <span class="shot-placeholder-note" lang={code()}>{LOCALES.find((l) => l.code === code())!.name}</span>}</Show>
            </div>
          }
        >
          {(shot) => {
            const files = () => shotFiles(props.id, shot().language, shot().entry, sizes());
            return (
              <picture>
                <source type="image/avif" srcset={files().avif} sizes={files().sizes} />
                <source type="image/webp" srcset={files().webp} sizes={files().sizes} />
                <img
                  src={files().src}
                  alt={t(slot.alt)}
                  width={files().width}
                  height={files().height}
                  loading={props.hero ? "eager" : "lazy"}
                  fetchpriority={props.hero ? "high" : undefined}
                  decoding="async"
                />
              </picture>
            );
          }}
        </Show>
      </figure>
    );
  }
  /** The end of a page: one line and the two ways in, the same as on the home page */
  function CTA() {
    return (
      <div class="hp">
        <section class="hp-part hp-end" aria-labelledby="closing-title">
          <div class="hp-wrap hp-end-inner">
            <h2 id="closing-title">{t("hpEndTitle")}</h2>
            <p>{t("hpEndBody")}</p>
            <div class="hp-actions">
              <AppAction arrow={false} />
              <a class="hp-quiet" href={href("/download")}>
                {t("hpOrDownload")}
                <Icon name="arrow" class="directional" />
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }
  /** A short list of what a service does: a name and one line each */
  function Points(props: { items: Label[]; class: string; body?: (key: Label) => Label }) {
    const body = (key: Label) => (props.body ? props.body(key) : (`${key}Body` as Label));
    return (
      <dl class={props.class}>
        <For each={props.items}>
          {(key) => (
            <div>
              <dt>{t(key)}</dt>
              <dd>{t(body(key))}</dd>
            </div>
          )}
        </For>
      </dl>
    );
  }
  /** One service in its own large panel: the words on one side, the real screen on the other */
  function Chapter(props: { id: string; title: string; body: string; points?: Label[]; after?: JSX.Element; phone?: boolean; children: JSX.Element }) {
    return (
      <section class="home-screen" id={props.id} aria-labelledby={`${props.id}-title`}>
        {/* the words in their box at the start side, the picture large and free beside it:
            in Arabic the box is on the right and the picture on the left, in English the reverse */}
        <div classList={{ "home-row": true, "home-with-phone": !!props.phone }} data-rise>
          <div class="home-copy home-card">
            <h2 id={`${props.id}-title`}>{props.title}</h2>
            <p>{props.body}</p>
            <Show when={props.points}>{(points) => <Points class="home-points" items={points()} />}</Show>
            {props.after}
          </div>
          <div classList={{ "home-media": true, "home-phone-frame": !!props.phone }}>{props.children}</div>
        </div>
      </section>
    );
  }
  /** The four groups of what you can do, each a panel with its screen; the sides take turns */
  function Groups() {
    return (
      <For each={GROUPS}>
        {(group) =>
          <Chapter id={group.id} title={t(group.title)} body={t(group.body)} points={[...group.items]}>
            <Slot id={group.slot} />
          </Chapter>
        }
      </For>
    );
  }
  /** Groups without a screen: a grid of tiles, each with its icon, title and one line */
  const TILE_GROUPS = [
    { id: "more", title: "grpMoreTitle", body: "grpMoreBody", items: [["fForums", "threads"], ["fStickers", "sticker"], ["fScheduled", "schedule"], ["fSoundboard", "volume"], ["fStage", "mic"], ["fBackgrounds", "camera"]] },
    { id: "safe", title: "grpSafeTitle", body: "grpSafeBody", items: [["fE2ee", "lock"], ["fAtRest", "dbLock"], ["fPasskeys", "fingerprint"], ["fInbox", "inbox"], ["fPrivate", "userLock"], ["fNoAds", "viewOff"]] },
  ] as const;
  function TileGroups() {
    return (
      <For each={TILE_GROUPS}>
        {(group) => (
          <section class="container ft-tiles" id={group.id} aria-labelledby={`${group.id}-title`}>
            <header class="ft-tiles-head" data-rise>
              <h2 id={`${group.id}-title`}>{t(group.title)}</h2>
              <p>{t(group.body)}</p>
            </header>
            <ul class="ft-tiles-grid" data-rise>
              <For each={group.items}>
                {([key, icon]) => (
                  <li>
                    <h3><span class="ft-tile-icon"><Icon name={icon} /></span>{t(key)}</h3>
                    <p>{t(`${key}Body` as Label)}</p>
                  </li>
                )}
              </For>
            </ul>
          </section>
        )}
      </For>
    );
  }
  /** A figure's caption: its number in the page, then what it shows */
  function Caption(props: { n: number; text: Label }) {
    return (
      <figcaption class="hp-cap">
        <span class="hp-cap-n">{t("hpFig")} {props.n}</span>
        <span>{t(props.text)}</span>
      </figcaption>
    );
  }
  /** The words of a heading, each behind its own line, so they can come up one by one */
  const Words = (p: { text: string }) => (
    <For each={p.text.split(" ")}>{(word, i) => <>{i() ? " " : ""}<span class="mw"><span style={{ "--i": i() }}>{word}</span></span></>}</For>
  );
  /** A paragraph that lights up word by word while it is read */
  const Read = (p: { text: string }) => {
    const words = () => p.text.split(" ");
    return (
      <p class="hp-read" data-scrub=".88 .5" style={{ "--of": words().length }}>
        <For each={words()}>{(word, i) => <>{i() ? " " : ""}<span class="rw" style={{ "--i": i() }}>{word}</span></>}</For>
      </p>
    );
  };
  function Home() {
    let home!: HTMLDivElement;
    onMount(() => {
      let stop: (() => void) | undefined;
      let gone = false;
      void import("./motion").then(({ startMotion }) => {
        if (!gone) stop = startMotion(home);
      });
      onCleanup(() => {
        gone = true;
        stop?.();
      });
    });
    /** One feature in its own large rounded stage, in that part of the app's colour */
    const Stage = (p: { id: string; tone: "mint" | "pink" | "blue" | "violet"; flip?: boolean; title: Label; body: Label[]; extra?: JSX.Element; children?: JSX.Element; n: number }) => (
      <section class={`hp-wrap hp-stage hp-feature hp-tone-${p.tone}`} classList={{ "hp-flip": !!p.flip, "hp-feature-words-only": !p.children }} id={p.id} aria-labelledby={`${p.id}-title`} data-cover style={{ "--n": p.n }}>
        <div class="hp-feature-words">
          <h2 id={`${p.id}-title`} data-rise data-words-in><Words text={t(p.title)} /></h2>
          <For each={p.body}>{(key) => <p>{t(key)}</p>}</For>
          {p.extra}
        </div>
        <Show when={p.children}>
          <div class="hp-feature-media" data-scrub="1 .3" data-tilt="3">{p.children}</div>
        </Show>
      </section>
    );
    return (
      <div class="hp" ref={home}>
        {/* the first screen: one large stage in the Discover colours, the words
            centred, the app rising out of its lower edge */}
        <section class="hp-hero" aria-labelledby="hero-title">
          <div class="hp-wrap hp-stage hp-hero-stage">
            <div class="hp-hero-top" data-scrub="out">
              {/* on a computer the flock writes the name on the end side; on a phone it stays home */}
              <div class="flock-stage hero-stage hp-flock" data-flock="word" data-words={t("flockName")} aria-hidden="true" />
              {/* the name opens the main heading, so search engines read "Zrzur" (and "زرزور") in it */}
              <h1 id="hero-title">
                <Words text={t("hpTitle")} />
              </h1>
              <p class="hp-lede">{t("hpBody")}</p>
              <div class="hp-actions">
                <AppAction arrow={false} />
                <a class="button hp-button-raised" href={href("/download")}>
                  <Icon name="download" />
                  {t("downloadApp")}
                </a>
              </div>
            </div>
            <div class="hp-window" id="tour">
              <div class="hp-window-shot" data-scrub="1 .16" data-tilt="2">
                <Slot id="d1" hero />
              </div>
            </div>
            {/* on a phone, the app as it looks on a phone */}
            <div class="hp-phone-only hp-phone-hero" data-scrub="1 .2">
              <Slot id="m2" />
            </div>
          </div>
        </section>

        {/* the four things you do, as a moving raspberry band */}
        <div class="hp-band" aria-hidden="true">
          <div class="hp-band-row" data-run="1">
            <For each={[0, 1, 2, 3]}>
              {() => (
                <div class="hp-band-run">
                  <For each={["band1", "band2", "band3", "band4"] as const}>
                    {(word) => <span>{t(word)}</span>}
                  </For>
                </div>
              )}
            </For>
          </div>
        </div>

        {/* how it works, in three steps; the line under each fills in turn as the part comes in */}
        <section class="hp-part zx-how" id="how" aria-labelledby="how-title">
          <div class="hp-wrap">
            <h2 id="how-title" class="hp-center-title" data-rise data-words-in><Words text={t("hpHowTitle")} /></h2>
            <ol class="zx-track" data-rise data-scrub=".8 .3" data-steps>
              <For each={[[1, "globe"], [2, "users"], [3, "headphones"]] as const}>
                {([n, icon]) => (
                  <li class="zx-node">
                    <Icon name={icon} class="zx-icon" />
                    <h3>{t(`hpHow${n}T` as Label)}</h3>
                    <p>{t(`hpHow${n}B` as Label)}</p>
                  </li>
                )}
              </For>
            </ol>
          </div>
        </section>

        {/* the features, each in its own stage */}
        <div class="hp-part hp-features">
          <Stage n={0} id="talk" tone="mint" title="hpVoiceTitle" body={["hpVoiceBody"]}>
            <LiveVoice t={t} />
          </Stage>
          <Stage n={1} id="write" tone="blue" flip title="hqWriteTitle" body={["hqWriteBody", "hqWriteNote"]}>
            <LiveChat t={t} tag={tagOf(language())} />
          </Stage>
          <Stage
            n={2}
            id="run"
            tone="pink"
            title="hpEventsTitle"
            body={["hpEventsBody"]}
            extra={
              <div class="hp-feature-note">
                <h3>{t("hpRunTitle")}</h3>
                <p>{t("hpRunBody")}</p>
              </div>
            }
          >
            <LiveEvent t={t} tag={tagOf(language())} />
          </Stage>
          <Stage n={3} id="find" tone="blue" flip title="hpFindTitle" body={["hpFindBody", "hpDiscoverBody"]}>
            <div class="hp-desk-only"><Slot id="d4" /></div>
            <div class="hp-phone-only hp-phone-fig"><Slot id="m4" /></div>
          </Stage>
          <Stage n={4} id="yours" tone="violet" title="hpYoursTitle" body={["hpYoursBody"]}>
            <Slot id="d5" />
          </Stage>
          <Stage
            n={5}
            id="own-server"
            tone="mint"
            flip
            title="hqOwnTitle"
            body={["hqOwnBody", "hqOwnNeeds"]}
            extra={
              <a class="text-link" href={href("/selfhost")}>
                {t("hqOwnGuide")}
                <Icon name="arrow" class="directional" />
              </a>
            }
          >
            <LiveCommands t={t} lines={SELFHOST_LINES} />
          </Stage>
        </div>

        {/* why people move: six short promises */}
        <section class="hp-part hp-why" id="why" aria-labelledby="why-title">
          <div class="hp-wrap">
            <h2 id="why-title" class="hp-center-title" data-rise data-words-in><Words text={t("hpWhyTitle")} /></h2>
            <div class="zx-why" data-rise>
              <article class="zx-why-lead" data-tilt="4">
                <h3>{t("hpWhy1T")}</h3>
                <p>{t("hpWhy1B")}</p>
              </article>
              <For each={[[2, "languages"], [3, "shield"], [4, "code"], [5, "users"], [6, "monitor"]] as const}>
                {([n, icon]) => (
                  <article class="zx-why-item" data-tilt="5">
                    <Icon name={icon} class="zx-icon" />
                    <h3>{t(`hpWhy${n}T` as Label)}</h3>
                    <p>{t(`hpWhy${n}B` as Label)}</p>
                    <Show when={n === 6}>
                      <p class="zx-platforms" dir="ltr">
                        <For each={[["Web", null], ["Windows", "windows"], ["macOS", "apple"], ["Linux", "linux"], ["iPhone", "apple"], ["Android", "android"]] as const}>
                          {([name, mark]) => (
                            <span>
                              {mark ? <SystemMark name={mark} /> : <Icon name="globe" />}
                              {name}
                            </span>
                          )}
                        </For>
                        <a class="text-link" href={href("/download")} dir="auto">
                          {t("navDownload")}
                          <Icon name="arrow" class="directional" />
                        </a>
                      </p>
                    </Show>
                  </article>
                )}
              </For>
            </div>
            <p class="hp-why-more">
              <span>{t("hpFamiliar")}</span>
              <a class="text-link" href={href(FAMILIAR_POST)}>
                {t("familiarLink")}
                <Icon name="arrow" class="directional" />
              </a>
            </p>
          </div>
        </section>

        {/* every feature in one moving row, as the chips of the list below; still when motion is reduced */}
        <div class="hp-marquee" aria-hidden="true">
          <For each={[0, 1]}>
            {(row) => (
              <div classList={{ "hp-marquee-row": true, "hp-marquee-back": row === 1 }} data-run={row === 1 ? "-1" : "1"}>
                <For each={[0, 1]}>
                  {() => (
                    <div class="hp-marquee-run">
                      <For each={(row === 0 ? [1, 2, 3, 4] : [5, 6, 7, 8]).flatMap((n) => t(`hpIx${n}L` as Label).split("|"))}>
                        {(item) => <span dir="auto">{item}</span>}
                      </For>
                    </div>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>

        {/* every feature, grouped as in the app */}
        <section class="hp-part hp-ix" id="everything" aria-labelledby="everything-title">
          <div class="hp-wrap">
            <div class="hp-head">
              <h2 id="everything-title" data-rise data-words-in><Words text={t("hpIxTitle")} /></h2>
              <p>{t("hpIxBody")}</p>
            </div>
            {/* six parts of the app, one short line each, quick to read */}
            <div class="hp-ix-grid" data-rise>
              <For each={[1, 2, 3, 4, 5, 6] as const}>
                {(n) => (
                  <section class="hp-ix-item">
                    <Icon name={(["hash", "headphones", "users", "shield", "palette", "code"] as const)[n - 1]} class="zx-icon" />
                    <h3>{t(`hpIx${n}T` as Label)}</h3>
                    <p>{t(`hpIx${n}S` as Label)}</p>
                  </section>
                )}
              </For>
            </div>
            <p class="hp-all">
              <a class="text-link" href={href(FEATURES_POST)}>
                {t("featuresAll")}
                <Icon name="arrow" class="directional" />
              </a>
            </p>
          </div>
        </section>

        {/* Arabic written by people: the claim, then the same screen in three languages */}
        <section class="hp-part hp-lang" id="languages" aria-labelledby="languages-title">
          <div class="hp-wrap hp-lang-grid">
            <div class="hp-lang-words">
              <p class="zx-seven" data-rise>
                <strong dir="ltr" data-count="7">7</strong>
                <span>{t("hpStat2")}</span>
              </p>
              <h2 id="languages-title" data-rise data-words-in><Words text={t("hpLangTitle")} /></h2>
              <p>{t("hpLangBody")}</p>
              <div class="flock-stage hp-greet" data-flock="word" data-words="أهلًا|Hello|Hallo|Bonjour|Hola|Привет|你好" aria-hidden="true" />
              {/* on a phone, where the flock stays home, the greeting changes by itself */}
              <div class="hp-hello" aria-hidden="true">
                <span>أهلًا</span>
                <span lang="en">Hello</span>
                <span lang="de">Hallo</span>
              </div>
            </div>
            <div class="hp-lang-phones" data-scrub="1 .3" tabindex="0" role="group" aria-labelledby="languages-title">
              <For each={(["ar", "en", "de"] as const).slice().sort((a, b) => Number(b === language()) - Number(a === language()))}>
                {(code) => <Slot id="m2" in={code} />}
              </For>
            </div>
          </div>
        </section>

        {/* who makes it, in a few honest lines */}
        <section class="hp-part hp-who" id="open-source" aria-labelledby="open-title">
          <div class="hp-wrap hp-who-inner">
            <h2 id="open-title" data-rise data-words-in><Words text={t("hpWhoTitle")} /></h2>
            {/* his day on one line: work, school, and what is left is Zrzur's */}
            <figure class="zx-day" data-rise aria-label={t("hpDayLabel")}>
              <figcaption>{t("hpDayLabel")}</figcaption>
              <div class="zx-day-bar">
                <span class="zx-day-seg zx-day-work" style={{ "--from": 6, "--to": 17 }}><b>{t("hpDayWork")}</b></span>
                <span class="zx-day-seg zx-day-school" style={{ "--from": 17, "--to": 22 }}><b>{t("hpDaySchool")}</b></span>
                <span class="zx-day-seg zx-day-zrzur" style={{ "--from": 22, "--to": 22.5 }}><b>{t("hpDayZrzur")}</b></span>
                <span class="zx-day-seg zx-day-sleep" style={{ "--from": 23, "--to": 24 }}><b>{t("hpDaySleep")}</b></span>
              </div>
              <ol class="zx-day-hours" aria-hidden="true">
                <For each={[6, 17, 22, 23]}>{(h) => <li style={{ "--at": h }}>{`${String(h).padStart(2, "0")}:00`}</li>}</For>
              </ol>
              <p class="zx-day-off">{t("hpDayOff")}</p>
            </figure>
            <div class="hp-who-text">
              {/* one story, one paragraph, like a page of a book */}
              {/* one idea a paragraph, so the story reads easily; the licence and the
                  upstream credit live on the project and source pages */}
              <Read text={t("hpWhoLead")} />
              <Read text={t("hpWhoCost")} />
              <Read text={t("hpWhoPromise")} />
              <p class="hp-links">
                <a class="text-link" href={href("/support")}>
                  {t("hpKofi")}
                  <Icon name="arrow" class="directional" />
                </a>
                <a class="text-link" href={href("/source")}>
                  {t("homeOpenSource")}
                  <Icon name="arrow" class="directional" />
                </a>
                <a class="text-link" href={GITHUB_HOME} target="_blank" rel="noopener noreferrer">
                  {t("openGithub")}
                  <Icon name="arrowDiagonal" class="directional" />
                </a>
                <a class="text-link" href={href("/project#volunteers")}>
                  {t("volunteerMore")}
                  <Icon name="arrow" class="directional" />
                </a>
              </p>
            </div>
          </div>
        </section>

        <section class="hp-part hp-faq" id="faq" aria-labelledby="faq-title">
          <div class="hp-wrap hp-faq-grid">
            <h2 id="faq-title" data-rise data-words-in><Words text={t("hpFaqTitle")} /></h2>
            <FAQ />
          </div>
        </section>

      </div>
    );
  }
  /** Heading of an inner page: the title on one side, the flock's shape on the other */
  function PageHeading(props: { title: Label; body: Label; words?: string }) {
    return (
      // the same band as the legal pages: one heading style across the site
      <header class="pg-band">
        <div class="page-heading container">
          <div>
            <h1>{t(props.title)}</h1>
            <p>{t(props.body)}</p>
          </div>
          <div class="flock-stage heading-stage" data-flock="word" data-words={props.words} aria-hidden="true" />
        </div>
      </header>
    );
  }
  function Mission() {
    return (
      <div class="mission-grid">
        <For each={["Communication", "Language", "Development"] as const}>
          {(part) => (
            <article data-rise>
              <h3>{t(`pillar${part}` as Label)}</h3>
              <p>{t(`pillar${part}Body` as Label)}</p>
            </article>
          )}
        </For>
      </div>
    );
  }
  /** Every feature, in the four groups, then the profile, the phone and the long post */
  function Features() {
    return (
      <>
        <PageHeading title="featuresTitle" body="featuresBody" words="#" />
        <Groups />
        <TileGroups />
        <Chapter id="profile" title={t("profileTitle")} body={t("profileBody")}>
          <div class="shot-pair">
            <Slot id="d6" />
            <Slot id="d7" />
          </div>
        </Chapter>
        <section class="home-screen" id="phone" aria-labelledby="phone-title">
          <div class="container languages-grid">
            <div class="languages-copy" data-rise>
              <h2 id="phone-title">{t("phoneTitle")}</h2>
              <p>{t("phoneBody")}</p>
            </div>
            <div class="languages-phones" data-rise tabindex="0" role="group" aria-labelledby="phone-title">
              <For each={["m1", "m3", "m4", "m5", "m6"] as const}>{(id) => <Slot id={id} />}</For>
            </div>
          </div>
        </section>
        <div class="container home-all">
          <a class="text-link" href={href(FEATURES_POST)}>
            {t("featuresAll")}
            <Icon name="arrow" class="directional" />
          </a>
        </div>
        <section class="hp-part hp-faq" id="faq" aria-labelledby="faq-title">
          <div class="hp-wrap hp-faq-grid">
            <h2 id="faq-title" data-rise>{t("hpFaqTitle")}</h2>
            <FAQ of="features" />
          </div>
        </section>
        <CTA />
      </>
    );
  }
  function Project() {
    return (
      <>
        <PageHeading title="projectTitle" body="projectBody" words={t("flockName")} />
        <section class="container project-story">
          <h2 data-rise>{t("projectQuote")}</h2>
          <div class="project-prose" data-rise>
            <p>{t("projectP1")}</p>
            <p>{t("projectP2")}</p>
            <p>{t("projectP3")}</p>
          </div>
        </section>
        {/* the app itself, large, between the story and the reasons */}
        <section class="container project-shot" data-rise>
          <Slot id="d2" />
        </section>
        {/* why Zrzur and not another chat app: each point leads to its own page (26.5) */}
        <Part id="why-zrzur" title="abWhyTitle" body="abWhyBody">
          <Cards
            items={[
              { title: "ab1T", body: "ab1B", link: { href: "/blog/zrzur-27", label: "ab1L" } },
              { title: "ab2T", body: "ab2B", link: { href: "/source", label: "homeOpenSource" } },
              { title: "ab3T", body: "ab3B" },
              { title: "ab4T", body: "ab4B", link: { href: VOICE_RELEASES, label: "ab4L", external: true } },
              { title: "ab5T", body: "ab5B", link: { href: "/selfhost", label: "navSelfhost" } },
              { title: "ab6T", body: "ab6B", link: { href: "/developers", label: "navDevelopers" } },
              { title: "ab7T", body: "ab7B", link: { href: "/support", label: "supportUs" } },
            ]}
          />
        </Part>
        <section class="container">
          <Mission />
        </section>
        <section class="container license-section" id="source">
          <div data-rise>
            <h2>{t("licensesTitle")}</h2>
            <p>{t("licensesBody")}</p>
            <p class="fine-print">{t("storyNote")}</p>
          </div>
          <nav class="license-links" aria-label={t("licences")} data-rise>
            <a href={href("/source")}>
              {t("source")}
              <Icon name="arrow" class="directional" />
            </a>
            <a href={href("/legal")}>
              {t("licences")}
              <Icon name="arrow" class="directional" />
            </a>
            <a href={href("/third-party-notices")}>
              {t("thirdParty")}
              <Icon name="arrow" class="directional" />
            </a>
          </nav>
        </section>
        {/* the repositories, as the GitHub organization lists them (moved here from the home page, owner 2026-11-30) */}
        <section class="container project-repos" aria-labelledby="repos-title">
          <div class="hp-repos" data-rise>
            <h2 id="repos-title">{t("hpRepos")}</h2>
            <ul>
              <For each={REPOS}>
                {(repo) => (
                  <li>
                    <a href={`${GITHUB}/${repo.name}`} target="_blank" rel="noopener noreferrer">
                      <span class="hp-repo-name" dir="ltr">{repo.name}</span>
                      <span class="hp-repo-what">{t(repo.what)}</span>
                      <span class="hp-repo-lang" dir="ltr">{repo.lang}</span>
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </div>
        </section>
        {/* who builds it: volunteers, what that means, how to help, and a request for patience */}
        <section class="container volunteer-section" id="volunteers" aria-labelledby="volunteers-title">
          <h2 id="volunteers-title" data-rise>{t("volunteerTitle")}</h2>
          <div class="volunteer-prose" data-rise>
            <p>{t("volunteerBody")}</p>
            <p class="volunteer-means">{t("volunteerMeans")}</p>
            <ul class="volunteer-list">
              <li>{t("volunteerPoint1")}</li>
              <li>{t("volunteerPoint2")}</li>
              <li>{t("volunteerPoint3")}</li>
            </ul>
            <p>{t("volunteerHelp")}</p>
            <p>
              <a class="text-link" href={GITHUB_HOME} target="_blank" rel="noopener noreferrer">
                {t("openGithub")}
                <Icon name="arrowDiagonal" class="directional" />
              </a>
            </p>
            <p>{t("volunteerRespect")}</p>
          </div>
        </section>
        <section class="container feedback-section">
          <div data-rise>
            <h2>{t("projectFeedbackTitle")}</h2>
            <p>{t("projectFeedbackBody")}</p>
          </div>
          <a class="button button-primary" href={SUPPORT_MAIL}>
            {t("writeToUs")}
            <Icon name="arrow" class="directional" />
          </a>
        </section>
        <CTA />
      </>
    );
  }
  /**
   * The desktop app for Windows, macOS and Linux from GitHub Releases, in one
   * frame: a row per system (the visitor's own first), what the first-start
   * warning means, how to check a file, and the browser beside it.
   */
  function Download() {
    // Windows as at build time, then the visitor's own system
    const [yours, setYours] = createSignal<DesktopSystem>("windows");
    onMount(() => setYours(visitorSystem()));
    const systems = [
      { id: "windows", name: "Windows", meta: "dlWindowsMeta", how: "dlWindowsHow" },
      { id: "mac", name: "macOS", meta: "dlMacMeta", how: "dlMacHow" },
      { id: "linux", name: "Linux", meta: "dlLinuxMeta", how: "dlLinuxHow" },
    ] as const;
    // the order stays fixed (no jump after the page loads); the visitor's own system is marked
    const size = (mb: number | null) => (mb ? t("dlSize").replace("{size}", String(mb)) : null);
    const checks = () => t("dlChecksums").split("SHA256SUMS-{version}.txt");
    return (
      <>
        <PageHeading title="downloadTitle" body="downloadBody" words={t("flockName")} />
        <section class="container download-systems" aria-label={t("navDownload")}>
          <For each={systems}>
            {(system) => (
              <article classList={{ "download-card": true, "is-yours": system.id === yours() }} id={system.id} data-rise>
                <Show when={system.id === yours()}>
                  <p class="download-yours">{t("dlYours")}</p>
                </Show>
                <h2 dir="ltr" class="download-os">
                  <SystemMark name={system.id === "mac" ? "apple" : system.id} />
                  {system.name}
                </h2>
                <p class="download-meta">{t(system.meta)}</p>
                <div class="download-buttons">
                  <For each={DESKTOP_DOWNLOADS[system.id]}>
                    {(file, index) => (
                      <a
                        classList={{ button: true, "button-primary": system.id === yours() && index() === 0, "button-soft": !(system.id === yours() && index() === 0) }}
                        href={file.url}
                        rel="noopener"
                      >
                        <Icon name="download" />
                        <span>{t(file.label)}</span>
                        <Show when={size(file.size)}>{(text) => <span class="download-size">{text()}</span>}</Show>
                      </a>
                    )}
                  </For>
                </div>
                {/* a command reads left to right inside any language, so it never mixes with Arabic text */}
                <details class="download-first">
                  <summary>{t("dlFirstRun")}</summary>
                <p class="download-how">
                  <For each={t(system.how).replace(/[\u200e\u200f]/g, "").split(/(sudo apt install \S+?\.deb|chmod \+x [^\s)\u2069]+)/)}>
                    {(part, index) => (index() % 2 ? <code dir="ltr">{part}</code> : part)}
                  </For>
                </p>
                </details>
                {/* each file's checksum, once the release has them */}
                <Show when={DESKTOP_DOWNLOADS[system.id].every((file) => file.sha256)}>
                  <details class="download-check">
                    <summary>{t("downloadCheck")}</summary>
                    <For each={DESKTOP_DOWNLOADS[system.id]}>
                      {(file) => (
                        <p>
                          <span dir="ltr">{file.url.split("/").pop()}</span>
                          <code dir="ltr">{file.sha256}</code>
                        </p>
                      )}
                    </For>
                  </details>
                </Show>
              </article>
            )}
          </For>
        </section>
        <section class="container download-notes">
          <div data-rise>
            <h2>{t("dlUnsignedTitle")}</h2>
            <p>{t("dlUnsignedBody")}</p>
          </div>
          <div data-rise>
            <p class="download-version">
              {t("dlVersion").split("{version}")[0]}
              <span dir="ltr">{DESKTOP_VERSION}</span>
              {t("dlVersion").split("{version}")[1]}
            </p>
            <p>
              {checks()[0]}
              <code dir="ltr">{CHECKSUMS_FILE}</code>
              {checks()[1]}
            </p>
            <a class="text-link" href={RELEASE_PAGE} target="_blank" rel="noopener noreferrer">
              {t("dlRelease")}
              <Icon name="arrowDiagonal" class="directional" />
            </a>
          </div>
        </section>
        <section class="container download-web">
          <div class="download-browser" data-rise>
            <div>
              <h2 dir="ltr" class="download-os">
                <Icon name="globe" />
                app.zrzur.com
              </h2>
              <p>{t("heroFacts")}</p>
            </div>
            <AppAction class="button-soft" label="downloadOpenWeb" arrow={false} />
          </div>
        </section>
        {/* phones: no store app yet; the web app goes on the home screen like an app,
            with every step written out for iPhone and iPad, and for Android */}
        <section class="container dl-phone" id="phone" aria-labelledby="dl-phone-title">
          <div class="dl-phone-head" data-rise>
            <h2 id="dl-phone-title">{t("dlPhoneTitle")}</h2>
            <p>{t("dlPhoneLead")}</p>
          </div>
          <div class="dl-phone-body">
            <For each={[["dlPhoneIosTitle", "dlPhoneIosShort"], ["dlPhoneAndroidTitle", "dlPhoneAndroidShort"]] as const}>
              {([title, steps]) => (
                <div class="dl-phone-os" data-rise>
                  <h3 class="download-os">
                    <SystemMark name={title === "dlPhoneIosTitle" ? "apple" : "android"} />
                    {t(title)}
                  </h3>
                  <ol>
                    <For each={t(steps).split("|")}>{(step) => <li>{step}</li>}</For>
                  </ol>
                </div>
              )}
            </For>
            <div class="dl-phone-shot" data-rise>
              <Slot id="m3" />
            </div>
          </div>
        </section>
        <section class="hp-part hp-faq" id="faq" aria-labelledby="faq-title">
          <div class="hp-wrap hp-faq-grid">
            <h2 id="faq-title" data-rise>{t("hpFaqTitle")}</h2>
            <FAQ of="download" />
          </div>
        </section>
        <section class="container web-only">
          <div>
            <h2>{t("trustTitle")}</h2>
            <p>{t("trustBody")}</p>
            {/* no release dates: the people who build it are volunteers (same frame) */}
            <p class="fine-print web-only-note">{t("volunteerDownload")}</p>
            <a class="text-link" href={href("/project#volunteers")}>
              {t("volunteerMore")}
              <Icon name="arrow" class="directional" />
            </a>
          </div>
        </section>
      </>
    );
  }
  /** The blog: the list of posts, or one post with its own heading */
  function Blog() {
    const date = (iso: string) =>
      new Intl.DateTimeFormat(tagOf(language()), { year: "numeric", month: "long", day: "numeric" }).format(new Date(`${iso}T12:00:00Z`));
    const minutes = (n: number) => {
      const shown = new Intl.NumberFormat(tagOf(language())).format(n);
      // Arabic counts its nouns: دقيقة واحدة، دقيقتان، 3 إلى 10 دقائق، 11 دقيقة فما فوق
      if (language() === "ar") return `مدة القراءة: ${arabicMinutes(n, shown)}`;
      return t("blogMinutes").replace("{n}", shown);
    };
    const feed = () => `${import.meta.env.BASE_URL}${language() === "en" ? "" : `${language()}/`}blog/feed.xml`;
    const Parts = (props: { parts: Inline[] }) => (
      <For each={props.parts}>
        {(part) => (
          <Switch fallback={part.text}>
            <Match when={part.kind === "strong"}><strong>{part.text}</strong></Match>
            <Match when={part.kind === "em"}><em>{part.text}</em></Match>
            <Match when={part.kind === "code"}><code>{part.text}</code></Match>
            <Match when={part.kind === "link" && part}>
              {(link) => (
                <a href={link().href} {...(link().href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {link().text}
                </a>
              )}
            </Match>
          </Switch>
        )}
      </For>
    );
    /** One block of a post, as the reader sees it */
    const BlockView = (props: { block: Block }): JSX.Element => {
      const block = props.block;
      switch (block.kind) {
        case "h2":
          return <h2 id={block.id}>{block.text}</h2>;
        case "h3":
          return <h3 id={block.id}>{block.text}</h3>;
        case "p":
          return <p><Parts parts={block.parts} /></p>;
        case "quote":
          return <blockquote><Parts parts={block.parts} /></blockquote>;
        case "ul":
          return <ul><For each={block.items}>{(item) => <li><Parts parts={item} /></li>}</For></ul>;
        case "ol":
          return <ol><For each={block.items}>{(item) => <li><Parts parts={item} /></li>}</For></ol>;
        case "code":
          return <pre dir="ltr"><code>{block.text}</code></pre>;
        case "table":
          return (
            // wider than a phone: it scrolls sideways on its own, also with the keyboard
            <div class="blog-table" role="region" tabindex="0" aria-label={block.head.map(plain).join(", ")}>
              <table>
                <thead><tr><For each={block.head}>{(cell) => <th scope="col"><Parts parts={cell} /></th>}</For></tr></thead>
                <tbody>
                  <For each={block.rows}>
                    {(row) => <tr><th scope="row"><Parts parts={row[0]} /></th><For each={row.slice(1)}>{(cell) => <td><Parts parts={cell} /></td>}</For></tr>}
                  </For>
                </tbody>
              </table>
            </div>
          );
        case "image":
          return <img class="blog-image" src={block.src} alt={block.alt} loading="lazy" decoding="async" />;
      }
    };
    /** the blog's shelves, in reading order; a post not named here sits with the guides */
    const SHELVES = [
      { id: "start", title: "blogShelfStart", body: "blogShelfStartBody", slugs: ["best-discord-alternatives", "what-is-zrzur", "zrzur-getting-started", "zrzur-words-explained", "everything-in-zrzur", "zrzur-features", "zrzur-on-every-device", "discord-alternative", "move-from-discord", "move-gaming-community"] },
      { id: "guides", title: "blogShelfGuides", body: "blogShelfGuidesBody", slugs: [] as string[] },
      { id: "story", title: "blogShelfStory", body: "blogShelfStoryBody", slugs: ["why-zrzur", "why-it-looks-familiar", "arabic-chat-app", "private-chat-eu", "support-zrzur", "contribute-to-zrzur"] },
      { id: "releases", title: "blogShelfReleases", body: "blogShelfReleasesBody", slugs: ["zrzur-27", "zrzur-26-5", "zrzur-26-4-0", "zrzur-26-3-3"] },
    ] as const;
    const shelfOf = (slug: string) => SHELVES.find((shelf) => (shelf.slugs as readonly string[]).includes(slug))?.id ?? "guides";
    const shelved = (id: string) => posts().slice(1).filter((entry) => shelfOf(entry.slug) === id);
    /** A post in the list: its picture, then date, title and summary; the first one is shown large */
    const Card = (props: { entry: Post; lead?: boolean }) => (
      <article
        classList={{ "blog-card": true, "blog-card-lead": !!props.lead }}
        data-rise
        lang={props.entry.language !== language() ? tagOf(props.entry.language) : undefined}
      >
        <Show when={props.entry.cover}>
          {(cover) => (
            // the title below is the link people read; this one only makes the picture clickable
            <a class="blog-card-cover" href={href(`/blog/${props.entry.slug}`)} tabindex="-1" aria-hidden="true">
              <img class="blog-card-image" src={cover()} alt="" width="1200" height="630" loading={props.lead ? "eager" : "lazy"} decoding="async" />
            </a>
          )}
        </Show>
        <div class="blog-card-text">
        <p class="blog-meta">
          <time dateTime={props.entry.date}>{date(props.entry.date)}</time>
          <span>{minutes(props.entry.minutes)}</span>
        </p>
        <h2>
          <a href={href(`/blog/${props.entry.slug}`)}>{props.entry.text.title}</a>
        </h2>
        <p>{props.entry.text.summary}</p>
        <a class="text-link" href={href(`/blog/${props.entry.slug}`)}>
          {t("blogRead")}
          <Icon name="arrow" class="directional" />
        </a>
        </div>
      </article>
    );
    return (
      <Show
        when={post()}
        fallback={
          <>
            <PageHeading title="blogTitle" body="blogBody" words={t("flockName")} />
            <section class="container blog-list" aria-label={t("blog")}>
              <Show when={posts().length} fallback={<p>{t("blogEmpty")}</p>}>
                <Card entry={posts()[0]} lead />
              </Show>
            </section>
            {/* the shelves, one jump link each, so the whole blog reads as one explanation of Zrzur */}
            <nav class="container blog-shelf-nav" aria-label={t("blog")}>
              <For each={SHELVES.filter((shelf) => shelved(shelf.id).length)}>
                {(shelf) => (
                  <a href={`#${shelf.id}`}>
                    {t(shelf.title)}
                    <span>{shelved(shelf.id).length}</span>
                  </a>
                )}
              </For>
            </nav>
            <For each={SHELVES.filter((shelf) => shelved(shelf.id).length)}>
              {(shelf) => (
                <section class="container blog-shelf" id={shelf.id} aria-labelledby={`shelf-${shelf.id}`}>
                  <header class="blog-shelf-head" data-rise>
                    <h2 id={`shelf-${shelf.id}`}>{t(shelf.title)}</h2>
                    <p>{t(shelf.body)}</p>
                  </header>
                  <div class="blog-list blog-shelf-list">
                    <For each={shelved(shelf.id)}>{(entry) => <Card entry={entry} />}</For>
                  </div>
                </section>
              )}
            </For>
            <p class="container blog-feed-row">
              <a class="text-link blog-feed" href={feed()}>{t("blogFeed")}</a>
            </p>
          </>
        }
      >
        {(entry) => {
          const text = () => entry().text;
          const sections = () => text().blocks.flatMap((block) => (block.kind === "h2" ? [block] : []));
          // more from the same shelf first, so a reader keeps going on the same subject
          const others = () => {
            const rest = posts().filter((other) => other.slug !== entry().slug);
            const near = rest.filter((other) => shelfOf(other.slug) === shelfOf(entry().slug));
            return [...near, ...rest.filter((other) => !near.includes(other))].slice(0, 3);
          };
          return (
            <>
              <article class="container blog-post" lang={entry().language !== language() ? tagOf(entry().language) : undefined}>
                <a class="text-link blog-back" href={href("/blog")}>
                  <Icon name="arrow" class="directional blog-back-icon" />
                  {t("blogBack")}
                </a>
                <p class="blog-meta">
                  <time dateTime={entry().date}>{date(entry().date)}</time>
                  <Show when={entry().updated}>
                    {(updated) => <span>{t("blogUpdated")} <time dateTime={updated()}>{date(updated())}</time></span>}
                  </Show>
                  <span>{minutes(entry().minutes)}</span>
                  <span>{t("blogBy")}</span>
                </p>
                <h1>{text().title}</h1>
                <p class="blog-lead">{text().summary}</p>
                <Show when={entry().cover}>
                  {(cover) => <img class="blog-cover" src={cover()} alt={text().title} width="1200" height="630" fetchpriority="high" decoding="async" />}
                </Show>
                <Show when={sections().length > 2}>
                  <nav class="blog-contents" aria-label={t("blogContents")}>
                    <p>{t("blogContents")}</p>
                    <ol>
                      <For each={sections()}>{(section) => <li><a href={`#${section.id}`}>{section.text}</a></li>}</For>
                    </ol>
                  </nav>
                </Show>
                <For each={text().blocks}>{(block) => <BlockView block={block} />}</For>
                <Show when={text().tags.length}>
                  <p class="blog-tags">
                    <For each={text().tags}>{(tag) => <span>{tag}</span>}</For>
                  </p>
                </Show>
              </article>
              <Show when={others().length}>
                <section class="container blog-list blog-more" aria-labelledby="blog-more-title">
                  <h2 id="blog-more-title">{t("blogMore")}</h2>
                  <For each={others()}>{(other) => <Card entry={other} />}</For>
                </section>
              </Show>
            </>
          );
        }}
      </Show>
    );
  }
  function Guide() {
    // each step beside the phone screen where it happens
    const steps = [
      { n: 1, shot: "m2" },
      { n: 2, shot: "m4" },
      { n: 3, shot: "m1" },
      { n: 4, shot: "m5" },
    ] as const;
    return (
      <>
        <PageHeading title="helpTitle" body="helpBody" words={t("guideGreeting")} />
        <div class="hp">
          {/* four steps, each a panel with its phone screen; a line joins them */}
          <ol class="hp-wrap gd-steps">
            <For each={steps}>
              {(step) => (
                <li class="gd-step" data-rise>
                  <div class="gd-step-words">
                    <span class="gd-step-n">{step.n}</span>
                    <h2>{t(`step${step.n}` as Label)}</h2>
                    <p>{t(`step${step.n}Body` as Label)}</p>
                  </div>
                  <div class="gd-step-shot">
                    <Slot id={step.shot} />
                  </div>
                </li>
              )}
            </For>
          </ol>
          <p class="hp-wrap gd-more">
            <a class="text-link" href={href("/download#phone")}>
              {t("dlPhoneTitle")}
              <Icon name="arrow" class="directional" />
            </a>
            <a class="text-link" href={href("/legal/community-guidelines")}>
              {t("safety")}
              <Icon name="arrow" class="directional" />
            </a>
          </p>
          <section class="hp-part hp-faq" id="faq" aria-labelledby="faq-title">
            <div class="hp-wrap hp-faq-grid">
              <h2 id="faq-title">{t("hpFaqTitle")}</h2>
              <FAQ />
            </div>
          </section>
        </div>
      </>
    );
  }
  /** A command or a piece of code: left to right in every language */
  function Code(props: { text: string; label: string }) {
    const [copied, setCopied] = createSignal(false);
    const copy = () => {
      void navigator.clipboard?.writeText(props.text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      });
    };
    return (
      <div class="xp-term" dir="ltr">
        <div class="xp-term-bar">
          <span class="xp-term-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span class="xp-term-name">{props.label}</span>
          <button type="button" class="xp-term-copy" onClick={copy} dir="auto">
            <Icon name={copied() ? "check" : "link"} />
            <span aria-live="polite">{copied() ? t("codeCopied") : t("codeCopy")}</span>
          </button>
        </div>
        <pre class="xp-code" tabindex="0" aria-label={props.label}>
          <code>{props.text}</code>
        </pre>
      </div>
    );
  }
  /** A drawing of ours (public/assets/art): the device pictures, never an app screen */
  function Art(props: { name: string; alt: Label; width: number; height: number }) {
    return (
      <figure class="xp-art">
        <img class="art-figure" src={`/assets/art/${props.name}.svg`} alt={t(props.alt)} width={props.width} height={props.height} loading="lazy" decoding="async" />
      </figure>
    );
  }
  /** A link inside an explainer card: to a page of this site, or out (with the diagonal arrow) */
  type CardLink = { href: string; label: Label; external?: boolean };
  function CardLinkView(props: { link: CardLink }) {
    return (
      <a
        class="text-link"
        href={props.link.external ? props.link.href : href(props.link.href)}
        {...(props.link.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {t(props.link.label)}
        <Icon name={props.link.external && !props.link.href.startsWith("mailto:") ? "arrowDiagonal" : "arrow"} class="directional" />
      </a>
    );
  }
  /** Cards of one title and one line each, an optional link under the line */
  function Cards(props: { items: readonly { title: Label; body: Label; link?: CardLink }[]; class?: string }) {
    return (
      <ul class={`xp-cards ${props.class ?? ""}`} data-rise>
        <For each={props.items}>
          {(item) => (
            <li class="xp-card">
              <h3>{t(item.title)}</h3>
              <p>{t(item.body)}</p>
              <Show when={item.link}>{(link) => <CardLinkView link={link()} />}</Show>
            </li>
          )}
        </For>
      </ul>
    );
  }
  /** A section of an explainer page: its heading, an optional line, then its content */
  function Part(props: { id: string; title: Label; body?: Label; children: JSX.Element }) {
    return (
      <section class="container xp-part" id={props.id} aria-labelledby={`${props.id}-title`}>
        <div class="xp-head" data-rise>
          <h2 id={`${props.id}-title`}>{t(props.title)}</h2>
          <Show when={props.body}>{(body) => <p>{t(body())}</p>}</Show>
        </div>
        {props.children}
      </section>
    );
  }
  /** How to use the Zrzur logo, colours, fonts and name (Maher, 2026-12-12) */
  function BrandPage() {
    const logos = [
      { tone: "dark", file: "white", label: "brOnDark" },
      { tone: "light", file: "night", label: "brOnLight" },
      { tone: "pink", file: "white", label: "brOnPink" },
    ] as const;
    const colours = [
      { name: "brPink", hex: "#E0195F" },
      { name: "brNight", hex: "#0D0E16" },
      { name: "brTile", hex: "#171925" },
      { name: "brText", hex: "#F0F1F8" },
    ] as const;
    return (
      <>
        <PageHeading title="brTitle" body="brBody" words={t("flockName")} />
        <Part id="logo" title="brLogoTitle" body="brLogoBody">
          <ul class="br-logos" data-rise>
            <For each={logos}>
              {(logo) => (
                <li class={`br-logo br-logo-${logo.tone}`}>
                  <img class="br-mark" src={`/brand/zrzur-logo-${logo.file}.svg`} alt={`${t("brand")}, ${t(logo.label)}`} width="160" height="160" loading="lazy" />
                  <p>
                    <span>{t(logo.label)}</span>
                    <a href={`/brand/zrzur-logo-${logo.file}.svg`} download="">SVG</a>
                    <a href={`/brand/zrzur-logo-${logo.file}.png`} download="">PNG</a>
                  </p>
                </li>
              )}
            </For>
          </ul>
          <p class="br-more" data-rise>
            {t("brDownload")}:{" "}
            <a class="text-link" href="/brand/zrzur-logo-pink.svg" download="" dir="ltr">zrzur-logo-pink.svg</a>{" "}
            <a class="text-link" href="/brand/zrzur-logo-pink.png" download="" dir="ltr">zrzur-logo-pink.png</a>
          </p>
        </Part>
        <Part id="colours" title="brColoursTitle" body="brColoursBody">
          <ul class="br-colours" data-rise>
            <For each={colours}>
              {(colour) => (
                <li class="br-colour" style={{ "--swatch": colour.hex }}>
                  <strong>{t(colour.name)}</strong>
                  <code dir="ltr">{colour.hex}</code>
                </li>
              )}
            </For>
          </ul>
        </Part>
        <Part id="fonts" title="brTypeTitle" body="brTypeBody">
          <div class="br-type" data-rise>
            <figure class="br-font br-font-head">
              <p dir="auto">Zrzur زرزور</p>
              <figcaption><strong dir="ltr">Alexandria</strong><span>{t("brTypeHead")}</span></figcaption>
            </figure>
            <figure class="br-font">
              <p dir="ltr">Aa أب</p>
              <figcaption><strong dir="ltr">IBM Plex Sans</strong><span>{t("brTypeText")}</span></figcaption>
            </figure>
          </div>
        </Part>
        <Part id="name" title="brNameTitle" body="brNameBody">
          <p class="br-name" data-rise>
            <span dir="ltr">Zrzur</span>
            <span lang="ar" dir="rtl">زرزور</span>
          </p>
        </Part>
        <section class="container xp-part" id="rules" aria-label={`${t("brDoTitle")} / ${t("brDontTitle")}`}>
          <div class="br-rules" data-rise>
            <article class="br-do">
              <h2>{t("brDoTitle")}</h2>
              <ul>
                <For each={["brDo1", "brDo2", "brDo3"] as const}>{(key) => <li><Icon name="check" />{t(key)}</li>}</For>
              </ul>
            </article>
            <article class="br-dont">
              <h2>{t("brDontTitle")}</h2>
              <ul>
                <For each={["brDont1", "brDont2", "brDont3", "brDont4"] as const}>{(key) => <li><span class="br-dash" aria-hidden="true" />{t(key)}</li>}</For>
              </ul>
            </article>
          </div>
          <p class="xp-more" data-rise>
            <a class="text-link" href={href("/legal/contact")}>
              {t("brAsk")}
              <Icon name="arrow" class="directional" />
            </a>
          </p>
        </section>
      </>
    );
  }
  /** Why the project needs help, the ways that cost nothing, then money as plain links */
  function Support() {
    const links = SUPPORT_LINKS.filter((link) => link.url);
    return (
      <>
        <PageHeading title="spTitle" body="spBody" words={t("flockName")} />
        <section class="container xp-split" aria-labelledby="why-support-title">
          <div class="xp-split-words" data-rise>
            <h2 id="why-support-title">{t("spWhyTitle")}</h2>
            <dl class="xp-points">
              <For each={[1, 2, 3] as const}>
                {(n) => (
                  <div>
                    <dt>{t(`spWhy${n}T` as Label)}</dt>
                    <dd>{t(`spWhy${n}B` as Label)}</dd>
                  </div>
                )}
              </For>
            </dl>
          </div>
          <Art name="support-heart" alt="artSupportAlt" width={640} height={520} />
        </section>
        <Part id="help" title="spHelpTitle" body="spHelpBody">
          <Cards
            items={[
              { title: "spHelp1T", body: "spHelp1B", link: { href: SUPPORT_MAIL, label: "spMailLine", external: true } },
              { title: "spHelp2T", body: "spHelp2B", link: { href: SUPPORT_MAIL, label: "spMailBug", external: true } },
              { title: "spHelp3T", body: "spHelp3B", link: { href: "/selfhost", label: "navSelfhost" } },
              { title: "spHelp4T", body: "spHelp4B" },
              { title: "spHelp5T", body: "spHelp5B", link: { href: "/developers", label: "navDevelopers" } },
              { title: "spHelp6T", body: "spHelp6B", link: { href: GITHUB_HOME, label: "openGithub", external: true } },
            ]}
          />
        </Part>
        <Part id="give" title="spMoneyTitle" body="spMoneyBody">
          <div class="xp-panel" data-rise>
            <Show when={links.length} fallback={<p class="xp-panel-lead">{t("spMoneyNone")}</p>}>
              <div class="button-row">
                <For each={links}>
                  {(link, index) => (
                    <a classList={{ button: true, "button-primary": index() === 0, "button-soft": index() > 0 }} href={link.url!} target="_blank" rel="noopener noreferrer">
                      {t(link.label)}
                      <Icon name="arrowDiagonal" class="directional" />
                    </a>
                  )}
                </For>
              </div>
            </Show>
            <p class="fine-print">{t("spMoneyNote")}</p>
          </div>
        </Part>
        <section class="container xp-part xp-part-tight" aria-label={t("spPostLink")}>
          <p class="xp-more" data-rise>
            <a class="text-link" href={href("/blog/support-zrzur")}>
              {t("spPostLink")}
              <Icon name="arrow" class="directional" />
            </a>
            <a class="text-link" href={href("/project#volunteers")}>
              {t("volunteerMore")}
              <Icon name="arrow" class="directional" />
            </a>
          </p>
        </section>
        <CTA />
      </>
    );
  }
  /** Running your own Zrzur: only what the self-hosted repository really does */
  function SelfHost() {
    return (
      <>
        <PageHeading title="shTitle" body="shBody" words={t("flockName")} />
        <section class="container xp-split" aria-labelledby="facts-title">
          <div class="xp-split-words" data-rise>
            <h2 id="facts-title">{t("shFactsTitle")}</h2>
            <dl class="xp-facts">
              <For each={SELFHOST_FACTS}>
                {(fact) => (
                  <div>
                    <dt dir="ltr">{fact.value}</dt>
                    <dd>{t(fact.body)}</dd>
                  </div>
                )}
              </For>
            </dl>
          </div>
          <Art name="selfhost-box" alt="artSelfhostAlt" width={640} height={520} />
        </section>
        <Part id="who" title="shWhoTitle">
          <Cards
            items={[
              { title: "shWho1T", body: "shWho1B" },
              { title: "shWho2T", body: "shWho2B" },
              { title: "shWho3T", body: "shWho3B" },
            ]}
          />
        </Part>
        <Part id="compare" title="shCompareTitle" body="shCompareBody">
          <div class="xp-compare" data-rise>
            <article class="xp-cmp" aria-labelledby="cmp-yours">
              <header>
                <h3 id="cmp-yours">{t("shColYours")}</h3>
              </header>
              <dl>
                <For each={SELFHOST_ROWS}>
                  {(row) => (
                    <div>
                      <dt>{t(row)}</dt>
                      <dd>{t(`${row}Yours` as Label)}</dd>
                    </div>
                  )}
                </For>
              </dl>
            </article>
            <article class="xp-cmp xp-cmp-zrzur" aria-labelledby="cmp-zrzur">
              <header>
                <h3 id="cmp-zrzur" dir="ltr">zrzur.com</h3>
              </header>
              <dl>
                <For each={SELFHOST_ROWS}>
                  {(row) => (
                    <div>
                      <dt>{t(row)}</dt>
                      <dd>{t(`${row}Zrzur` as Label)}</dd>
                    </div>
                  )}
                </For>
              </dl>
            </article>
          </div>
        </Part>
        <section class="container xp-part" id="requirements" aria-labelledby="requirements-title">
          <div class="xp-split xp-split-flip">
            <div data-rise>
              <div class="xp-head">
                <h2 id="requirements-title">{t("shReqTitle")}</h2>
              </div>
              <ul class="xp-check">
                <For each={[1, 2, 3, 4, 5] as const}>
                  {(n) => (
                    <li>
                      <Icon name="check" class="xp-check-mark" />
                      <span>{t(`shReq${n}` as Label)}</span>
                    </li>
                  )}
                </For>
              </ul>
            </div>
            <Art name="selfhost-devices" alt="artDevicesAlt" width={640} height={520} />
          </div>
        </section>
        <Part id="platforms" title="shPlatTitle">
          <Cards
            items={[
              { title: "shPlat1T", body: "shPlat1B" },
              { title: "shPlat2T", body: "shPlat2B" },
              { title: "shPlat3T", body: "shPlat3B" },
              { title: "shPlat4T", body: "shPlat4B" },
            ]}
          />
          <p class="xp-more" data-rise>
            <a class="text-link" href={SELF_HOSTED} target="_blank" rel="noopener noreferrer">
              {t("shRepoLink")}
              <Icon name="arrowDiagonal" class="directional" />
            </a>
          </p>
        </Part>
        <Part id="quick-start" title="shStartTitle" body="shStartBody">
          <div class="xp-steps-code" data-rise>
            <Code text={SELFHOST_START} label={t("shStartTitle")} />
            <p>{t("shStartAfter")}</p>
            <a class="text-link" href={SELF_HOSTED_GUIDE} target="_blank" rel="noopener noreferrer">
              {t("shGuideLink")}
              <Icon name="arrowDiagonal" class="directional" />
            </a>
          </div>
        </Part>
        <Part id="updates" title="shUpdateTitle" body="shUpdateBody">
          <div class="xp-steps-code" data-rise>
            <Code text={SELFHOST_UPDATE} label={t("shUpdateTitle")} />
          </div>
        </Part>
        <section class="hp-part hp-faq" id="faq" aria-labelledby="faq-title">
          <div class="hp-wrap hp-faq-grid">
            <h2 id="faq-title" data-rise>{t("hpFaqTitle")}</h2>
            <FAQ of="selfhost" />
          </div>
        </section>
        <CTA />
      </>
    );
  }
  /** Bots with @zrzur/sdk: the names and calls of its README, nothing it lacks */
  function Developers() {
    return (
      <>
        <PageHeading title="dvTitle" body="dvBody" words="/ping" />
        <Part id="start" title="dvStepsTitle">
          <ol class="xp-steps" data-rise>
            <For each={[1, 2, 3] as const}>
              {(n) => (
                <li>
                  <span class="xp-step-n" aria-hidden="true">{n}</span>
                  <div>
                    <h3>{t(`dvStep${n}T` as Label)}</h3>
                    <p>{t(`dvStep${n}B` as Label)}</p>
                    <Show when={n === 2}>
                      <Code text={SDK_INSTALL} label={t(`dvStep${n}T` as Label)} />
                    </Show>
                  </div>
                </li>
              )}
            </For>
          </ol>
        </Part>
        <Part id="example" title="dvExampleTitle" body="dvExampleBody">
          <div class="xp-steps-code" data-rise>
            <Code text={SDK_EXAMPLE} label={t("dvExampleTitle")} />
            <p>{t("dvExampleAfter")}</p>
          </div>
        </Part>
        <Part id="features" title="dvCanTitle">
          <Cards
            items={[
              { title: "dvCan1T", body: "dvCan1B" },
              { title: "dvCan2T", body: "dvCan2B" },
              { title: "dvCan3T", body: "dvCan3B" },
              { title: "dvCan4T", body: "dvCan4B" },
              { title: "dvCan5T", body: "dvCan5B" },
              { title: "dvCan6T", body: "dvCan6B" },
            ]}
          />
        </Part>
        <Part id="examples" title="dvExamplesTitle" body="dvExamplesBody">
          <div class="xp-panel" data-rise>
            <p>{t("dvSelfhost")}</p>
          </div>
        </Part>
        <Part id="links" title="dvLinksTitle">
          <nav class="license-links xp-links" aria-labelledby="links-title" data-rise>
            <For
              each={[
                { href: DEVELOPER_PORTAL, label: "dvLinkPortal", external: true },
                { href: SDK, label: "dvLinkGithub", external: true },
                { href: `${SDK}/tree/main/examples`, label: "dvLinkExamples", external: true },
                { href: "https://www.npmjs.com/package/@zrzur/sdk", label: "dvLinkNpm", external: true },
                { href: href("/legal/developer-terms"), label: "legalLinkDeveloper", external: false },
              ] as const}
            >
              {(link) => (
                <a href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {t(link.label)}
                  <Icon name={link.external ? "arrowDiagonal" : "arrow"} class="directional" />
                </a>
              )}
            </For>
          </nav>
        </Part>
        <CTA />
      </>
    );
  }
  /** Every version in plain words, newest first (src/release-history.ts) */
  function Releases() {
    const date = (iso: string) =>
      new Intl.DateTimeFormat(tagOf(language()), { year: "numeric", month: "long", day: "numeric" }).format(new Date(`${iso}T12:00:00Z`));
    const label = { native: "relFiles", desktop: "relFiles", web: "relWeb", backend: "relServer" } as const;
    return (
      <>
        <PageHeading title="relTitle" body="relBody" words={t("flockName")} />
        <div class="container rel-list">
          <For each={RELEASE_HISTORY}>
            {(entry: ReleaseEntry) => {
              const words = () => t(entry.words as Label).split("|");
              return (
                <section class="rel-entry" id={`v${entry.version}`} aria-labelledby={`v${entry.version}-title`}>
                  <div class="rel-when">
                    <h2 id={`v${entry.version}-title`}><bdi>{entry.version}</bdi></h2>
                    <time dateTime={entry.date}>{date(entry.date)}</time>
                  </div>
                  <div class="rel-what">
                    <p class="rel-lead">{words()[0]}</p>
                    <ul>
                      <For each={words().slice(1)}>{(point) => <li>{point}</li>}</For>
                    </ul>
                    <p class="rel-links">
                      <Show when={entry.post}>
                        {(post) => <a class="text-link" href={href(`/blog/${post()}`)}>{t("relBlog")}</a>}
                      </Show>
                      <For each={entry.notes}>
                        {(repo) => (
                          <a class="text-link" href={releaseNotesUrl(repo, entry.version)} target="_blank" rel="noopener noreferrer">
                            {t(label[repo])}
                          </a>
                        )}
                      </For>
                    </p>
                  </div>
                </section>
              );
            }}
          </For>
        </div>
        <Part id="more-releases" title="relAllTitle" body="relAllBody">
          <a class="text-link" href="https://github.com/zrzur" target="_blank" rel="noopener noreferrer">{t("relAllLink")}</a>
        </Part>
      </>
    );
  }
  function NotFound() {
    return (
      <section class="container not-found">
        <div class="flock-stage not-found-stage" data-flock="word" data-words="404" aria-hidden="true" />
        <h1>{t("notFound")}</h1>
        <p>{t("notFoundBody")}</p>
        <div class="button-row">
          <a href={href("/")} class="button button-primary">
            {t("backHome")}
          </a>
          <a href={href("/guide")} class="button button-outline">
            {t("help")}
          </a>
        </div>
      </section>
    );
  }
  function Footer() {
    const column = (title: Label, links: { href: string | null; label: string; external?: boolean; onClick?: () => void }[]) => (
      <nav class="footer-column" aria-label={t(title)}>
        <h2>{t(title)}</h2>
        <ul>
          <For each={links}>
            {(link) => (
              <li>
                <Show
                  when={link.href}
                  fallback={
                    <button type="button" onClick={link.onClick}>
                      {link.label}
                    </button>
                  }
                >
                  <a
                    href={link.href!}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                    <Show when={link.external}>
                      <Icon name="arrowDiagonal" class="footer-external" />
                    </Show>
                  </a>
                </Show>
              </li>
            )}
          </For>
        </ul>
      </nav>
    );
    return (
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div class="footer-identity">
              <Brand footer />
              <p>{t("footerTag")}</p>
              <a class="footer-volunteer" href={href("/project#volunteers")}>{t("volunteerLine")}</a>
              <span class="footer-language-label" id="footer-language-label">{t("language")}</span>
              <div class="footer-controls">
                <LanguageMenu id="footer-language" up />
              </div>
            </div>
            <div class="footer-columns">
              {column("footerProduct", [
                { href: href("/features"), label: t("features") },
                { href: appUrl(), label: t("open"), external: true, onClick: openAvailability },
                ...(discoverUrl() ? [{ href: discoverUrl()!, label: t("discover"), external: true }] : []),
              ])}
              {column("footerProject", [
                { href: href("/project"), label: t("project") },
                { href: href("/source"), label: t("source") },
                { href: href("/support"), label: t("supportUs") },
                { href: href("/selfhost"), label: t("navSelfhost") },
                { href: href("/developers"), label: t("navDevelopers") },
                { href: href("/brand"), label: t("navBrand") },
                { href: href("/project#source"), label: t("licences") },
                { href: href("/third-party-notices"), label: t("thirdParty") },
              ])}
              {column("footerResources", [
                { href: href("/blog"), label: t("blog") },
                { href: href("/releases"), label: t("navReleases") },
                { href: href("/guide"), label: t("gettingStarted") },
                { href: href("/guide#faq"), label: t("questions") },
                { href: href("/legal/community-guidelines"), label: t("safety") },
                { href: SUPPORT_MAIL, label: t("feedback") },
              ])}
              {column("footerLegal", [
                ...legalFooterLinks.filter((link) => link.slug !== "paid-services").map((link) => ({ href: href(`/legal/${link.slug}`), label: t(link.label) })),
                { href: href("/legal"), label: t("allPolicies") },
                { href: href("/report"), label: t("reportTitle") },
              ])}
            </div>
          </div>
          <div class="footer-bottom">
            <span class="footer-copy">{t("copyright")}</span>
            <span>{t("footerAttribution")}</span>
            <a class="footer-top-link" href="#main">
              {t("top")}
            </a>
          </div>
        </div>
        {/* the name, very large, cut by the bottom of the page */}
        <div class="footer-word" aria-hidden="true" data-scrub="1 .62">{t("brand")}</div>
      </footer>
    );
  }
  return (
    <>
      <a class="skip-link" href="#main">
        {t("skip")}
      </a>
      <Show when={FLOCK_PAGES.includes(page)}>
        <canvas ref={flockCanvas} class="flock-canvas" aria-hidden="true" />
      </Show>
      <header classList={{ "site-header": true, "is-scrolled": scrolled() }}>
        <div class="header-inner container">
          <Brand />
          <nav
            classList={{ "main-nav": true, "nav-open": menuOpen() }}
            id="main-navigation"
            aria-label={t("menu")}
          >
            <For each={nav}>
              {(item) => (
                <a
                  href={href(item.href)}
                  aria-current={page === item.page ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(item.label)}
                </a>
              )}
            </For>
            <Show when={discoverUrl()}>
              <a href={discoverUrl()!} target="_blank" rel="noopener noreferrer">
                {t("discover")}
              </a>
            </Show>
            <div class="nav-mobile-extra">
              <AppAction />
            </div>
          </nav>
          <div class="header-actions">
            <div class="header-cta">
              <AppAction arrow={false} class="button-soft" />
            </div>
            <button
              type="button"
              class="icon-button menu-button"
              aria-label={menuOpen() ? t("close") : t("menu")}
              aria-expanded={menuOpen()}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(!menuOpen())}
            >
              <Icon name={menuOpen() ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex="-1">
        <Show when={page === "home"}>
          <Home />
        </Show>
        <Show when={page === "features"}>
          <Features />
        </Show>
        <Show when={page === "project"}>
          <Project />
        </Show>
        <Show when={page === "download"}>
          <Download />
        </Show>
        <Show when={page === "blog"}>
          <Blog />
        </Show>
        <Show when={page === "guide"}>
          <Guide />
        </Show>
        <Show when={page === "support"}>
          <Support />
        </Show>
        <Show when={page === "selfhost"}>
          <SelfHost />
        </Show>
        <Show when={page === "developers"}>
          <Developers />
        </Show>
        <Show when={page === "releases"}>
          <Releases />
        </Show>
        <Show when={page === "brand"}>
          <BrandPage />
        </Show>
        <Suspense>
          <Show when={page === "legal"}>
            <LegalPage language={language()} path={path} t={t} />
          </Show>
          <Show when={page === "report"}>
            <ReportPage
              language={language()}
              title={t("reportTitle")}
              intro={t("reportIntro")}
              failed={t("reportLoadFailed")}
              retry={t("reportRetry")}
            />
          </Show>
        </Suspense>
        <Show when={page === "404"}>
          <NotFound />
        </Show>
      </main>
      <Footer />
      <Show when={!appUrl()}>
        <dialog ref={dialog} class="site-dialog" aria-labelledby="dialog-title">
          <button
            type="button"
            class="icon-button dialog-close"
            aria-label={t("close")}
            onClick={() => dialog?.close()}
          >
            <Icon name="close" />
          </button>
          <div class="availability-content">
            <h2 id="dialog-title">{t("modalTitle")}</h2>
            <p>{t("modalBody")}</p>
            <a href={href("/features")} class="button button-primary">
              {t("explore")}
            </a>
          </div>
        </dialog>
      </Show>
    </>
  );
}
