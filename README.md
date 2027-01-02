<!-- zrzur-publication -->
<p align="center">
  <a href="https://zrzur.com"><img src="https://zrzur.com/brand/favicon.svg" alt="Zrzur" width="96"></a>
</p>

<h1 align="center">Zrzur Website</h1>

<p align="center">The source of zrzur.com, built with Solid.js, TypeScript and Vite.</p>

<p align="center">
  <a href="https://github.com/zrzur/website/releases/latest"><img src="https://img.shields.io/github/v/release/zrzur/website?label=release" alt="Latest release"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/zrzur/website" alt="License: AGPL-3.0"></a>
  <a href="https://github.com/zrzur/website/actions/workflows/ci.yml"><img src="https://github.com/zrzur/website/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="https://github.com/zrzur/website/actions/workflows/publish.yml"><img src="https://github.com/zrzur/website/actions/workflows/publish.yml/badge.svg?branch=beta" alt="Publish the website"></a>
</p>

<p align="center">
  <a href="https://zrzur.com">Website</a> ·
  <a href="https://app.zrzur.com">Open the app</a> ·
  <a href="https://developers.zrzur.com">Developers</a> ·
  <a href="https://github.com/zrzur/website/releases">Every release</a> ·
  <a href="https://zrzur.cc/zrzur">Official server</a> ·
  <a href="https://github.com/zrzur/zrzur">Zrzur on GitHub</a>
</p>

## What is this

This repository is the public website of [Zrzur](https://zrzur.com), an open-source chat platform for friends and communities. It introduces the product, links to the [web app](https://github.com/zrzur/web), offers the [desktop app](https://github.com/zrzur/native) for download, and holds the blog and the legal pages. The pages are rendered to static files at build time.

## Features

- Home, features, download, guide, blog and the legal pages
- Seven languages, with Arabic from right to left
- Static pages rendered at build time, with a sitemap and a site check
- Blog posts in Markdown under `content/blog/`, published by CI
- Fonts and icons served locally: no Google Fonts or other remote font request

## Getting started

Needs Git and Node.js 24.

```bash
git clone https://github.com/zrzur/website.git
cd website
npm ci
npm test
npm run build
npm run preview
```

The preview is at http://127.0.0.1:14826/.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 14826 |
| `npm test` | Content, translation and legal-page tests |
| `npm run check` | Type check |
| `npm run build` | Static site in `dist/`, then checks every page, link and anchor in it |
| `npm run preview` | Serve `dist/` locally |

## Configuration

The public addresses are optional and go in `.env.local`; [`.env.example`](./.env.example) lists them. Nothing is filled in by default.

### Hosting

`dist/` is plain static files. The host needs a fallback to `index.html` for addresses that have no file of their own.

## What is where

| Folder or file | What it is |
| --- | --- |
| [`src/`](./src) | Pages and components |
| [`src/locales/`](./src/locales) | The texts, one file per language |
| [`content/blog/`](./content/blog) | Blog posts in Markdown ([how to write one](./content/blog/README.md)) |
| [`public/`](./public) | Images, fonts and other files served as they are |
| [`scripts/`](./scripts) | Sitemap, static rendering and site checks |
| [`test/`](./test) | Tests |
| [`docs/`](./docs) | Where the pictures and fonts come from, licences and changes |
| [`.github/`](./.github) | Checks that run on GitHub, how to contribute, and how to report a security problem |
| [`index.html`](./index.html) | The page every address is made from |
| [`package.json`](./package.json), [`package-lock.json`](./package-lock.json), [`vite.config.ts`](./vite.config.ts), [`tsconfig.json`](./tsconfig.json) | The packages and the build settings |
| [`.env.example`](./.env.example) | The optional settings, with no values |
| [`PUBLIC_SOURCE_MANIFEST.json`](./PUBLIC_SOURCE_MANIFEST.json) | The list of reviewed files; `scripts/publication_guard.py` checks it |
| [`CHANGELOG.md`](./CHANGELOG.md) | What changed in every version |
| [`LICENSE`](./LICENSE), [`NOTICE`](./NOTICE) | The licence, and where the code comes from |

## Releases and changelog

- What changed: [CHANGELOG.md](./CHANGELOG.md). Release notes: [GitHub Releases](https://github.com/zrzur/website/releases).
- Zrzur products share one version in the form **YY.M.N**: the year (`26` is 2026), the release line within that year, and the release in that line. For example `26.3.2`. Pre-releases add `-beta.N`. Tags are `v` plus the version, such as `v26.3.2`.
- `beta` is published to zrzur.com by the [Publish the website](https://github.com/zrzur/website/actions/workflows/publish.yml) workflow; `main` holds the released source.

## Contributing

Read [CONTRIBUTING.md](./.github/CONTRIBUTING.md) first. Open pull requests into `beta`, keep changes focused and keep the attribution. This project follows the [Code of Conduct](https://github.com/zrzur/.github/blob/main/CODE_OF_CONDUCT.md).

## Security

Do not open a public issue for a security problem. Follow [SECURITY.md](./.github/SECURITY.md).

## License

Zrzur is an independent chat platform based on the open-source Stoat software (formerly Revolt), licensed under AGPL-3.0 or later. Zrzur is not affiliated with Stoat, stoat.chat or Revolt Platforms Ltd. Please do not report Zrzur issues to the Stoat team.

- Licence: see [LICENSE](./LICENSE).
- Notices and changes: [NOTICE](./NOTICE), [docs/ASSET-NOTICES.md](./docs/ASSET-NOTICES.md) (images and other assets), [MODIFICATIONS.md](./docs/MODIFICATIONS.md), [THIRD-PARTY-LICENSES.md](./docs/THIRD-PARTY-LICENSES.md).

## Links

- Website: https://zrzur.com
- Web app: https://app.zrzur.com
- Developers: https://developers.zrzur.com
- Official server: https://zrzur.cc/zrzur
- Other repositories: [backend](https://github.com/zrzur/backend) · [web](https://github.com/zrzur/web) · [native](https://github.com/zrzur/native) · [mobile](https://github.com/zrzur/mobile) · [sdk-js](https://github.com/zrzur/sdk-js) · [self-hosted](https://github.com/zrzur/self-hosted)
