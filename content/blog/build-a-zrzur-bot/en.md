---
title: "Build your first Zrzur bot with @zrzur/sdk"
summary: Slash commands, buttons, menus and forms for your server. Create a bot in the Developer Portal, install @zrzur/sdk and answer your first /ping, step by step.
date: 2026-12-12
tags: Zrzur bot, chat bot, slash commands, discord.js alternative, developers
cover: /blog/build-a-zrzur-bot/cover-en.jpg
---
Bots make a server feel alive: they welcome new members, run polls, hand out roles, open tickets and keep order. On Zrzur you build them with **@zrzur/sdk**, and its bot API follows discord.js, so if you have written a Discord bot before, most of what you know carries over.

## What you need

- **Node.js 22.3 or newer** (Deno 2.2 works too). The SDK brings its own TypeScript types and has no native dependencies.
- A Zrzur account and a server of your own to test in. Making a server takes a few seconds, and it is the safe place to try things.

## 1. Create the bot

Open the [Developer Portal](https://developers.zrzur.com), create an application and copy its **token**. The token is the bot's password: keep it in an environment variable, never in your code, and never paste it into a chat.

## 2. Install the SDK

```
npm install @zrzur/sdk
```

## 3. A bot that answers /ping

This is the whole bot. It waits for the `/ping` command and answers "Pong!":

```
import { Client, Events, GatewayIntentBits } from "@zrzur/sdk/bot";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === "ping") {
    await interaction.reply("Pong!");
  }
});

client.login(process.env.ZRZUR_BOT_TOKEN);
```

Register the command once with the REST client (the SDK's README shows how), then start the bot with `ZRZUR_BOT_TOKEN` and `ZRZUR_BOT_ID` set. A bot answers an interaction within 3 seconds, or defers its reply.

## 4. Add it to your server

Invite the bot with the link from its settings in the portal. Try it in your own server first, then share it with others.

## What your bot can do

- **Slash commands** with options, subcommands and autocomplete, and right-click commands on members and messages.
- **Buttons and menus** to pick options, members, roles or channels.
- **Forms:** pop-up forms with text fields, checkboxes, choices and file uploads.
- **Rich messages:** embeds, attachments and layout blocks such as sections, galleries and separators.
- **Events:** new messages, members and more over the gateway, with intents so the bot only receives what it needs.
- **Interactions over HTTP:** no open connection needed. Receive commands at your own HTTPS address, signed with HMAC-SHA256.

## Start from an example

The SDK's repository has complete bots to copy: welcome messages, polls with buttons, self-assigned roles, tickets with a form and a private channel, moderation commands, and a game-night bot that uses everything at once.

Running your own Zrzur server? Point the bot at it with the `apiUrl`, `wsUrl` and `cdnUrl` options of `new Client()`. More on the [developers page](/developers), and please read the [developer terms](/legal/developer-terms) before you publish a bot.
