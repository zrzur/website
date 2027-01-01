---
title: "Voice chat for weak computers: what Zrzur really needs"
summary: "How much memory Zrzur needs for voice chat, as we measured it: about 15 MB in the small voice app, about 230 MB in a call in the desktop app. Plus what helps."
date: 2026-12-31
tags: voice chat for weak computers, light voice chat, low-end PC, gaming voice chat, Discord alternative
cover: /blog/voice-chat-weak-computers/cover-en.jpg
---
On an old or cheap computer, the game needs everything it can get. A voice app that takes hundreds of megabytes beside it can be the difference between smooth and stuttering. This post shows how much memory Zrzur takes, with our own numbers, and what you can turn off.

## What we measured

| App and moment | Memory |
|---|---|
| Zrzur Voice, hidden | about 13 MB |
| Zrzur Voice, in a call with the chat open | about 15 MB |
| Desktop app, just started | about 120 MB |
| Desktop app, in a voice call | about 230 MB |
| Desktop app, in a call and sharing the screen at 1080p and 60 frames | about 380 MB |

How to read this:

- The numbers are private memory on Windows 11, on our own computer. Yours will differ, mostly because of the graphics driver.
- The desktop app was measured on 20 December 2026, shortly before version 27.0.1 came out. If you look at many pictures and profiles, it takes more.
- We have not measured the browser version, macOS or Linux, and we did not test other apps. So we make no comparison here.

## Which one to use

- **Zrzur Voice** is a small separate app for playing: your voice rooms, the chat of the room you are in, and screen sharing. While it is hidden it draws nothing. You sign in with your normal account. [Get it on GitHub](https://github.com/zrzur/voice/releases/latest).
- **The voice window in the desktop app** shows only your rooms, the call and its chat. It has been there since version 27.0.2; turn it on in **Settings › Desktop**. Good if you want the whole app when the game is over.
- **The browser** needs no installation, but the browser itself takes memory too. On a weak computer, close other tabs, or use one of the two above.

## What helps on a weak computer

1. **Do not share your screen while you play.** In our numbers, sharing added about 150 MB, and the computer has to encode the picture as well.
2. **Share smaller if you must.** Pick a lower resolution and fewer frames in the share settings.
3. **Hide the streams you are not watching.** The desktop app does not receive videos you cannot see.
4. **Try it without the strongest noise filter.** In Zrzur Voice, the extra noise isolation takes about 50 MB more during a call.
5. **Use a headset.** Then you may not need the filters at all.
6. **Turn on Save data and Reduce motion** in the settings, so animations and videos wait.

A weak connection is a different problem from a weak computer. When the connection gets bad, Zrzur lowers the sound's data rate so the call holds, and raises it again later.

## What is not there yet

The installers are not code-signed, so Windows and macOS show a warning the first time; the [download page](/download) explains it. Voice in the desktop app was tested on Windows so far, and the game overlay is only there on Windows.

## Try it

Install Zrzur Voice, join a room with a friend, start your heaviest game and look at the task manager. If your numbers are far from ours, [tell us](/legal/contact): we want to know. Everything else about voice is in [voice chat and screen sharing](/blog/voice-chat-screen-sharing).
