import { For, Show, createEffect, createSignal, onCleanup, onMount } from "solid-js";

import { localize, type Label, type Partial } from "./content";
import { Icon } from "./icon";
import { localizedPath, tagOf, type Language } from "./i18n";
import { shownLanguage } from "./legal-binding";
import { legalDocuments, legalGroups } from "./legal";
import type { LegalDocument } from "./policies/shared";
import { Murmur } from "./murmur";

const MAIL = /^([a-z]+@zrzur\.com|zrzur@proton\.me)$/;
/** addresses inside a policy: mail, a page of this site (zrzur.com/…), or an outside https link */
const LINKS = /([a-z]+@zrzur\.com|zrzur@proton\.me|https:\/\/[^\s]+?(?=[.,;:)]?(?:\s|$))|(?<![\w.@/])zrzur\.com\/[a-z][a-z0-9\-\/]*[a-z0-9])/g;

function ContactText(props: { text: string; language?: Language }) {
  return <For each={props.text.split(LINKS)}>{(part) => {
    if (MAIL.test(part)) return <a href={`mailto:${part}`} dir="ltr">{part}</a>;
    // a page of this site opens in the reader's language
    if (part.startsWith("zrzur.com/"))
      return <a href={localizedPath(part.slice(9), props.language ?? "en")} dir="ltr">{part}</a>;
    // a long outside address shows only its site, never the whole string
    if (part.startsWith("https://"))
      return <a href={part} dir="ltr" target="_blank" rel="noopener noreferrer">{new URL(part).hostname}</a>;
    return part;
  }}</For>;
}

/** Renders a policy body: blank lines split blocks, "- " lines form a list. */
function LegalBody(props: { text: string; language?: Language }) {
  const blocks = () =>
    props.text.split(/\n{2,}/).map((block) => {
      const lines = block.split("\n");
      return lines.every((line) => line.startsWith("- "))
        ? { list: lines.map((line) => line.slice(2)) }
        : { text: block };
    });
  return (
    <For each={blocks()}>
      {(block) =>
        block.list ? (
          <ul>
            <For each={block.list}>{(item) => <li><ContactText text={item} language={props.language} /></li>}</For>
          </ul>
        ) : (
          <p><ContactText text={block.text!} language={props.language} /></p>
        )
      }
    </For>
  );
}

/** The three documents everyone should know, shown first on the hub */
const START_HERE = ["terms", "privacy", "community-guidelines"] as const;
const START_ICON = { terms: "seal", privacy: "shield", "community-guidelines": "community" } as const;

/** Who answers questions about a document */
const mailFor = (doc: LegalDocument) => (doc.slug === "privacy" ? "privacy@zrzur.com" : "support@zrzur.com");

/** About how long a text takes to read: 220 words a minute, 450 Chinese characters */
export function readMinutes(text: string, language: string): number {
  const units = language === "zh" ? text.replace(/\s/g, "").length / 2.05 : text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(units / 220));
}

/** "n minutes" in Arabic, the noun agreeing with the number (as on the blog) */
function arabicMinutes(n: number): string {
  if (n === 1) return "دقيقة واحدة";
  if (n === 2) return "دقيقتان";
  const rest = n % 100;
  // Western digits, as everywhere on the site (Maher, 2026-12-12)
  const shown = String(n);
  return rest >= 3 && rest <= 10 ? `${shown} دقائق` : `${shown} دقيقة`;
}

/** Two digits, the way the sections are numbered */
const two = (n: number) => String(n).padStart(2, "0");

