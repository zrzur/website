---
title: "用 @zrzur/sdk 打造你的第一个 Zrzur 机器人"
summary: 为你的服务器加上斜杠命令、按钮、菜单和表单。在开发者门户创建机器人，安装 @zrzur/sdk，一步步回应你的第一个 /ping。
date: 2026-12-12
tags: Zrzur 机器人, 聊天机器人, 斜杠命令, discord.js 替代品, 开发者
cover: /blog/build-a-zrzur-bot/cover-zh.jpg
---
机器人让服务器充满活力：欢迎新成员、发起投票、分发角色、开工单，还能维持秩序。在 Zrzur 上，你用 **@zrzur/sdk** 来构建机器人，它的机器人 API 沿用 discord.js 的写法，所以如果你以前写过 Discord 机器人，大部分经验都能直接用上。

## 需要准备什么

- **Node.js 22.3 或更高版本**（Deno 2.2 也可以）。SDK 自带 TypeScript 类型，没有原生依赖。
- 一个 Zrzur 账号，以及一个用来测试的自己的服务器。创建服务器只需几秒钟，而且是放心试验的安全场所。

## 1. 创建机器人

打开[开发者门户](https://developers.zrzur.com)，创建一个应用并复制它的 **令牌**。令牌就是机器人的密码：把它放在环境变量里，绝不要写进代码，也绝不要粘贴到聊天中。

## 2. 安装 SDK

```
npm install @zrzur/sdk
```

## 3. 一个会回应 /ping 的机器人

这就是整个机器人。它等待 `/ping` 命令，然后回复“Pong!”：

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

用 REST 客户端注册一次命令（SDK 的 README 里有说明），然后在设置好 `ZRZUR_BOT_TOKEN` 和 `ZRZUR_BOT_ID` 的情况下启动机器人。机器人需要在 3 秒内回应交互，或者延迟回复。

## 4. 把它添加到你的服务器

用门户中机器人设置里的链接邀请它。先在你自己的服务器里试用，再分享给其他人。

## 你的机器人能做什么

- **斜杠命令**，支持选项、子命令和自动补全，还有针对成员和消息的右键命令。
- **按钮和菜单**，用来选择选项、成员、角色或频道。
- **表单：**弹出式表单，包含文本框、复选框、选项和文件上传。
- **富消息：**嵌入内容、附件，以及分区、图库和分隔线等布局块。
- **事件：**通过网关接收新消息、新成员等事件，并用 intents 让机器人只接收需要的内容。
- **基于 HTTP 的交互：**无需保持连接。在你自己的 HTTPS 地址接收命令，并用 HMAC-SHA256 签名。

## 从示例开始

SDK 的仓库里有可以直接复制的完整机器人：欢迎消息、带按钮的投票、自助领取角色、带表单和私密频道的工单、管理命令，还有一个把所有功能都用上的游戏之夜机器人。

在运行你自己的 Zrzur 服务器？用 `new Client()` 的 `apiUrl`、`wsUrl` 和 `cdnUrl` 选项把机器人指向它。更多内容见[开发者页面](/zh/developers)，发布机器人之前请先阅读[开发者条款](/zh/legal/developer-terms)。
