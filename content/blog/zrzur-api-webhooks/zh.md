---
title: "Zrzur API 与 Webhook：写完第一个机器人之后的开发者指南"
summary: 面向开发者的 Zrzur API：HTTP API 与实时事件、带嵌入内容的 Webhook、通过 OAuth2 使用 Zrzur 登录、速率限制以及开发者条款。
date: 2026-12-12
tags: Zrzur API, Webhook, OAuth2 登录, 聊天 API, 开发者
cover: /blog/zrzur-api-webhooks/cover-zh.jpg
---
你的第一个机器人已经跑起来了，接下来做什么？本指南介绍 Zrzur API 的其余部分：HTTP API 与实时事件、只需一个请求就能向频道发消息的 Webhook、为你的网站提供“使用 Zrzur 登录”、速率限制以及开发者条款。如果你还没有做过机器人，请先阅读[你的第一个 Zrzur 机器人](/zh/blog/build-a-zrzur-bot)：本文不再重复那些内容。

## Zrzur API 的组成部分

- **REST API**，地址为 `https://api.zrzur.com`。机器人在 `x-bot-token` 请求头中发送它的令牌。程序通过它来执行操作。
- **网关**（gateway），一个位于 `wss://events.zrzur.com` 的 WebSocket。程序通过它来接收信息：消息、命令、点击和成员变化都会作为事件到达这里。
- **Webhook**，无需机器人、无需保持连接，就能向一个频道发消息。
- **OAuth2**，让用户用自己的 Zrzur 账号登录你的网站。

这些都只是普通的 HTTP 和 WebSocket，所以任何编程语言都能用。机器人可以使用的每个路由都发布在一份 OpenAPI 文档中，完整的参考资料位于开发者门户 developers.zrzur.com，可以从[开发者页面](/zh/developers)进入。

## 在代码中调用 API

在 JavaScript 或 TypeScript 中，[@zrzur/sdk](https://www.npmjs.com/package/@zrzur/sdk) 的核心部分提供一个带类型的 HTTP 客户端和一个网关客户端：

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

SDK 的仓库里还有一个不依赖任何库的小示例，分别用 JavaScript 和 Python 编写。

## 通过 WebSocket 接收实时事件

不用 SDK 时，你需要打开 WebSocket，并在 15 秒内发送一条带有令牌的 `Authenticate` 消息。服务器会先回复 `Authenticated`，再回复带有初始数据的 `Ready`，之后事件才会开始到达。每 20 秒发送一次 `Ping` 以保持连接。

**Intent**（意图）决定你会收到哪些事件，让机器人只接收它需要的内容。其中三项属于特权意图：消息内容、成员列表和在线状态。你可以在开发者门户中开启它们；加入超过 100 个服务器的机器人，只有在 Zrzur 批准后才能继续使用这些意图。

## Webhook：一个请求就能向频道发消息

Webhook 适合 CI 任务、监控脚本、表单或新闻推送。你可以在**服务器设置 → Webhook** 中创建，也可以在某个频道自己的设置中的 **Webhook** 下创建；你需要拥有**管理 Webhook** 权限。机器人也可以创建 Webhook。

地址**只会显示一次**，所以请保存好。任何拿到地址的人都能发消息，因此要像对待密码一样对待它。如果地址泄露，请生成新的令牌，旧令牌会立即失效。

```
curl -X POST "https://api.zrzur.com/webhooks/$WEBHOOK_ID/$WEBHOOK_TOKEN?wait=true" \
  -H "content-type: application/json" \
  -d '{"content": "Build finished", "username": "CI"}'
```

使用 SDK 时，`WebhookClient` 只需要地址，不需要机器人令牌：

```
import { EmbedBuilder, WebhookClient } from "@zrzur/sdk/bot";

const hook = new WebhookClient({ url: process.env.ZRZUR_WEBHOOK_URL });

await hook.send({
  content: "Build passed",
  username: "CI",
  embeds: [new EmbedBuilder().setTitle("main").setColor(0x57f287)],
});
```

值得了解：

- 一条消息最多可包含 2000 个字符、10 个嵌入内容（embed）和 5 个文件。
- 新建的 Webhook 不能提及 `@everyone` 或角色，除非有管理权限的人允许。
- 只有机器人创建的 Webhook 才能带按钮和菜单，点击会发送给该机器人。
- 系统为 GitHub 推送和 Slack 风格的消息提供了现成的格式，因此许多现有工具可以直接向 Zrzur 发消息。

## 使用 Zrzur 登录（OAuth2）

OAuth2 让用户用自己的 Zrzur 账号登录你的网站。在开发者门户中，打开你的应用的 **OAuth2** 标签页，添加你的**重定向 URI**。然后选择你需要的**范围**（scope）：

- `identify`：这个人是谁。
- `servers.read`：他加入了哪些服务器，以及在那里可以做什么。
- `applications.commands`：可以添加你的命令。
- `bot.install`：把你的机器人安装到对方选择的服务器中。

整个流程是标准的授权码流程，并且始终要求使用 PKCE，即使有客户端密钥也一样。授权码只能使用一次，必须在 10 分钟内兑换。访问令牌有效期 1 小时，刷新令牌有效期 30 天，每个刷新令牌只能使用一次。访问令牌只能读取对方的身份和所在的服务器：它绝不会在 API 的其他部分代表此人执行操作。用户可以随时在自己的设置中撤销你的应用的访问权限。

要为你的机器人做一个控制面板？只请求对方能够管理的服务器，并在每次修改之前在你这边重新检查他的权限。

## 速率限制

每个路由都计入一个桶（bucket），时间窗口为 10 秒；机器人总共每秒最多发送 50 个请求。每个响应都带有 `X-RateLimit-*` 响应头，告诉你当前的额度。超出限制时，API 会返回 `429` 和以毫秒为单位的 `retry_after`：等待这段时间后再重试。较短的限制，SDK 会替你自动等待。

Webhook 有自己的限制：每个 Webhook 每 2 秒最多 5 条消息，同一频道的所有 Webhook 合计每分钟最多 30 条。

## 用简单的话说开发者条款

在发布任何东西之前，请阅读[开发者条款](/zh/legal/developer-terms)。简单来说：

- **保管好令牌**。机器人令牌、客户端密钥和 Webhook 地址都相当于密码。绝不要用普通用户账号运行机器人。
- **遵守限制**，不要用更多的令牌、账号或地址来绕过它们。
- **尽可能少地使用数据**。只请求你需要的范围，发布隐私说明，并在用户要求时删除数据。
- **禁止抓取和出售数据**，未经每个人明确同意，也不得用消息训练 AI。
- **保持诚实**：把机器人标明为机器人，不要让你的应用看起来像是官方的或由 Zrzur 制作的。
- 加入超过 100 个服务器的机器人必须经过验证。

## 下一步

运行自己的服务器？SDK 可以通过选项接收你服务器的地址；[自托管指南](/zh/blog/self-host-zrzur)介绍了如何搭建。从[你的第一个 Zrzur 机器人](/zh/blog/build-a-zrzur-bot)开始做一个测试机器人，在[Zrzur 的全部功能](/zh/blog/everything-in-zrzur)中了解 Zrzur 能做的一切，并在 [GitHub](https://github.com/zrzur/sdk-js) 上阅读 `@zrzur/sdk` 的源代码。想帮忙打造 Zrzur 本身？请看[如何参与贡献](/zh/blog/contribute-to-zrzur)。
