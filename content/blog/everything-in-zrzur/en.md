---
title: "Zrzur from A to Z: what it is and every feature, explained"
summary: What Zrzur is, why it exists and every feature of Zrzur 27, from servers, voice and tournaments to encrypted messages, bots and self-hosting, each with its own guide.
date: 2026-12-12
updated: 2026-12-31
cover: /blog/everything-in-zrzur/cover-en.jpg
tags: Zrzur features, what is Zrzur, Zrzur guide, Discord alternative, open source chat app
---
Zrzur (زرزور, Arabic for starling) is an open-source group chat app where friends and communities talk in text, by voice and on a shared screen. This page explains every feature of Zrzur as of version 27, a few sentences each, with a link to the guide that covers it in depth. Read it top to bottom, or jump to the part you need.

## What Zrzur is, and why it exists

A starling never lives alone: it flies in huge flocks and talks to the others in many voices. Zrzur is built on the same idea, a home for groups of people, from three friends who play together to a large community with its own rules and events.

Three things guide how we build it:

- **Familiar on purpose.** Servers along the side, channels next to them, the conversation in the middle. If you know Discord, you already know your way around; we explain why in [why it looks familiar](/blog/why-it-looks-familiar).
- **Arabic first, among seven languages.** Every screen reads right to left in Arabic.
- **Open and independent.** The code is public, there are no ads and no investors, and volunteers build it.

