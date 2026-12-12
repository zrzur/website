---
title: "Move from Discord to Zrzur: bring your community's server over"
summary: How to move from Discord to Zrzur. Copy your channels, categories and roles from a Discord server template, invite your members, set up bots, and follow a simple checklist.
date: 2026-12-12
tags: move from Discord, Discord alternative, Discord server template, migrate Discord server, Discord to Zrzur
cover: /blog/move-from-discord/cover-en.jpg
---
Moving a community from Discord to another app sounds like weeks of work. With Zrzur it is mostly an afternoon: you copy your server's structure from a Discord server template, invite your people with one link and set up the rest step by step. This guide shows how to move from Discord to Zrzur, what comes over, what stays behind, and what to check before you open the doors.

Zrzur is an independent project and is not affiliated with Discord.

## What stays familiar

Your members will not have to learn a new app. Zrzur works the way they already know:

- **Servers** with **categories** and **channels**: text, voice, forums and threads.
- **Roles and permissions** for the whole server or one channel at a time.
- **Voice channels** you drop into, **screen sharing** and **stage channels**.
- The message formatting people know from Discord, on top of Markdown, plus emoji, reactions and replies.

We explain why we kept this layout in [why Zrzur looks familiar](/blog/why-it-looks-familiar).

## Copy your server's channels and roles from Discord

You do not have to rebuild your server by hand. Discord can turn a server's structure into a **server template**, and Zrzur can read it.

**In Discord:**

1. Open **Server Settings**, then **Server Templates**.
2. Give the template a name and press **Generate Template**.
3. Copy the template link.

**In Zrzur:**

1. [Open Zrzur](https://app.zrzur.com) and press the plus button in the server list to make a server.
2. Under **Or start ready-made**, choose **Copy a server setup**.
3. Paste the template link and press **Read the template**. If the link cannot be read, choose **No link? Paste the template text instead** and follow the short instructions.
4. Zrzur shows **what will be built**: the number of categories, channels and roles, every channel under its category and the roles, highest first. Nothing exists yet at this point.
5. Add an icon and a name, agree to the rules for server owners and press **Build the server**.

**Zrzur never asks for your Discord password**, and nothing changes in your Discord server. Only copy a server you run or have permission to copy.

## What comes over, and what stays behind

**Comes over:** categories, channels, roles, their colours and the permissions Zrzur has a match for.

**Stays behind:** messages, members, bots, files and pins. Voice quality settings, the AFK channel and the server picture do not come over either. A template has no emoji, so you add your own after the server is built.

Before you build, a **Will not come over** list tells you exactly what was left out, for example channels of a kind Zrzur cannot build, permissions set for single members, or names that were too long. Age-restricted channels stay age-restricted and follow Zrzur's age rules.

After the build, **Bring your emoji** lets you add them from your computer. Save your server's emoji images from Discord, then choose the files in Zrzur. Each file's name becomes the emoji's name. A server can have up to 250 emoji.

## Check roles and permissions

Permissions are matched as closely as Zrzur can. Check them before you invite people. Two things need a look:

- **Control is held back.** Managing the server, its roles and its permissions is not copied. Roles that had it are marked **Control held back**, and you switch it on yourself in **Server settings → Roles**.
- **Roles start empty.** Nobody has a role until people join, so give them out in **Server settings** once your members arrive. A role that belonged to a Discord bot can be removed there.

A Zrzur server holds up to 500 channels and 250 roles. If your template has more, the preview tells you what was left out.

## Invite your members

When the server is ready, Zrzur gives you an **invite link** and **a message for your old community** that you can edit. Zrzur posts nothing anywhere: you copy the message and post it yourself, in the place your community already reads.

Invite links work in any browser, so people do not need to install anything. They open the link, choose a name and are in the server; they confirm their email afterwards. If they want the app, they find it on the [download page](/download).

You do not have to move everyone at once. Many communities start with one channel or a weekly voice call and grow from there.

## Bots: what exists and what to do

Your Discord bots stay behind, because they are built for Discord. In Zrzur you have three options:

- **Find a bot** in **Discover**, which lists public servers and bots. A verified bot carries a clear tag.
- **Use webhooks** to let another service post into a channel.
- **Build your own** with **@zrzur/sdk**. Its bot API follows discord.js, so if you have written a Discord bot, most of what you know carries over: slash commands, buttons, menus and forms. Start with [build your first Zrzur bot](/blog/build-a-zrzur-bot) or the [developers page](/developers).

## What is different in Zrzur

- **Open source** under the AGPL licence: [the code is on GitHub](https://github.com/zrzur).
- **Hosted in the EU**, with no advertising based on profiling.
- **Seven languages**, with Arabic from the ground up and proper right-to-left.
- **Built-in tools for communities:** a lobby, welcome questions that hand out roles, events, AutoMod, and tournaments and teams.
- **End-to-end encrypted direct messages and group chats** for those who turn it on. Server channels are not end-to-end encrypted, so your moderators can still read them. More in [privacy and security in Zrzur](/blog/zrzur-privacy-security).

## A practical checklist to move from Discord

1. Make a server template in Discord and copy its link.
2. In Zrzur, choose **Copy a server setup**, paste the link and read the preview.
3. Build the server, then check every role's permissions.
4. Switch on control for your admin roles yourself.
5. Bring your emoji.
6. Set up the lobby, rules, welcome questions and AutoMod.
7. Add or build the bots you need.
8. Post your invite link and your message to your old community.
9. Hand out roles as people arrive.

## What next

[Open Zrzur](https://app.zrzur.com) and copy your server setup. Then read [how to set up a community server](/blog/set-up-community-server) for the lobby and welcome questions, and [how to moderate your server](/blog/moderate-your-server) before the first wave of members. Still deciding? See [Zrzur as a Discord alternative](/blog/discord-alternative) or every [feature](/features).
