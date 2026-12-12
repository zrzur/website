---
title: "Roles and permissions on Zrzur, explained simply"
summary: How Zrzur roles and permissions work: colours, role order, channel and category overrides, linked roles and ready setups for moderators, members, muted and verified people.
date: 2026-12-12
tags: Zrzur roles, server permissions, Discord roles alternative, channel permissions, moderator role
cover: /blog/roles-and-permissions/cover-en.jpg
---
Roles decide who can do what in your server: who reads a channel, who writes in it, who moderates. This guide explains Zrzur roles and permissions in plain words, from your first role to private categories, role order and linked roles, with ready setups you can copy.

## What a role is

A role is a name for a group of members, with a set of permissions and a colour. You find them in **Server settings → Roles**. Press **Create role**, give it a **Role name**, then pick what it may do. A server can have up to 250 roles.

Before any role, there is **Everyone**: the **Default permissions** that every member has, roles or not. Keep them modest. Each role you give someone then adds rights on top.

Give and remove roles from the member list, or let people pick their own with welcome questions, as our guide to [setting up a community server](/blog/set-up-community-server) shows.

## Colours, icons and showing roles separately

In the role's settings you can choose:

- **Role colour**: members' names take it in the server. A role colour wins over a person's own name colour, though their font and effect stay.
- **Role icon**: a small picture shown next to members' names.
- **Show members separately**: lists the role's members in their own group in the member list, for example your team at the top.

## The permissions that matter most

There are many permissions, grouped by what they touch. These are the ones to think about first:

- **View channel**, **Send messages** and **Read message history**: the basics of reading and writing.
- **Connect** and **Speak**: joining voice channels and talking in them.
- **Manage messages**: delete and pin other people's messages.
- **Timeout members**, **Kick members** and **Ban members**: moderation, and only on lower-ranking members.
- **View audit log**: see who changed what on the server.
- **Assign roles**: give lower-ranked roles to lower-ranking members.
- **Manage roles**, **Manage permissions**, **Manage channels** and **Manage server**: change the server itself. Together they are close to full control.
- **Administrator**: every right in every channel, private ones too. Only an administrator or the owner can give it. Give it only to people you trust.
- **Mention everyone** and **Invite others**: worth keeping for trusted roles in big servers.

## Channel and category overrides

Server-wide permissions are the starting point. A channel or a category can change them with **overrides**. For each permission, a role gets one of three choices:

- **Allow**: this role may, here.
- **Deny**: this role may not, here.
- **Default (inherit)**: nothing changes; the role keeps what it has.

Make a channel private and only the roles you let in can see it. The server owner and administrators always see every channel. You can also add **member overrides** for single people.

Set overrides on a **category** and every channel inside **follows the category**, until you change permissions on the channel itself. Changed one by mistake? Press **Follow category**: the channel's own role permissions are removed and it uses the category's again.

## How role order works

In **Server settings → Roles**, roles are listed highest first. Drag them to reorder: a role higher in the list ranks above the ones below it.

Order matters in two ways:

- **When roles disagree, the higher one wins.** If one of your roles allows something in a channel and a higher one denies it, the deny counts.
- **You can only act below yourself.** Nobody can change a role at or above their own highest role, or kick, ban or time out someone with a higher role.

So keep your admin role at the top, moderators under it, and ordinary roles below.
The person who created the server is its **owner**. The owner has every right, sees every channel and can't be kicked, banned or timed out by anyone. Ownership can be handed to someone else with **Transfer ownership**; the new owner can then remove you, so be sure.

## Linked roles

New in Zrzur 26.5: a role can be a **linked role**. In the role's settings, choose a service under **Linked role**. Members who have linked an account on that service, in **Settings → Connections**, can take the role themselves from **Edit your identity** in the server menu, and they lose it when they unlink. Linked roles only work for roles without moderator permissions.

## Common setups

- **Moderator**: Manage messages, Timeout members, Kick members, View audit log, perhaps Ban members and Bypass slowmode. Not Administrator.
- **Member**: a role every newcomer gets on joining, or after the rules and welcome questions. Give it View channel and Send messages in the community channels, and keep Everyone limited.
- **Muted**: a role with **Deny** on Send messages and Speak, set on your categories so every channel follows. Rank it above the member role so its deny wins. For short breaks, a **timeout** is often simpler.
- **Verified**: a role you hand out once someone has proved who they are, for example after an application. Let it into a channel that everyone else can't see.

Before you save, use **View as role**: it shows the channels and actions a role has. Only your view changes, so nothing breaks while you check.

## Mistakes to avoid

- Giving **Administrator** to a helper. Pick the exact permissions instead.
- Putting a new role **above** your own: you can no longer change it.
- Too much in **Everyone**. Every member, including a stranger with an invite link, gets it.
- Changing many channels one by one. Set the category, and let channels follow it.
- Leaving **Everyone can post under another name** on. Members could then write as "Admin". Unless your server needs it, give it to one role only.

## What next

Read how to [keep your server safe](/blog/moderate-your-server) with AutoMod, slow mode and timeouts, and how to let people in with [server applications](/blog/server-applications). New words? See [the words of Zrzur explained](/blog/zrzur-words-explained), and everything else in [what is in Zrzur](/blog/everything-in-zrzur). Ready? [Open Zrzur](https://app.zrzur.com) and make your first role.
