import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import { buildDefine, readReleaseInfo } from './scripts/release-info.mjs';
import { thirdPartyNotices } from './scripts/third-party-notices.mjs';
import { noticesPages, noticesPagesPlugin } from './scripts/notices-page.mjs';
import { sourcePages, sourcePagesPlugin, sourceRows } from './scripts/source-page.mjs';
import { RELEASES } from './src/releases';
import { LOCALES } from './src/i18n';
import en from './src/locales/en';
import de from './src/locales/de';
import ar from './src/locales/ar';
import fr from './src/locales/fr';
import es from './src/locales/es';
import ru from './src/locales/ru';
import zh from './src/locales/zh';

const here = fileURLToPath(new URL('.', import.meta.url));
const assets = fileURLToPath(new URL('./public/assets', import.meta.url));

// version + git commit + tag of this build; the "source code" link uses it
export const releaseInfo = readReleaseInfo({ dir: here, releaseFile: `${here}package.json` });

/** Fonts and icons served from public/assets, with their licence files */
export const noticeExtras = [
  { name: 'Hugeicons (free, stroke rounded)', dir: assets, files: ['Hugeicons-LICENSE.md'], license: 'MIT', source: 'https://hugeicons.com' },
  { name: 'IBM Plex Sans Arabic (font)', dir: assets, files: ['Plex-Arabic-LICENSE.txt'], license: 'OFL-1.1', source: 'https://github.com/IBM/plex' },
  { name: 'Simple Icons (Apple, Android, Linux marks)', dir: assets, files: ['SimpleIcons-LICENSE.md'], license: 'CC0-1.0', source: 'https://simpleicons.org' },
  { name: 'Alexandria (font, Arabic headings)', dir: assets, files: ['Alexandria-LICENSE.txt'], license: 'OFL-1.1', source: 'https://github.com/Gue3bara/Alexandria' },
  { name: 'IBM Plex Sans (font, Latin and Cyrillic)', dir: assets, files: ['Plex-Latin-LICENSE.txt'], license: 'OFL-1.1', source: 'https://github.com/IBM/plex' },
];

/** The notices as a page in every site language (scripts/notices-page.mjs) */
const packs = { en, de, ar, fr, es, ru, zh } as const;
const noticePages = noticesPages(LOCALES, (code) => packs[code as keyof typeof packs].labels);

/** The /source page in every site language (scripts/source-page.mjs): this build plus the release manifest */
const sourcePageList = sourcePages(LOCALES, (code) => packs[code as keyof typeof packs].labels);


export default defineConfig(({ isSsrBuild }) => ({
  define: {
    __ZRZUR_BUILD__: buildDefine(releaseInfo, 'website'),
  },
  // the --ssr build (src/entry-server.tsx) renders the pages to HTML for
  // scripts/prerender.mjs; it stays in build/ssr and is never served
  plugins: isSsrBuild
    ? [solid({ ssr: true })]
    : // hydratable: the browser takes the prerendered nodes over (src/main.tsx)
      [
        solid({ ssr: true }),
        thirdPartyNotices({ productName: 'Zrzur website', extras: noticeExtras }),
        noticesPagesPlugin(noticePages),
        sourcePagesPlugin(sourcePageList, () => sourceRows({ version: releaseInfo.version, commit: releaseInfo.commit }, RELEASES)),
      ],
  server: { host: '127.0.0.1', port: 14826, strictPort: true },
  preview: { host: '127.0.0.1', port: 14826, strictPort: true },
  // the manifest tells scripts/prerender.mjs which chunk holds each language's words
  build: isSsrBuild ? { target: 'node22', outDir: 'build/ssr', emptyOutDir: true, copyPublicDir: false } : { target: 'es2022', manifest: true },
}));