The longer story is in [why Zrzur exists](/blog/why-zrzur), and a short introduction is in [what is Zrzur](/blog/what-is-zrzur). If a word like "server" or "role" is new to you, keep [Zrzur's words explained](/blog/zrzur-words-explained) open beside this page. To check quickly whether a feature is there, use [Zrzur features at a glance](/blog/zrzur-features).

## Getting started

Open [Zrzur in your browser](https://app.zrzur.com), create an account with your email address, and you are in. An invite link is all a new person needs: they open it, pick a name and join the server, then confirm their email afterwards. [Getting started with Zrzur](/blog/zrzur-getting-started) walks through the first steps.

Coming from Discord? Make a server template there, paste it into Zrzur, and you get a new server with the same channels, categories and roles. Zrzur never asks for your Discord password and copies no messages. [Moving from Discord](/blog/move-from-discord) explains each step.

## Servers, channels and roles

A **server** is the home of a group. **Channels** keep each topic in its place, **categories** group them, and a **lobby** greets newcomers with the server's banner and its most important channels. Besides text and voice channels there are stage channels, forum channels and **tickets**, where a member opens a private conversation with the server's team. Servers can have up to 500 channels, 250 roles and 250 emoji.

**Roles** decide who reads, who writes and who manages, for the whole server or channel by channel. Newcomers can answer a few questions about their interests and get the matching roles at once. Read [how to set up a community server](/blog/set-up-community-server) and [roles and permissions](/blog/roles-and-permissions).

A server can also take **applications**, for example to join its staff: managers build a form, reviewers vote and leave private notes, then accept or refuse. Accepted people get the roles the server chose. See [server applications](/blog/server-applications).

## Messages, forums and threads

Messages have formatting, replies, reactions, emoji, GIFs, **stickers**, polls and up to ten attachments. You can pin a message, forward it, save it for later, or ask Zrzur to **remind you** of it at a time you pick.

- **Scheduled messages:** write now and send later.
- **Silent messages:** send without waking anyone up.
- **Forum channels:** longer topics as posts with their own replies, sorted by tags.
- **Threads:** discuss one message without filling the channel. On a computer, threads, pins and search open beside the conversation.

**Direct messages** work with one person or a small group, outside any server, and you can pin the ones you use most. [Messages in Zrzur](/blog/messages-in-zrzur) covers all of it.

## Voice, screen sharing and stages

**Voice channels are always open:** click one to join, talk, and leave when you are done. From a call you can share your screen or a single window, or turn on your camera and **blur your background** or put a picture behind you. Every voice room has its own chat beside the call.

For a clear voice there are noise suppression and push to talk. The **soundboard** plays short sounds into a call, your own or from a library of 115. A **stage** is for talks with an audience: a few people speak, and listeners ask to speak. Servers can also let members open a voice room of their own with one click.

If you play, **Zrzur Voice** is a small voice-only app with your voice rooms, the room's chat and screen sharing, in about 15 MB of memory; [get it on GitHub](https://github.com/zrzur/voice/releases/latest). The full guide is [voice chat and screen sharing](/blog/voice-chat-screen-sharing). Since 27.0.2 the desktop app has a voice window of its own too: a small window with only your rooms, the call and its chat.

## Events and your calendar

Plan a game night, a stream or a meeting as an **event** with a time, a place and a description. Members see what is coming in a list and a calendar and say whether they will be there. Home opens with **Your calendar**: your events, your tournaments and private entries only you can see. Read [events and the calendar](/blog/events-and-calendar).

## Tournaments, leagues and teams

Servers that play can run **tournaments** inside Zrzur: single or double elimination, leagues, or groups followed by a knockout. There are sign-ups, check-in, a live bracket, map bans, score reports with screenshots and referees, and results are posted in the server's channel. Since 26.5, **leagues** run in seasons with a table.

Players form **teams** with a crest, a name and a tag that shows beside their name. Discover has tabs for tournaments and for teams that are recruiting. Everything is in [tournaments and teams](/blog/tournaments-and-teams).

## Moderation and safety for communities

A community needs tools to stay pleasant, and they are built in: **AutoMod** stops messages that break your rules, **slowmode** calms a busy channel, **timeouts** silence a member for a while, bans remove them, and the **audit log** records who changed what. During a raid you can pause invites or messages with one click.

Anyone can report a message or a member to the server's team, and illegal content to us through the [report form](/report). Read [moderate your server](/blog/moderate-your-server).

## Discover: grow your community

**Discover** lists public servers by topic, with search by name and tag. Server owners can ask to be listed, and every listing is reviewed first. Since 26.5, a server can have a **public page** that people read before they join. See [grow on Discover](/blog/grow-on-discover).

## Privacy and security

Zrzur's privacy features, in short:

- **End-to-end encrypted direct messages and group chats.** Turn it on and only the people in the conversation can read it, not us. It uses MLS, an open standard. Messages in **server channels are not end-to-end encrypted**, so a community's moderators can read their own channels.
- **Encryption at rest:** email addresses and uploaded files are stored encrypted, on servers in Frankfurt.
- **Passkeys and two-step sign-in.** If your email or password is changed, the email we send has a "This wasn't me" link that undoes it.
- **A quiet inbox:** likely spam goes to its own folder, message requests stay quiet until you accept them, and limits stop mass messages and spam friend requests.
- **Sensitive media filter:** pictures that may be sensitive stay blurred until you choose to see them.
- **Private profile:** others see only your plain picture, your name and your username.

You can see where you are signed in, export your data or delete your account in the settings, and we don't show advertising based on profiling. The details are in [privacy and security in Zrzur](/blog/zrzur-privacy-security) and [private chat in the EU](/blog/private-chat-eu).

## Make it yours

Your **profile** has a banner, badges, your team tag and the accounts you link, such as Steam, Spotify, Xbox, PlayStation or Bluesky. Servers can give a role to people who linked an account (**linked roles**), and you can ask to join a friend's game from Zrzur. **Zrzur Designs** adds profile designs and frames for your picture.

Pick one of eight dark themes or a light one, an accent colour, and keyboard shortcuts for almost everything. There is an **accessibility** page in the settings, **Save data** for slow connections, notes that follow you to every device, and tabs inside the app if you like them. See [make Zrzur yours](/blog/make-zrzur-yours).

## On every device

Zrzur runs in any recent browser. The desktop app for Windows, macOS and Linux is a native app written in Rust, with no browser inside, and on Windows it has a game overlay that shows who is in your call. There is no phone app in the stores yet: you open Zrzur in your phone's browser and add it to your home screen, where it opens like an app. Get it from the [download page](/download), and read [Zrzur on every device](/blog/zrzur-on-every-device).

## Seven languages, Arabic first

Zrzur speaks English, Arabic, German, French, Spanish, Russian and Simplified Chinese, and the app's texts are translated into all of them. Arabic is not an afterthought: layouts, tournament brackets and nameplates mirror right to left, and Arabic names read in their own direction. Read [an Arabic chat app](/blog/arabic-chat-app).

## Bots, webhooks and the API

Bots can welcome members, answer questions or post updates, with slash commands, buttons and forms. **Webhooks** let another service post into a channel. The [developer page](/developers) shows a working bot in fifteen lines with the [@zrzur/sdk package](https://www.npmjs.com/package/@zrzur/sdk). Start with [build a Zrzur bot](/blog/build-a-zrzur-bot), then read [the API and webhooks](/blog/zrzur-api-webhooks).

## Run your own Zrzur

Zrzur is open source, so you can run it on your own Linux server with Docker Compose. The [self-hosting page](/selfhost) lists what you need and compares your own server with zrzur.com, and [self-host Zrzur](/blog/self-host-zrzur) is the step-by-step guide.

## Open source, and how to help

Zrzur is open source under the AGPL-3.0, with its code on [GitHub](https://github.com/zrzur). It is built on Stoat (formerly Revolt), and we keep its licences and the credit to its contributors. The [source page](/source) shows which version of each part is running.

You can help by translating, reporting bugs, building bots or telling friends. Read [contribute to Zrzur](/blog/contribute-to-zrzur) and [support Zrzur](/blog/support-zrzur).

## What's new, and where to start

The newest release is described in [Zrzur 27](/blog/zrzur-27), and the [features page](/features) shows everything at a glance.

1. [Open Zrzur](https://app.zrzur.com), or [download the app](/download).
2. Create your account and choose your language.
3. Join a server through an invite link, find one in Discover, or create your own and invite your friends.

If something does not work as it should, [tell us](/legal/contact). Zrzur is built by volunteers, and every report helps.
