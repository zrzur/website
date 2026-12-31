---
title: "Run Zrzur on your own server: a self-hosting guide"
summary: Zrzur is open source, so you can run the same server that powers zrzur.com on a machine you control. What you need, the five commands, and how to keep it updated.
date: 2026-12-12
tags: self-hosted chat, self-host Zrzur, open-source Discord alternative, Docker
cover: /blog/self-host-zrzur/cover-en.jpg
---
Zrzur is open source under the AGPL-3.0. That means you are not tied to zrzur.com: you can run the very same server code on a machine you control, at your own address, for your friends, your community or your organisation. This post explains who it is for, what you need and how it works.

## Your own server or zrzur.com?

Both run the same code. What changes is who looks after it.

- **On zrzur.com** the Zrzur team runs everything. You use app.zrzur.com with one account for every server, invite links live on zrzur.cc, data is kept in the EU (Frankfurt am Main), updates happen for you, and Discover and Zrzur Designs are included.
- **On your own server** you choose the address (such as chat.example.com), the accounts are your own (open to anyone or by invitation only), and the data stays on your machine. In return, updates, backups and moderation are yours to do. Discover and Zrzur Designs are not part of the self-hosted stack.

## Who it is for

- **Friends and family:** a small always-on computer at home. It needs a domain name and must be reachable from the internet.
- **Communities:** a rented virtual server (VPS) for a gaming group, a club or an open community, with your own rules.
- **Organisations:** associations, schools and companies that want their chat on their own machines, under their own policies.

## What you need

- A **Linux server** with Docker Engine, the Docker Compose plugin (version 2 or newer), Git, Bash and OpenSSL. Windows and macOS are not covered by the guide: use Linux or a Linux virtual machine.
- At least **2 CPU cores, 4 GB of memory and 20 GB of disk**. Uploaded files need more disk over time.
- A **domain name** with a DNS A record (and AAAA for IPv6) pointing at the server.
- A **Cloudflare account** for the sign-up captcha (Turnstile). Your domain does not have to be on Cloudflare.
- **Open ports:** 80 and 443 TCP for the web, 7881 TCP and 50000 to 50100 UDP for voice.

## Five commands

Everything comes as one Docker Compose stack. Caddy gets the Let's Encrypt certificate for your domain by itself, and LiveKit brings voice, camera and screen sharing.

```
git clone https://github.com/zrzur/self-hosted.git
cd self-hosted
./generate_config.sh chat.example.com
docker compose pull
docker compose up -d
```

The script asks for the captcha keys, whether Zrzur sits behind another reverse proxy, and whether to turn on camera and screen sharing. Then open your domain in the browser and create the first account. Email is optional: without it, new accounts are ready at once. Set it up before you open sign-up to others.

## Updates and backups

Take a backup before every update, because database changes run by themselves when the server starts. Keep `secrets.env` safe (the files cannot be decrypted without it), dump the database and copy the `data/minio` folder. Then update with `git pull`, `docker compose pull` and `docker compose up -d`.

## Bots and apps on your own server

Bots built with `@zrzur/sdk` work on your server too: point them at your addresses with the `apiUrl`, `wsUrl` and `cdnUrl` options. See [Build your first Zrzur bot](/blog/build-a-zrzur-bot).

The full guide, with every option, is on the [self-hosting page](/selfhost) and in the [zrzur/self-hosted](https://github.com/zrzur/self-hosted) repository.