/** The legal hub and every policy; split from the first load, the text stays as written */
export default function LegalPage(props: { language: Language; path: string; t: (key: Label) => string }) {
  const legalDoc = legalDocuments.find((doc) => props.path === `/legal/${doc.slug}`);
  const language = () => props.language;
  const t = (key: Label) => props.t(key);
  /** Titles and intros: the page language where it exists, else English */
  const l = (value: Partial) => localize(value, language());
  /** The policy text: all of it in the page language, or all of it in English */
  const shown = () => (legalDoc ? shownLanguage(legalDoc, language()) : language());
  const body = (value: Partial) => localize(value, shown());
  const href = (target: string) => localizedPath(target, language());
  const titleLang = (doc: LegalDocument) => (doc.title[language()] ? undefined : "en");
  createEffect(() => {
    if (legalDoc) document.title = `${l(legalDoc.title)} — ${t("brand")}`;
  });

  /** The band at the top of every legal page: where you are, the title, the facts */
  function Hero(p: { doc?: LegalDocument }) {
    const minutes = () => {
      const doc = p.doc!;
      return readMinutes(doc.sections.map((s) => `${body(s.title)} ${body(s.body)}`).join(" "), shown());
    };
    return (
      <header class="lg-hero">
        <div class="lg-wrap lg-hero-inner">
          <div class="lg-hero-words">
            <nav class="lg-crumbs" aria-label={t("footerLegal")}>
              <Show when={p.doc} fallback={<span>{t("footerLegal")}</span>}>
                <a href={href("/legal")}>{t("footerLegal")}</a>
                <Icon name="arrow" class="directional" />
                <span aria-current="page" lang={titleLang(p.doc!)}>{l(p.doc!.title)}</span>
              </Show>
            </nav>
            <h1 lang={p.doc ? titleLang(p.doc) : undefined}>{p.doc ? l(p.doc.title) : t("legalTitle")}</h1>
            <p class="lg-intro" lang={p.doc && !p.doc.intro[language()] ? "en" : undefined}>{p.doc ? l(p.doc.intro) : t("legalIntro")}</p>
            <Show when={p.doc}>
              {(doc) => (
                <dl class="lg-facts">
                  <div>
                    <dt class="sr-only">{t("legalVersion")}</dt>
                    <dd lang={shown() !== language() ? tagOf(shown()) : undefined}>{body(doc().lastUpdated)}</dd>
                  </div>
                  <div>
                    <dt class="sr-only">{t("legalReadTimeLabel")}</dt>
                    <dd>{t("legalReadTime").replace("{n}", language() === "ar" ? arabicMinutes(minutes()) : String(minutes()))}</dd>
                  </div>
                  <Show when={shown() !== language()}>
                    <div>
                      <dt class="sr-only">{t("language")}</dt>
                      <dd class="lg-chip">{t("legalShownInEnglish")}</dd>
                    </div>
                  </Show>
                </dl>
              )}
            </Show>
          </div>
          <Murmur class="lg-murmur" seed={p.doc ? p.doc.slug.length * 7 + 3 : 11} />
        </div>
      </header>
    );
  }

  /** One policy: the contents on the side, the text, then questions and the next document */
  function Policy(p: { doc: LegalDocument }) {
    const doc = p.doc;
    const [active, setActive] = createSignal(doc.sections[0]?.id ?? "");
    const [progress, setProgress] = createSignal(0);
    let article: HTMLElement | undefined;
    let toc: HTMLDetailsElement | undefined;
    /** On a phone the contents close again once a section is picked */
    const picked = () => {
      if (toc && !matchMedia("(min-width: 1001px)").matches) toc.open = false;
    };
    onMount(() => {
      const sections = [...document.querySelectorAll<HTMLElement>(".lg-section")];
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
        },
        { rootMargin: "-20% 0px -70% 0px" },
      );
      sections.forEach((section) => observer.observe(section));
      const onScroll = () => {
        // the section you are reading: the last one whose title has passed a third of the screen
        let current = sections[0]?.id ?? "";
        for (const section of sections) if (section.getBoundingClientRect().top < innerHeight * 0.33) current = section.id;
        if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1]?.id ?? current;
        setActive(current);
        if (!article) return;
        const box = article.getBoundingClientRect();
        const total = box.height - innerHeight * 0.6;
        setProgress(Math.min(1, Math.max(0, -box.top / Math.max(1, total))));
      };
      addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      onCleanup(() => {
        observer.disconnect();
        removeEventListener("scroll", onScroll);
      });
    });
    const order = legalDocuments;
    const at = order.indexOf(doc);
    const previous = at > 0 ? order[at - 1] : undefined;
    const next = at < order.length - 1 ? order[at + 1] : undefined;
    return (
      <>
        <div class="lg-progress" aria-hidden="true" style={{ "--p": String(progress()) }} />
        <div class="lg-wrap lg-layout">
          <aside class="lg-side">
            <div class="lg-side-inner">
              <details class="lg-toc" ref={(el) => {
                toc = el;
                // open beside the text on a computer, folded into the bar on a phone
                onMount(() => {
                  const wide = matchMedia("(min-width: 1001px)");
                  const fit = () => (el.open = wide.matches);
                  fit();
                  wide.addEventListener("change", fit);
                  onCleanup(() => wide.removeEventListener("change", fit));
                });
              }}>
                <summary>
                  <span class="lg-toc-label">{t("legalOnThisPage")}</span>
                  <span class="lg-toc-current" lang={shown() !== language() ? tagOf(shown()) : undefined}>
                    <span class="lg-toc-n">{two(Math.max(0, doc.sections.findIndex((s) => s.id === active())) + 1)}</span>
                    <span>{body(doc.sections.find((s) => s.id === active())?.title ?? doc.sections[0].title)}</span>
                  </span>
                  <svg class="lg-toc-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 9s-4.419 6-6 6-6-6-6-6" /></svg>
                </summary>
                <nav aria-label={t("docContents")} lang={shown() !== language() ? tagOf(shown()) : undefined}>
                  <ol>
                    <For each={doc.sections}>
                      {(section, index) => (
                        <li>
                          <a href={`#${section.id}`} aria-current={active() === section.id ? "true" : undefined} onClick={picked}>
                            <span class="lg-toc-n">{two(index() + 1)}</span>
                            <span>{body(section.title)}</span>
                          </a>
                        </li>
                      )}
                    </For>
                  </ol>
                </nav>
              </details>
              <div class="lg-side-tools">
                <a href={href("/legal")}>
                  <Icon name="grid" />
                  {t("legalAll")}
                </a>
                <button type="button" class="lg-print" onClick={() => print()}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17H5a2 2 0 0 1-2-2v-4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2h-2" />
                    <path d="M7 8V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3M7 14h10v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" />
                  </svg>
                  {t("legalPrint")}
                </button>
              </div>
            </div>
          </aside>
          <article class="lg-article" ref={article} lang={shown() !== language() ? tagOf(shown()) : undefined}>
            <For each={doc.sections}>
              {(section, index) => (
                <section id={section.id} class="lg-section">
                  <h2>
                    <a class="lg-anchor" href={`#${section.id}`} aria-hidden="true" tabindex="-1">
                      {two(index() + 1)}
                    </a>
                    <span>{body(section.title)}</span>
                  </h2>
                  <div class="lg-text">
                    <LegalBody text={body(section.body)} language={language()} />
                  </div>
                </section>
              )}
            </For>
            <aside class="lg-ask" lang={tagOf(language())}>
              <div>
                <h2>{t("legalQuestionsTitle")}</h2>
                <p>{t("legalQuestionsBody")}</p>
              </div>
              <a class="button button-primary" href={`mailto:${mailFor(doc)}`} dir="ltr">
                {mailFor(doc)}
              </a>
            </aside>
            <nav class="lg-pager" aria-label={t("documents")} lang={tagOf(language())}>
              <Show when={previous} fallback={<span />}>
                {(prev) => (
                  <a class="lg-pager-prev" href={href(`/legal/${prev().slug}`)}>
                    <span class="lg-pager-k">
                      <Icon name="arrow" class="directional lg-pager-back" />
                      {t("legalPrev")}
                    </span>
                    <span class="lg-pager-t" lang={titleLang(prev())}>{l(prev().title)}</span>
                  </a>
                )}
              </Show>
              <Show when={next}>
                {(nxt) => (
                  <a class="lg-pager-next" href={href(`/legal/${nxt().slug}`)}>
                    <span class="lg-pager-k">
                      {t("legalNext")}
                      <Icon name="arrow" class="directional" />
                    </span>
                    <span class="lg-pager-t" lang={titleLang(nxt())}>{l(nxt().title)}</span>
                  </a>
                )}
              </Show>
            </nav>
          </article>
        </div>
      </>
    );
  }

  /** The hub: the three documents to start with, then every group, then where to write */
  function Hub() {
    const start = START_HERE.map((slug) => legalDocuments.find((doc) => doc.slug === slug)!);
    return (
      <div class="lg-wrap lg-hub">
        <section class="lg-start" aria-labelledby="lg-start-title">
          <h2 id="lg-start-title" class="lg-kicker">{t("legalStartHere")}</h2>
          <div class="lg-start-grid" data-rise>
            <For each={start}>
              {(doc) => (
                <a class="lg-start-card" href={href(`/legal/${doc.slug}`)}>
                  <span class="lg-start-icon">
                    <Icon name={START_ICON[doc.slug as (typeof START_HERE)[number]]} />
                  </span>
                  <h3 lang={titleLang(doc)}>{l(doc.title)}</h3>
                  <p lang={doc.intro[language()] ? undefined : "en"}>{l(doc.intro)}</p>
                  <span class="lg-start-foot">
                    <span>{l(doc.lastUpdated)}</span>
                    <Icon name="arrow" class="directional" />
                  </span>
                </a>
              )}
            </For>
          </div>
        </section>
        <For each={legalGroups}>
          {(group) => {
            const docs = legalDocuments.filter((doc) => doc.group === group.id && !START_HERE.includes(doc.slug as never));
            return (
              <Show when={docs.length}>
                <section class="lg-group" data-rise>
                  <h2 class="lg-kicker">{t(group.title)}</h2>
                  <ul class="lg-rows">
                    <For each={docs}>
                      {(doc) => (
                        <li>
                          <a href={href(`/legal/${doc.slug}`)}>
                            <span class="lg-row-title" lang={titleLang(doc)}>{l(doc.title)}</span>
                            <span class="lg-row-intro" lang={doc.intro[language()] ? undefined : "en"}>{l(doc.intro)}</span>
                            <Icon name="arrow" class="directional" />
                          </a>
                        </li>
                      )}
                    </For>
                  </ul>
                </section>
              </Show>
            );
          }}
        </For>
        <section class="lg-help" aria-labelledby="lg-help-title" data-rise>
          <h2 id="lg-help-title">{t("legalHelpTitle")}</h2>
          <div class="lg-help-grid">
            <a href={href("/report")}>
              <Icon name="shield" />
              <span>
                <strong>{t("reportTitle")}</strong>
                <span>{t("legalHelpReport")}</span>
              </span>
            </a>
            <a href="mailto:privacy@zrzur.com">
              <Icon name="seal" />
              <span>
                <strong dir="ltr">privacy@zrzur.com</strong>
                <span>{t("legalHelpPrivacy")}</span>
              </span>
            </a>
            <a href="mailto:support@zrzur.com">
              <Icon name="users" />
              <span>
                <strong dir="ltr">support@zrzur.com</strong>
                <span>{t("legalHelpSupport")}</span>
              </span>
            </a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div class="lg">
      <Hero doc={legalDoc} />
      <Show when={legalDoc} fallback={<Hub />}>
        {(doc) => <Policy doc={doc()} />}
      </Show>
    </div>
  );
}
