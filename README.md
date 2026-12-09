<!-- zrzur-publication -->
<p align="center">
  <a href="https://zrzur.com"><img src="https://zrzur.com/brand/favicon.svg" alt="Zrzur" width="96"></a>
</p>

<h1 align="center">Zrzur Website</h1>

<p align="center">The source of zrzur.com: home, features, download, guide, blog and the legal pages.</p>

<p align="center">
  <a href="https://github.com/zrzur/website/releases/latest"><img src="https://img.shields.io/github/v/release/zrzur/website?label=release" alt="Latest release"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/zrzur/website" alt="License: AGPL-3.0"></a>
  <a href="https://github.com/zrzur/website/actions/workflows/ci.yml"><img src="https://github.com/zrzur/website/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
</p>

<p align="center">
  <a href="https://zrzur.com">Website</a> ·
  <a href="https://app.zrzur.com">Open the app</a> ·
  <a href="https://developers.zrzur.com">Developers</a> ·
  <a href="https://zrzur.cc/zrzur">Official server</a>
</p>

The source of [zrzur.com](https://zrzur.com): home, features, download, guide, blog and the legal pages, in seven languages. Built with Solid.js, TypeScript and Vite, and rendered to static pages at build time.

## Quick start

```bash
git clone https://github.com/zrzur/website.git
cd website
npm ci
npm test
npm run build
npm run preview
```

Needs Git and Node.js 24. The preview is at http://127.0.0.1:14826/.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 14826 |
| `npm test` | Content, translation and legal-page tests |
| `npm run check` | Type check |
| `npm run build` | Static site in `dist/`, then checks every page, link and anchor in it |
| `npm run preview` | Serve `dist/` locally |

## Configuration

The public addresses are optional and go in `.env.local`; [`.env.example`](./.env.example) lists them. Nothing is filled in by default.

## Hosting

`dist/` is plain static files. The host needs a fallback to `index.html` for addresses that have no file of their own.

## What is inside

| Path | Role |
| --- | --- |
| `src/` | Pages and components |
| `src/locales/` | The texts, one file per language |
| `content/blog/` | Blog posts in Markdown |
| `public/` | Images, fonts and downloads |
| `scripts/` | Sitemap and static rendering |

## Contributing and security

- Contributing: [CONTRIBUTING.md](./CONTRIBUTING.md). Open pull requests into `beta`.
- Security reports: [SECURITY.md](./SECURITY.md).
- Code of conduct: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

## Licence and origin

Zrzur is an independent chat platform based on the open-source Stoat software (formerly Revolt), licensed under AGPL-3.0 or later. Zrzur is not affiliated with Stoat, stoat.chat or Revolt Platforms Ltd. Please do not report Zrzur issues to the Stoat team.

- Licence: see [LICENSE](./LICENSE).
- Notices and changes: [NOTICE](./NOTICE), [NOTICE.md](./NOTICE.md) (images and other assets), [MODIFICATIONS.md](./MODIFICATIONS.md), [THIRD-PARTY-LICENSES.md](./THIRD-PARTY-LICENSES.md).
