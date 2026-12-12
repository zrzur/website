---
title: Zrzur 26.3.3: everything new in this release
summary: Profiles coloured by their banner, smooth motion, steadier calls and notifications, and dozens of problems fixed. Everything new and everything we fixed in Zrzur 26.3.3.
date: 2026-11-29
cover: /blog/zrzur-26-3-3/cover-en.jpg
tags: Zrzur 26.3.3, updates, new features, Discord alternative
---
Zrzur 26.3.3 is out for everyone: on [app.zrzur.com](https://app.zrzur.com/) and in the desktop app from the [download page](/download). This release is about making Zrzur faster, smoother and clearer, and about fixing dozens of problems you told us about. Here is everything that changed, then everything we fixed.

## Profiles

- **Colours from the banner:** a profile card takes its colours from the banner picture, so every profile looks like one piece from top to bottom. The colours show the moment it opens, with no flash of the old ones.
- **Loaded ahead:** point at someone's name and Zrzur prepares their card before you click, so it opens at once.
- **A clearer order:** account facts such as the date someone joined now sit at the end of the card. The status bubble is dark glass that reads well over any banner.
- **Creations:** designs show the way they look when worn, three to a row.

## Smooth motion everywhere

- Reaction counts roll to their new number, and the unread badge gives a small pop when it changes.
- New messages and their dividers slide in gently, and pictures fade in once they arrive.
- Motion follows the language, so it runs right to left in Arabic.
- You can tone motion down or turn it off in the settings.

## Menus and error messages

- **Menus:** one calm design in Zrzur's own colours. Tooltips have softer corners.
- **Errors:** they now say what happened in plain words, such as how big a file may be, instead of technical messages. All of them are translated.

## Calls and screen sharing

- A shared screen shows large in every call and can go full screen.
- On a phone, a call shows as a small bar and the faces stay in view.
- **Direct message calls:** they end the way they should, and ringing stops after a restart. Open Zrzur on another device and it continues the same call instead of starting over.
- **Privacy:** nobody can ring you through a message request you haven't accepted, or after you've blocked them. Blocking someone during a call takes them out of it.
- **Full voice channels:** the owner, admins and anyone allowed to move members can still join.

## Notifications

- Notifications arrive more reliably, even when Zrzur is open in another tab, and they work on Safari too.
- Your notification choices are respected even while the app is closed.
- A message request stays quiet until you accept it.
- Settings has a button to try notifications out.

## Server list

- Drag and drop is precise: you see exactly where a server will land.
- Folders show in their colour, and a closed folder shows its servers side by side.

## Designs and the creator studio

- **Effects:** they play their full length on a profile, and they go live the moment you publish them, like every other design.
- **Flash check:** it runs before you upload. The studio tells you where your design flashes, at which second, and by how much it's over the limit, so you can fix it before it's refused. The limit is the same for everyone, because it protects people with photosensitive epilepsy.
- **Pack uploads:** they check each effect's length before sending, and explain any refusal in plain words.
- **Design pages:** a design's page shows it on your whole profile, and the small design window is now simple: the name, who made it and the buttons.
- **Nameplates:** they are mirrored in Arabic, so the art always sits opposite the name.
- **Name effects:** a glow or an edge is drawn on the letters themselves, with no box around a name on a nameplate.

## The desktop app

- Zrzur's own notifications on Windows and an unread count on every system. Clicking a notification brings the window back.
- **New installers:** a branded macOS disk image, an `.rpm` for Fedora, plus Flatpak and AppImage for Linux.
- Get it from the [download page](/download); the new installers are on the [GitHub release page](https://github.com/zrzur/desktop/releases/tag/v26.3.3).

## Faster and lighter

The app's first download is smaller. The voice message player and the video player only load when a message needs them, so Zrzur opens faster, especially on a phone.

## Problems we fixed

This release also fixes a long list of things you reported or that we found while testing:

**Profiles and designs**
- A profile card showed its old colours for a moment before the banner's, and loaded slowly. It now opens in the right colours at once.
- The creations section repeated designs and showed more than fit, and a nameplate's picture spilled out of its box. It now shows three designs, neatly, each one whole.
- Effects were cut off after four seconds, whatever their length, so only half of them played. They now play in full.
- Uploading a design pack silently dropped the effect. The studio now checks the length before sending and explains why.
- A design refused for flashing came with no explanation. The studio now names the place, the time and how far it's over.
- Effects waited for a review they didn't need. They now go live at once.
- An effect's page showed an empty card instead of your profile, and the design window was cramped, with text breaking one word per line and an Apply button that looked like plain text. All of it is clear and tidy now.
- In Arabic, a nameplate's art sat under the name. It's now always on the opposite side.
- A grey box showed around a role-coloured name on a nameplate. The glow now sits on the letters alone.

**Calls**
- A direct message call stayed open after the last person left, and ringing went on after the app restarted. Both are fixed.
- Opening Zrzur on a second device restarted the call. It now continues it.
- Someone could ring you through a message request you hadn't accepted, and a blocked person stayed in the call. Both are closed.
- A shared screen was small and wouldn't go full screen, and a phone's shared screen showed sideways. It's now large and upright.
- People allowed to move members couldn't join a full voice channel. Now they can.

**Notifications and signing in**
- Notifications didn't arrive while Zrzur was open in another tab, and didn't work on Safari. They arrive in both cases now.
- Your notification choices were ignored while the app was closed. They're respected now.
- A banned or suspended person saw an unclear error when signing in. They now see the reason, in a clear card.

**Across the app**
- The channel list jumped to the top when you opened a channel. It now stays where it was.
- Dragging servers was imprecise, and closed folders stacked their servers on top of each other. Dragging is precise now, and folders are tidy.
- Some names stayed "Unknown user" if they failed to load the first time. Zrzur now tries again.
- Error messages were technical and repeated themselves. They're now in plain words, and translated.
- The Designs page went blank for a moment while loading, and the kinds row floated over it. It now opens at once and stays steady.
- Steam game cards had uneven sizes. They're even now.
- The Linux `.rpm` package didn't build. It's now available with the other installers.

## Thank you

Many of these changes came from your feedback. Keep telling us what bothers you and what you'd like to see: every release is built with you.
