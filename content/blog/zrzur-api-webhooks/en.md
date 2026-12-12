---
title: "Zrzur API and webhooks: a developer's guide beyond your first bot"
summary: The Zrzur API for developers: the HTTP API and real-time events, webhooks with embeds, Sign in with Zrzur through OAuth2, rate limits and the Developer Terms.
date: 2026-12-12
tags: Zrzur API, webhooks, OAuth2 sign in, chat API, developers
cover: /blog/zrzur-api-webhooks/cover-en.jpg
---
Your first bot is running; what comes next? This guide walks through the rest of the Zrzur API: the HTTP API and real-time events, webhooks that post into a channel with a single request, "Sign in with Zrzur" for your website, the rate limits and the Developer Terms. If you have not built a bot yet, start with [your first Zrzur bot](/blog/build-a-zrzur-bot): this post does not repeat it.

## The pieces of the Zrzur API

- **The REST API** at `https://api.zrzur.com`. A bot sends its token in the `x-bot-token` header. This is how a program acts.
- **The gateway**, a WebSocket at `wss://events.zrzur.com`. This is how a program hears: messages, commands, clicks and member changes arrive there as events.
- **Webhooks**, which post into one channel with no bot and no open connection.
- **OAuth2**, which lets people sign in to your website with their Zrzur account.

It is plain HTTP and WebSocket, so any language works. Every route a bot can use is published as an OpenAPI document, and the full reference lives in the Developer Portal at developers.zrzur.com, linked from the [developers page](/developers).

## Call the API from code

In JavaScript or TypeScript, the core of [@zrzur/sdk](https://www.npmjs.com/package/@zrzur/sdk) gives you a typed HTTP client and a gateway client:

```
import { Api, Gateway, Intents } from "@zrzur/sdk";

const api = new Api({
  baseURL: "https://api.zrzur.com",
  authentication: { bot: process.env.ZRZUR_BOT_TOKEN },
});

const me = await api.get("/users/@me");
await api.post(`/channels/${channelId}/messages`, { content: "Hi" });

const gateway = new Gateway({ intents: Intents.Default, resume: true });
gateway.on("event", (packet) => console.log(packet.type));
gateway.connect("wss://events.zrzur.com", process.env.ZRZUR_BOT_TOKEN);
```

The SDK's repository also has a small example without any library, in JavaScript and in Python.

## Real-time events over WebSocket

Without the SDK, you open the WebSocket and send an `Authenticate` message with your token within 15 seconds. The server answers `Authenticated`, then `Ready` with your starting data, and only then do events flow. Send a `Ping` every 20 seconds to stay connected.

**Intents** decide which events you receive, so a bot only gets what it needs. Three are privileged: message content, the member list and presence. You switch them on in the Developer Portal, and a bot in more than 100 servers keeps them only after Zrzur approves it.

## Webhooks: post into a channel with one request

A webhook suits a CI job, a monitoring script, a form or a news feed. Make one in **Server settings → Webhooks**, or in a channel's own settings under **Webhooks**; you need the **Manage webhooks** permission. A bot can make them too.

The address is shown **once**, so save it. Anyone who has it can post, so treat it like a password. If it leaks, make a new token and the old one stops at once.

```
curl -X POST "https://api.zrzur.com/webhooks/$WEBHOOK_ID/$WEBHOOK_TOKEN?wait=true" \
  -H "content-type: application/json" \
  -d '{"content": "Build finished", "username": "CI"}'
```

With the SDK, `WebhookClient` needs only the address, no bot token:

```
import { EmbedBuilder, WebhookClient } from "@zrzur/sdk/bot";

const hook = new WebhookClient({ url: process.env.ZRZUR_WEBHOOK_URL });

await hook.send({
  content: "Build passed",
  username: "CI",
  embeds: [new EmbedBuilder().setTitle("main").setColor(0x57f287)],
});
```

Good to know:

- A message holds up to 2000 characters, 10 embeds and 5 files.
- A new webhook cannot ping `@everyone` or roles until a manager allows it.
- Only webhooks that a bot made can carry buttons and menus, and the clicks go to that bot.
- There are ready-made formats for GitHub deliveries and Slack-style messages, so many existing tools can post straight into Zrzur.

## Sign in with Zrzur (OAuth2)

OAuth2 lets people sign in to your website with their Zrzur account. In the Developer Portal, open your application's **OAuth2** tab and add your **Redirect URIs**. Then pick the **Scopes** you need:

- `identify`: who the person is.
- `servers.read`: which servers they are in, and what they may do there.
- `applications.commands`: your commands may be added.
- `bot.install`: install your bot in a server the person picks.

The flow is the standard authorization code flow, and PKCE is always required, even with a client secret. A code works once and must be exchanged within 10 minutes. Access tokens last 1 hour and refresh tokens 30 days, and each refresh token works only once. An access token only reads who someone is and their servers: it never acts as that person on the rest of the API. People can withdraw your app in their settings at any time.

Building a dashboard for your bot? Ask only for the servers a person can manage, and check their rights again on your side before every change.

## Rate limits

Every route counts against a bucket over a 10-second window, and a bot makes at most 50 requests a second overall. Each response carries `X-RateLimit-*` headers that say where you stand. Over the limit, the API answers `429` with `retry_after` in milliseconds: wait that long, then try again. The SDK waits out short limits for you.

Webhooks have their own limits: 5 messages in 2 seconds per webhook, and 30 a minute for all webhooks of a channel together.

## The Developer Terms in plain words

Before you publish anything, read the [Developer Terms](/legal/developer-terms). In short:

- **Keep tokens secret.** Bot tokens, client secrets and webhook addresses are passwords. Never run a bot on a normal user account.
- **Respect the limits**, and do not dodge them with more tokens, accounts or addresses.
- **Use as little data as you can.** Ask only for the scopes you need, publish a privacy notice, and delete data when people ask.
- **No scraping and no selling data**, and no training AI on messages without everyone's clear consent.
- **Be honest:** mark bots as bots, and do not make your app look official or made by Zrzur.
- Bots in more than 100 servers must be verified.

## What next

Run your own server? The SDK takes your server's addresses as options; the [self-hosting guide](/blog/self-host-zrzur) shows how to set one up. Start a test bot from [your first Zrzur bot](/blog/build-a-zrzur-bot), see everything Zrzur does in [everything in Zrzur](/blog/everything-in-zrzur), and read the source of `@zrzur/sdk` on [GitHub](https://github.com/zrzur/sdk-js). Want to help build Zrzur itself? See [how to contribute](/blog/contribute-to-zrzur).
