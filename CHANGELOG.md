# Changelog

All notable changes to the Zrzur website are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow the Zrzur product scheme `YY.M.N` described in the [README](./README.md#releases-and-changelog); release notes are also on [GitHub Releases](https://github.com/zrzur/website/releases).

zrzur.com is published from `beta`, so entries under Unreleased may already be live.

## [Unreleased]

## [27.2.0] - 2027-01-02

Downloads and the release manifest point at the desktop app 27.2.0, and `/desktop/latest.json` tells the Windows app about new versions.

## [27.1.0] - 2027-01-01

Downloads and the release manifest point at the desktop app 27.1.0. What follows goes out with it.

### Added

- `/.well-known/security.txt`: where to report a security problem.
- The pages about features, downloads and self-hosting answer the three questions people ask most, in seven languages, and tell search engines so (`FAQPage`). Every page names its place in the site (`BreadcrumbList`).
- `llms-full.txt`: `llms.txt`, the answers and every post in one plain text, for assistants that read a site in one go. Written at build time.

## [27.0.4] - 2026-12-31

Downloads and the release manifest point at the desktop app 27.0.4. What follows went out with it.

### Added

- A page with every release in plain words, `/releases`, in seven languages, linked in the footer. Its rows are in `src/release-history.ts`.
- The home page moves with the scroll: the app stands up out of the page, headings come word by word, the feature cards slide over one another, the lines of the three steps and the icons are drawn. Nothing moves with reduced motion, and without script the page shows everything.
- Living parts of the app on the home page, drawn as the app draws them: a voice room friends come into, a channel to write in, an event to answer. They run in the page only and send nothing.
- The home page shows how to run an own server.
- Two posts in seven languages: moving a gaming community from Discord in four weeks, and voice chat for weak computers with our own measurements.
- Posts can carry `updated:`, the day their text last changed. It is shown on the page, and used for `dateModified` and the sitemap's `lastmod`.
- Posts can hold tables. On a phone they scroll sideways inside the page.

### Changed

- What the pages say is true today: encrypted calls are tested in Chrome only, the desktop app is a native one in Rust with its real sizes and files, and no page claims that every line of every language was checked by a person.
- The comparison of Discord alternatives is linked from the page about Zrzur as an alternative, and `llms.txt` lists every post.
- The comparison of Discord alternatives opens with one table, checked on the makers' own pages on 31 December 2026, and names what Zrzur still lacks.
- The posts about what Zrzur is, why it exists, what it can do and how it compares each have one purpose now and link to each other. All addresses stay.
- The first text of the home page names what people look for, in every language. Texts about languages say that not every line has been proofread.

### Fixed

- Links inside posts in Arabic, German, French, Spanish, Russian and Chinese that led to the English pages.
- Lists in posts show their bullets and numbers again, and a long address in a post no longer runs off a phone screen.
- French posts use a no-break space before `: ; ? !` and inside « ».
- README: the desktop app lives in [native](https://github.com/zrzur/native).
- The repository's front page is shorter and its README says what is where: documents are in `docs/`, how to contribute and the security policy in `.github/`. Four HTML files that the build never read are gone; the pages themselves are unchanged.

## [27.0.3] - 2026-12-24

Downloads and the release manifest point at the desktop app 27.0.3. The server stays on 27.0.2.

### Changed

- Downloads: Zrzur 27.0.3 for Windows, macOS and Linux, in every language. The web app stays on 27.0.0.

## [27.0.2] - 2026-12-24

Downloads and the release manifest point at the desktop app 27.0.2 and the server 27.0.2.

### Changed

- Downloads: Zrzur 27.0.2 for Windows, macOS and Linux, in every language. The web app stays on 27.0.0.

## [27.0.1] - 2026-12-21

Downloads and the release manifest point at the desktop app 27.0.1.

### Changed

- Downloads: Zrzur 27.0.1 for Windows, macOS and Linux, in every language. The web app and the server stay on 27.0.0; the /source page and the live check hold each running part to its own row in `src/releases.ts`.

## [27.0.0] - 2026-12-19

Downloads and the release manifest point at Zrzur 27.0.0.

### Added

- Blog: Zrzur 27, the new desktop app, in seven languages; "What is new" on the About page and the release notes in search data point to it.
- The native desktop app's update feed at `/desktop/latest.json`, and `scripts/make-desktop-feed.mjs`, which fills it from a signed installer and checks the signature against the key the app trusts. A CI build refuses a feed that still holds placeholders, or whose file differs from the download page.

- A new site design, policies checked against the app, and a guide to installing the app on a phone. ([#28](https://github.com/zrzur/website/pull/28))
- IndexNow and ownership tags, so search engines find the site. ([#29](https://github.com/zrzur/website/pull/29))
- Blog: everything new in Zrzur 26.3.3, and every problem it fixed. ([#26](https://github.com/zrzur/website/pull/26), [#27](https://github.com/zrzur/website/pull/27))
- Downloads and the release manifest for Zrzur 26.3.2 and 26.3.3. ([#22](https://github.com/zrzur/website/pull/22), [#25](https://github.com/zrzur/website/pull/25))

### Changed

- Downloads: every system gets the new native desktop app, the only desktop app from 27 on, from the releases of github.com/zrzur/native: one per-user installer for Windows that replaces the earlier app, a disk image each for Apple silicon and Intel Macs, and `.deb` and `.tar.gz` for Linux (which need a Vulkan driver instead of WebKitGTK). The MSI and the AppImage are gone; one `SHA256SUMS-27.0.0.txt` lists every file. The /source page and the list of repositories name zrzur/native for the desktop app.
- Community Guidelines: names, tokens and credits, invite links and three strikes. ([#23](https://github.com/zrzur/website/pull/23))

### Security

- The site check decodes `&amp;` last, and inline scripts end at `</script >` too. ([#30](https://github.com/zrzur/website/pull/30))

## [26.3.2] - 2026-11-28

### Changed

- Policies of 28 November 2026: mature content by a stated age of 18 or more, and badge applications. ([#20](https://github.com/zrzur/website/pull/20), [#21](https://github.com/zrzur/website/pull/21))
- Downloads for Zrzur 26.3.0. ([#18](https://github.com/zrzur/website/pull/18))

## [26.3.0] - 2026-11-25

### Added

- The website for Zrzur 26.2.0: a new home page, download page, blog and real screenshots of the app, with Arabic and German text in the Arabic and German pages.
- Every page says that Zrzur is built by volunteers. ([#11](https://github.com/zrzur/website/pull/11))
- Privacy Policy: Zrzur Team applications and volunteers.

### Changed

- Release 26.3.0. ([#16](https://github.com/zrzur/website/pull/16), [#17](https://github.com/zrzur/website/pull/17))
- Updated security policy, contributing guide and code of conduct, and GitHub Actions. ([#12](https://github.com/zrzur/website/pull/12), [#13](https://github.com/zrzur/website/pull/13))

### Fixed

- Test assertions flagged by CodeQL are stricter. ([#15](https://github.com/zrzur/website/pull/15))

## [26.1.0-beta.3] - 2026-11-16

### Changed

- Product version 26.1.0-beta.3, the running commits and the desktop downloads.

## [26.1.0-beta.2] - 2026-11-15

### Added

- `/source` shows the commits that are running.
- Privacy Policy: linked accounts (Steam, Twitch, GitHub and Battle.net).

### Changed

- Legal texts after an outside legal audit; German is the binding language. The Plugin Policy is withdrawn.
- The home page title and description, in seven languages, and no "free" in the site's copy.
- Download page: desktop 26.1.0 Beta 2, and Mac files that open, with the current macOS steps.
- CI builds the site as published, runs an accessibility check, and publishing waits for approval and checks every page and installer.

## [26.1.0-beta.1] - 2026-11-14

### Added

- The website in seven languages, each page with only its own words.
- Blog: why Zrzur was built and everything it can do, feature guides, and a post on who runs Zrzur.
- Third-party notices as a page in every site language.
- Ko-fi in the footer.
- `llms.txt`, and a `robots.txt` that names the AI crawlers.

### Changed

- Every policy dated 12 November 2026, with German text for every policy.
- The Privacy Policy names the hosting provider, the sign-up limit, the Turnstile checks and how long support tickets are kept.
- Pages are prerendered, with the stylesheet first and scripts after the first paint.
- Flat surfaces, a blog grid with covers and a language menu.
- Download page: Zrzur 26.1.0 Beta desktop files.

### Fixed

- The public report form loads Cloudflare Turnstile, the captcha the API checks.
- Tap targets of 44 px on phones, and readable download sizes.
- 404 pages, one address per page, and no open redirect.

## [26.0.0] - 2026-11-08

First release of the Zrzur website.

[Unreleased]: https://github.com/zrzur/website/compare/v26.3.2...HEAD
[26.3.2]: https://github.com/zrzur/website/releases/tag/v26.3.2
[26.3.0]: https://github.com/zrzur/website/releases/tag/v26.3.0
[26.1.0-beta.3]: https://github.com/zrzur/website/releases/tag/v26.1.0-beta.3
[26.1.0-beta.2]: https://github.com/zrzur/website/releases/tag/v26.1.0-beta.2
[26.1.0-beta.1]: https://github.com/zrzur/website/releases/tag/v26.1.0-beta.1
[26.0.0]: https://github.com/zrzur/website/releases/tag/v26.0.0
