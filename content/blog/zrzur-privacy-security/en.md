---
title: "Privacy and security in Zrzur: an encrypted chat app, explained"
summary: How to keep your account and private chats safe in Zrzur, an encrypted chat app. End-to-end encrypted DMs, passkeys, two-step sign-in, spam filters, block and report.
date: 2026-12-12
tags: encrypted chat app, end-to-end encryption, private messaging, account security, Zrzur privacy
cover: /blog/zrzur-privacy-security/cover-en.jpg
---
Zrzur is a chat app for friends and communities, and since version 26.5 it is also an encrypted chat app for your private conversations. This guide shows every setting that keeps your account and your chats safe: what each one does, where to find it, and, just as important, what it does not protect.

## Encrypted chat: end-to-end encrypted DMs and group chats

Direct messages and group chats can be **end-to-end encrypted**. Only the people in the chat can read them, on devices they unlocked. Zrzur's servers keep only data they cannot read. The encryption uses **MLS**, an open standard for group encryption.

To turn it on, open **Settings → My account → Encryption** and press **Turn on encryption**. Then:

- You get **12 recovery words**. Write them down, in order, and keep them somewhere safe. With them you unlock your encrypted chats on a new device. Anyone who has them can read your encrypted messages, so never share them.
- You can also **add a passkey**, so you unlock with your fingerprint, your face or a security key instead of typing the words.
- From then on, new direct messages and groups with people who turned it on too are encrypted. A line in the chat says **Messages here are end-to-end encrypted.**

Your encrypted chats open only on devices you unlock. The keys stay in the tab's memory, and encryption locks by itself after 30 minutes without use, when you sign out or when you close the tab. You can also press **Lock now**.

If you lose both your recovery words and your passkeys, you can **start again** with new keys, but encrypted messages from before can no longer be read, by anyone. Not even Zrzur can recover them. That is the price of real encryption, so keep your words safe.

## What encryption does not cover

We would rather be clear than impressive:

- **Server channels are not end-to-end encrypted.** A community's moderators must be able to read their own channels.
- **Who talks to whom, and when, is still visible to the server.** Encryption hides what you say, not the fact that you talk.
- Encryption protects messages on the way and on our servers. It cannot protect a device someone else has unlocked, or a screenshot someone takes.

## Encrypted calls and encryption at rest

Calls in direct messages can be end-to-end encrypted as well. This is new, and we are still testing it in more browsers and apps. It works in a recent Chrome, Edge, Firefox or Safari, or in the [desktop app](/download). If someone in the call is not encrypted, the call tells you so.

Separately from your chats, Zrzur stores **email addresses and uploaded files encrypted** on its servers. A copied database alone does not give them away. Everything between your device and our servers is also encrypted in transit. Where the servers are and how long we keep data is in our post about [chat hosted in the EU](/blog/private-chat-eu).

## Lock your account: passkeys, two-step sign-in and devices

Open **Settings → My account → Account** and look under **Security**:

- **Passkeys:** sign in with your device's fingerprint, face or PIN instead of your password.
- **Authenticator app:** two-step sign-in with a code from an app on your phone.
- **Recovery codes:** one-time backup codes for when you cannot use your authenticator. Keep them offline.

Then open the **Devices** tab next to it. It lists every device signed in to your account, with when it was created and last used. Log out any device you do not recognise, or press **Log out other sessions** to sign out everywhere except where you are.

If someone changes your email address or your password, the email we send has a **"This wasn't me"** link that undoes the change.

## Control who can reach you

In **Settings → Privacy & safety → Privacy** you decide who gets through:

- **Direct messages:** everyone, friends and server members, or friends only.
- **Message requests:** first messages from people who are not your friends wait for your OK.
- **Friend requests:** limit them to server and group members, or turn them off.
- **Private account:** only friends see your profile, badges, look, online status and activity. Others see your name and picture only.

Requests from accounts that look like mass senders land in **Spam requests**. They do not notify you, and you can accept one to move it to your conversations. An account that sends too many message or friend requests in a short time has its new requests paused for a while, so one account cannot flood hundreds of people.

## Blur sensitive media

Under **Sensitive media** on the same page, choose **Show**, **Blur** or **Hide** for pictures that may be sexual, separately for direct messages from friends, direct messages from others, and servers. Your device checks the pictures and covers the ones that may be sexual. Nothing is sent anywhere. For people under 18, flagged pictures are always blurred or hidden.

## Ignore, block and report

- **Ignore** someone when you want quiet without a scene. You get no notifications, pings or calls from them, and their messages stay folded. They are not told and can still message you.
- **Block** someone when you want them gone. Blocked people cannot message you or send you requests.
- **Report** a message or a user from its menu with **Report message** or **Report user**. Illegal content can also go to us through the [report form](/report).

You manage the people you ignore or block in the **Ignored** and **Blocked** tabs of **Privacy & safety**, and you can follow your reports under **Settings → Feedback & reports → Reports & standing**.

## A five-minute checklist

1. Add a passkey or an authenticator app.
2. Turn on encryption and write down your 12 recovery words.
3. Check **Devices** and log out what you do not recognise.
4. Choose who can message you, and turn on message requests.
5. Pick your sensitive media settings.

## What next

[Open Zrzur](https://app.zrzur.com) and go through the checklist, or get the [desktop app](/download). To see everything that came with these features, read [what is new in Zrzur 26.5](/blog/zrzur-26-5). If you run a server, [moderating your server](/blog/moderate-your-server) covers AutoMod, roles and raids. And our [privacy policy](/legal/privacy) says exactly what we keep, and for how long.
