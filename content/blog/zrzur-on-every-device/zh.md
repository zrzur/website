---
title: "在每台设备上使用 Zrzur：浏览器、Windows、macOS、Linux 和手机"
summary: 一个账号，所有屏幕。如何在浏览器中使用 Zrzur，在 Windows、macOS 或 Linux 上安装桌面应用，以及把它添加到手机主屏幕。
date: 2026-12-12
tags: 下载 Zrzur, Zrzur 桌面应用, 手机上的 Zrzur, Linux 上的 Discord 替代品
cover: /blog/zrzur-on-every-device/cover-zh.jpg
---
Zrzur 是一个随你到处走的账号。你可以在笔记本电脑的浏览器里开始聊天，玩游戏时在桌面应用里继续说话，回家路上再用手机读完剩下的消息。你的服务器、消息和好友在每块屏幕上都一样。

## 在浏览器中：无需安装

在任何较新的浏览器中打开 [app.zrzur.com](https://app.zrzur.com) 并登录。就这么简单：文字频道、语音房间、屏幕共享和所有设置都可以直接使用。这也是试用 Zrzur 最快的方式，在不能安装软件的电脑上也可以这样使用。

## Windows、macOS 和 Linux 桌面应用

桌面应用基于 Tauri 和 Rust 内核构建，所以体积很小：Windows 安装程序约 3 MB，占用的内存也比老式聊天应用少得多。它提供了浏览器标签页做不到的功能：带未读标记的系统托盘图标、通知、使用 Zrzur 自己的选择器进行屏幕共享、在共享屏幕中带上电脑声音、游戏按键，以及在 Windows 上把正在说话的人显示在游戏画面上的游戏叠加层。

- **Windows：**Windows 10 和 11，64 位。提供 `.exe` 安装程序，以及用于在多台电脑上安装的 `.msi` 文件。
- **macOS：**macOS 13 或更高版本，支持 Apple silicon 和 Intel。
- **Linux：**64 位，Debian 和 Ubuntu 使用 `.deb` 软件包，其他系统使用 AppImage。AppImage 需要 WebKitGTK 4.1。

从[下载页面](/zh/download)获取文件。页面会识别你的系统，并告诉你第一次如何打开应用。

### 为什么第一次启动时会出现警告

这个应用还没有用付费的开发者证书签名，所以 Windows 和 macOS 会在第一次打开时发出警告。这个警告是正常的。这些文件和 Zrzur 在 GitHub 发布页上的文件完全相同，由公开的源代码构建，每个文件都有可以核对的 SHA-256 校验和。请只从 zrzur.com 或 github.com/zrzur 下载 Zrzur：在其他地方以 Zrzur 名义提供的下载都不是我们发布的。

## 在手机上

应用商店里还没有 Zrzur 的应用。不过 Zrzur 可以在手机浏览器中运行，你也可以把它添加到主屏幕，让它像应用一样打开：全屏显示，并有自己的图标。

- **iPhone 和 iPad：**在 Safari 中打开 app.zrzur.com 并登录，点击分享，然后点击“添加到主屏幕”。
- **Android：**在 Chrome 中打开 app.zrzur.com 并登录，点击三点菜单，然后点击“安装应用”。

登录之后，从你第二次用手机访问开始，Zrzur 会主动提出帮你完成这一步。在手机上，语音房间的聊天会占满屏幕，通话则在一张小卡片中继续。

## 一个账号，处处通用

无论你选择哪种方式，都是同一个账号。在第二台设备上登录，所有内容都已经在那里了。如果想更安全，请在添加更多设备之前，先在设置中开启两步验证登录。

第一次接触 Zrzur？先读[Zrzur 是什么？](/zh/blog/what-is-zrzur)，再读[你在 Zrzur 的头十分钟](/zh/blog/zrzur-getting-started)。
