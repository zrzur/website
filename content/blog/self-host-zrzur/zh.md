---
title: "在你自己的服务器上运行 Zrzur：自托管指南"
summary: Zrzur 是开源的，所以你可以在自己掌控的机器上运行与 zrzur.com 相同的服务器。需要准备什么、五条命令，以及如何保持更新。
date: 2026-12-12
tags: 自托管聊天, 自托管 Zrzur, 开源 Discord 替代品, Docker
cover: /blog/self-host-zrzur/cover-zh.jpg
---
Zrzur 以 AGPL-3.0 许可证开源。这意味着你并不受限于 zrzur.com：你可以在自己掌控的机器上，用你自己的地址，为朋友、社区或组织运行完全相同的服务器代码。本文介绍它适合谁、需要准备什么，以及它是如何运作的。

## 自己的服务器，还是 zrzur.com？

两者运行的是同一套代码。不同的是由谁来照看它。

- **在 zrzur.com 上**，一切由 Zrzur 团队负责。你用一个账号在 app.zrzur.com 上使用所有服务器，邀请链接位于 zrzur.cc，数据保存在欧盟（美因河畔法兰克福），更新会自动为你完成，并且包含发现页和 Zrzur Designs。
- **在你自己的服务器上**，地址由你选择（例如 chat.example.com），账号属于你自己（向所有人开放或仅限邀请），数据也留在你的机器上。相应地，更新、备份和管理都要你自己来做。发现页和 Zrzur Designs 不包含在自托管版本中。

## 适合谁

- **朋友和家人：**家里一台一直开着的小电脑。它需要一个域名，并且必须能从互联网访问。
- **社区：**一台租用的虚拟服务器（VPS），供游戏小组、俱乐部或开放社区使用，规则由你来定。
- **组织：**希望把聊天放在自己的机器上、按自己的政策管理的协会、学校和公司。

## 需要准备什么

- 一台 **Linux 服务器**，装有 Docker Engine、Docker Compose 插件（版本 2 或更高）、Git、Bash 和 OpenSSL。本指南不涵盖 Windows 和 macOS：请使用 Linux 或 Linux 虚拟机。
- 至少 **2 个 CPU 核心、4 GB 内存和 20 GB 磁盘**。随着时间推移，上传的文件需要更多磁盘空间。
- 一个 **域名**，并有一条指向服务器的 DNS A 记录（IPv6 还需要 AAAA 记录）。
- 一个 **Cloudflare 账号**，用于注册时的人机验证（Turnstile）。你的域名不必托管在 Cloudflare 上。
- **开放端口：**80 和 443 TCP 用于网页，7881 TCP 以及 50000 到 50100 UDP 用于语音。

## 五条命令

所有内容都打包成一个 Docker Compose 栈。Caddy 会自动为你的域名获取 Let's Encrypt 证书，LiveKit 则提供语音、摄像头和屏幕共享。

```
git clone https://github.com/zrzur/self-hosted.git
cd self-hosted
./generate_config.sh chat.example.com
docker compose pull
docker compose up -d
```

脚本会询问人机验证的密钥、Zrzur 是否位于另一个反向代理之后，以及是否开启摄像头和屏幕共享。然后在浏览器中打开你的域名，创建第一个账号。邮件是可选的：没有邮件时，新账号会立即可用。在向其他人开放注册之前，请先把邮件配置好。

## 更新与备份

每次更新前都要先备份，因为服务器启动时会自动执行数据库变更。妥善保管 `secrets.env`（没有它，文件就无法解密），导出数据库，并复制 `data/minio` 文件夹。然后用 `git pull`、`docker compose pull` 和 `docker compose up -d` 进行更新。

## 在自己的服务器上使用机器人和应用

用 `@zrzur/sdk` 构建的机器人同样可以在你的服务器上运行：用 `apiUrl`、`wsUrl` 和 `cdnUrl` 选项把它们指向你的地址。参见[用 @zrzur/sdk 打造你的第一个 Zrzur 机器人](/zh/blog/build-a-zrzur-bot)。

包含所有选项的完整指南，请见[自托管页面](/zh/selfhost)和 [zrzur/self-hosted](https://github.com/zrzur/self-hosted) 仓库。
