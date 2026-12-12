---
title: "Contribute to Zrzur: help build an open-source Discord alternative"
summary: Zrzur is open source and built by volunteers. How to contribute: report bugs and ideas, translate, write code, design and sign off your commits.
date: 2026-12-12
tags: contribute to open source, open source Discord alternative, Zrzur GitHub, translate Zrzur, AGPL
cover: /blog/contribute-to-zrzur/cover-en.jpg
---
Zrzur is an open-source Discord alternative, and anyone can help build it. You do not have to write code: a clear bug report, a better sentence in your language or a fresh pair of eyes on a design all count. This post shows every way to contribute to Zrzur, and what to know before you start.

## Open source, built by volunteers

The code of the server, the apps and this website is public on [GitHub](https://github.com/zrzur). There is no company and no full-time team behind Zrzur: volunteers build it beside work and study. That means two things for you. Your help really changes things, and replies and reviews can take a while. Please be patient with the people on the other side.

## Report bugs and suggest ideas

The quickest way to help is to tell us what went wrong.

- **In the app:** open **Settings → Feedback & reports** and choose **Report a bug**. You can follow the status of your report there, and verified reports earn the **Bug Hunter** badge. For an idea, choose **Suggest a feature or send feedback**: people read it, and you get the answer in Contact support.
- **On GitHub:** open an issue in the repository the problem belongs to and choose a form.
- **Security problems** never go in a public issue. Send a private security report from **Report a bug**, or follow the repository's security policy.

A good report says what you did, what you expected and what happened instead, on which device and in which version. A screenshot helps, as long as it shows nobody's private messages.

## Translate Zrzur

Zrzur speaks seven languages: English, Arabic, German, French, Spanish, Russian and Simplified Chinese. Arabic is not an afterthought: every screen reads right to left, in Modern Standard Arabic.

The app's text lives in the [web repository](https://github.com/zrzur/web) as `.po` files, one per language, managed with Lingui. English is the source. Every change to the app brings its new text in English, Arabic and German, and an automatic check stops a change when an Arabic or German line is missing. French, Spanish, Russian and Chinese are where help counts most right now.

You can help in two ways:

- **Without code:** if a line reads badly in your language, tell us how it should read through **Suggest a feature or send feedback**.
- **With a pull request:** edit the `messages.po` file of your language and open a pull request.

## Write code

These are the public repositories:

- **backend** (Rust): the API, real-time events, files and media.
- **web** (Solid.js): the app in the browser.
- **desktop** (Tauri): the app for Windows, macOS and Linux.
- **sdk-js** (TypeScript): the library for bots and apps.
- **self-hosted** (Docker): run your own Zrzur server.
- **website** (Solid.js): the source of this website.

Start with the repository's README and its `CONTRIBUTING.md`. In the web and backend repositories you branch from `beta` and open your pull request into `beta`. Keep one topic per pull request, run the build and the tests the README lists, and never commit passwords, keys, tokens, `.env` files or real configuration. Public repositories also check every file against a reviewed list, so nothing private is published by mistake; `CONTRIBUTING.md` explains the one command to run.

## Sign off every commit

Every commit must be signed off with the Developer Certificate of Origin. It is one flag:

```
git commit -s -m "Short description of the change"
```

By signing off you confirm that you wrote the change, or have the right to submit it under the repository's licence. Git adds a `Signed-off-by` line with your name.

## The licence in plain words

Most of Zrzur is under the **AGPL-3.0**, a free-software licence. You may use the code, study it, change it and share it. The one condition that matters most: if you change Zrzur and run it as a service for other people, you must offer those people the source of your changed version. That keeps Zrzur and every copy of it open. Zrzur is built on Stoat (formerly Revolt), and its copyright notices and credits stay in place. The bot library, `@zrzur/sdk`, is under the MIT licence. Whatever you contribute is published under the licence of the repository you contribute to.

## Design, docs and testing

Code is only part of the work. Designers, testers and writers are welcome too.

- **Design:** Zrzur's look is flat and calm. Ideas that polish what is there are worth more than a new layout.
- **Docs:** every repository has a README, and the SDK has a full guide. If something confused you, a short fix to the docs helps the next person.
- **Testing:** try new versions on your devices and report what breaks, especially in Arabic and on phones.
- **Self-hosting:** run Zrzur on your own server and tell us what you learn. The [self-hosting guide](/blog/self-host-zrzur) shows how.
- **Bots:** build a bot and share it with other communities. Start with [your first Zrzur bot](/blog/build-a-zrzur-bot).

## A few ground rules

The repositories follow a Code of Conduct: be kind, and assume good intent. Report Zrzur problems to Zrzur, not to the Stoat team. And please do not pressure volunteers over late replies; respectful questions are always welcome.

## What next

Pick one small thing and start: [open Zrzur](https://app.zrzur.com) and report the first bug you meet, or browse [the code on GitHub](https://github.com/zrzur). Read [who keeps Zrzur running](/blog/support-zrzur) to see what else helps, and [what Zrzur is](/blog/what-is-zrzur) if you are new. The [support page](/support) and the [developers page](/developers) have more.
