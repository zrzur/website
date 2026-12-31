---
title: "Zrzur 26.4.0: tournaments, teams, applications and a new look"
summary: Tournaments with live brackets, teams with crests and tags, server applications, a calendar on Home, a chat in every voice room and a desktop download 50 times smaller. Everything new in Zrzur 26.4.0.
date: 2026-12-09
cover: /blog/zrzur-26-4-0/cover-en.jpg
tags: Zrzur 26.4.0, updates, new features, tournaments, Discord alternative
---
Zrzur 26.4.0 is out: on [app.zrzur.com](https://app.zrzur.com/), in the desktop app from the [download page](/download), and on phones in the browser. It is the biggest release so far. Servers can now run tournaments, players can form teams, communities can take applications, and the whole app has a calmer, clearer look. Here is everything that changed and how each part works.

## Tournaments

A server turns tournaments on in **Server settings → Tournaments**, picks the channel for announcements, the roles that may organise and the referees. A new permission, **Manage tournaments**, decides who runs them.

- **Formats:** single elimination, double elimination, league, and groups followed by a knockout. Solo players or teams with a captain.
- **Registration:** a waitlist, approval by the organisers, check-in before the start, up to five questions (an in-game name or a rank, for example) and an "I accept the rules" box.
- **A live bracket** that mirrors right to left in Arabic, and a **Road to the final** tab that draws both halves of the draw towards the final in the middle, ending with the champion's picture.
- **The match page:** both sides press ready, report the score with screenshots, and can dispute a result; a referee decides. Before a match, the captains ban and pick maps in turn, and the last map left is played.
- **League times:** captains propose and agree a time for each league match inside the round's days. Every time shows in your own time zone.
- **Announcements:** registration open, check-in closing soon, the start, every result, a match that needs a referee and the champion are posted in the server's channel, each with a link to the tournament or the match.
- **Commentary rooms:** one or two commentators talk and share their screen while everyone else listens and reacts in the room's chat.
- **After the final:** an MVP vote gives the most valuable player a star on their profile, and the winners get trophies that show on their profiles.
- **Share it:** every public tournament has a read-only page at `app.zrzur.com/t/…` that anyone can open, signed in or not, and you can add the tournament and your own matches to your calendar as an `.ics` file.
- **Run it again** with the same settings, or every week on servers at level 3.

Discover has a **Tournaments** tab: search by game, region and status, see what starts today, what is open for sign-up and what is live right now.

## Teams

Make a team with a **crest** (a shape, a symbol and a colour, drawn flat and clean), a name, a tag, the games you play, your region and your languages. Every team belongs to a home server.

- The team page shows the members and their roles, the team's record and its trophies, with **Join** or **Apply**.
- Captains and co-captains invite players and answer applications; the captain can edit, hand over or disband the team.
- **The team tag** shows beside your name in chats, member lists and your profile. Choose which team's tag to show under **Settings → Profile → Team tag**, with a live preview.
- **Team levels:** members can give the team Feathers. Higher levels unlock the tag badge, a banner, a tag colour, an animated logo, more members and co-captains, and a highlight in Discover.
- Discover has a **Teams** tab with "Recruiting now" and filters for game, region and language. Each team also has its own chat.

## Applications

A server can let people apply, for example to join the staff. In **Server settings → Applications**, managers build forms from the same kinds of questions as ticket forms, drag them into order, and can now ask for **pictures and files** (up to ten). They choose who may apply (account age, days as a member, roles), which roles an accepted person gets, and how long someone waits after a refusal.

A panel message with an **Apply** button opens the form. Reviewers see each application with its answers, the person's account age and roles, vote and leave private notes, then accept or refuse with a reason. Applicants find their own under **My applications** and can withdraw one that is still waiting.

## Your calendar on Home

Home now opens with **Your calendar**: the events you are going to, the tournaments you joined and your own entries, for this week or this month. You can add private entries of your own (a title, a time and a note). Nobody else sees them.

## Voice rooms and screen sharing

- **A chat in every voice room:** the room's own messages sit beside the call, or a text channel the server links to the room. On a phone the chat takes the screen while the call goes on in a small card.
- **Pick your devices fast:** a small arrow beside the microphone and headphones opens a menu to choose the microphone or speaker and set the volume, even during a call.
- **Screen sharing keeps the quality you chose.** A weak connection no longer shrinks or pauses a shared screen. Servers at level 3 can share at 1080p and up to 120 frames per second.
- **Stages:** "On air" shows while someone speaks, and people who may change the topic click the topic itself.
- A voice room holds up to 99 people.

## Threads, pins and search beside the conversation

On a computer, threads open beside their channel, so you can read and answer a thread without leaving the conversation. Pinned messages, the thread list and search results open the same way. Under the message it started from, a thread shows a small card with its name, how many messages it has and the newest one.

## A new look

- **Night colours:** a deep navy family with one raspberry for mentions and badges and a mint for voice. It is the new default, and you can pick from **eight dark themes** under Appearance.
- Menus, tooltips, dialogs and the message box share one calm colour, and the page behind a dialog dims.
- **Settings in clear groups**, one icon style, and the profile card is now the editor: click your name, bio, banner or picture to change it.
- **New sign-in and sign-up pages**, with a Caps Lock warning and a guide for a strong new password.
- Windows that delete or remove show an icon beside their main button, and **Enter** presses that main button.

## Privacy

- **A private profile** shows others only your plain picture, your name and your username: no banner, badges, pronouns, status or online dot.
- On the phone app you can **ignore someone without blocking them**: no notifications or rings from them, and their messages fold away. They are not told.
- A private channel or voice room shows a lock in the channel list.

## Seven languages, complete

Zrzur speaks **English, Arabic, German, French, Spanish, Russian and Simplified Chinese**, each with its flag on the language page. French, Spanish, Russian and Chinese are now complete: every one of the app's 7,550 texts is translated, and a check stops any release that leaves one out.

## Events and polls

- An event link sent on its own shows the event itself: the day, the title, where it is and a **View event** button.
- Editing events is steadier: dates, helpers and deleted channels are handled, and mistakes are named before you save.
- A new **Create polls** permission (on for everyone by default). A finished poll marks its winning answers.

## The desktop app: a 50 times smaller download

The desktop app is rebuilt on **Tauri** with a Rust core. The Windows installer went from about 147 MB to **about 3 MB**, and the app uses much less memory. Everything you used is still there: the tray, the unread badge, notifications, screen sharing with Zrzur's own picker, computer sound and game keys.

- **Game overlay (Windows):** who is in your call and who is speaking, in a corner over your game, and clicks go straight through it. It is off until you turn it on under **Settings → Desktop**.
- Full screen on a shared screen or a video now fills the whole screen on Windows.
- Installers for Windows (`.exe` and `.msi`), macOS (Apple silicon and Intel) and Linux (`.deb`, `.rpm` and AppImage) are on the [download page](/download) and the [GitHub release](https://github.com/zrzur/desktop/releases/tag/v26.4.0), each with its SHA-256 checksum.

## Problems we fixed

**Calls and voice**
- Leaving a call now releases the soundboard's sounds and the audio device it held.
- On Windows, a full-screen share or video sat small in a corner with black around it. It now fills the screen.

**Messages and notifications**
- Scrolling quickly through old messages made the view jump by up to two screens. It now stays on the message you were reading.
- A conversation you read on one device now clears its notifications everywhere, including the Windows notification centre and your phone.
- A link sent alone no longer shows a website preview when it is a Zrzur event.

**Events**
- Shortcut keys no longer fire while you type in a search or a reason.
- Moving a draft's start is saved, a deleted channel no longer moves an event somewhere else, and lists reload after a reconnect.

**Across the app**
- Arabic names and statuses read in their own direction, and the # stays in front of Arabic channel names.
- Save data now also covers GIFs, small icons, name fonts and your own camera.
- Dates and times follow your language even when you switch languages quickly.
- The phone app's error messages now say what went wrong in plain words, as on the web.

**Security**
This release also brings several security fixes across the app, the server pages and the desktop app. As always, we share the details privately with people who run their own Zrzur server.

## Thank you

Many of these changes came from your ideas and reports. Try a tournament with your friends, make a team, and tell us what you'd like next.
