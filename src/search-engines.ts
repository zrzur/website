/**
 * What search engines need from zrzur.com beyond the pages themselves.
 *
 * Ownership: Google Search Console and Bing Webmaster Tools each hand the
 * owner a code to prove the site is theirs. Checking by DNS (a TXT record at
 * the domain) is the better way and needs nothing here; when a code for the
 * page tag is wanted instead, paste it below and the home page in every
 * language carries it as a <meta> tag. These codes are public by design.
 *
 * IndexNow: after each publish the build tells Bing, Yandex, Seznam and
 * Naver which pages exist (scripts/indexnow.mjs), so new and changed pages
 * are read within hours, not weeks. The key is public by design too: the
 * engines check it at https://zrzur.com/<key>.txt.
 */
export const SEARCH_VERIFICATION = {
  /** Google Search Console, "HTML tag" method: the content="…" value */
  google: "",
  /** Bing Webmaster Tools, "Meta tag" method: the content="…" value */
  bing: "",
};

export const INDEXNOW_KEY = "0ea1fc7885f907a1c9afb97eb78fee55";
