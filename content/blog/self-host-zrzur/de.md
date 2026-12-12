---
title: "Zrzur auf deinem eigenen Server: eine Anleitung zum Selbsthosten"
summary: Zrzur ist Open Source, also kannst du denselben Server, der zrzur.com antreibt, auf einem eigenen Rechner betreiben. Was du brauchst, die fünf Befehle und wie du ihn aktuell hältst.
date: 2026-12-12
tags: selbst gehosteter Chat, Zrzur selbst hosten, Open-Source-Discord-Alternative, Docker
cover: /blog/self-host-zrzur/cover-de.jpg
---
Zrzur ist Open Source unter der AGPL-3.0. Das heißt, du bist nicht an zrzur.com gebunden: Du kannst genau denselben Servercode auf einem Rechner betreiben, über den du selbst bestimmst, unter deiner eigenen Adresse, für deine Freunde, deine Community oder deine Organisation. Dieser Beitrag erklärt, für wen das gedacht ist, was du brauchst und wie es funktioniert.

## Dein eigener Server oder zrzur.com?

Beide laufen mit demselben Code. Der Unterschied ist, wer sich darum kümmert.

- **Auf zrzur.com** betreibt das Zrzur-Team alles. Du nutzt app.zrzur.com mit einem Konto für jeden Server, Einladungslinks liegen auf zrzur.cc, die Daten werden in der EU gespeichert (Frankfurt am Main), Updates passieren für dich, und Entdecken und Zrzur Designs sind dabei.
- **Auf deinem eigenen Server** wählst du die Adresse (zum Beispiel chat.example.com), die Konten gehören dir (offen für alle oder nur mit Einladung), und die Daten bleiben auf deinem Rechner. Dafür sind Updates, Backups und Moderation deine Sache. Entdecken und Zrzur Designs gehören nicht zum selbst gehosteten Paket.

## Für wen das gedacht ist

- **Freunde und Familie:** ein kleiner Computer zu Hause, der immer läuft. Er braucht einen Domainnamen und muss aus dem Internet erreichbar sein.
- **Communities:** ein gemieteter virtueller Server (VPS) für eine Gaming-Gruppe, einen Verein oder eine offene Community, mit deinen eigenen Regeln.
- **Organisationen:** Vereine, Schulen und Firmen, die ihren Chat auf eigenen Rechnern haben wollen, nach ihren eigenen Richtlinien.

## Was du brauchst

- Einen **Linux-Server** mit Docker Engine, dem Docker-Compose-Plugin (Version 2 oder neuer), Git, Bash und OpenSSL. Windows und macOS deckt die Anleitung nicht ab: Nimm Linux oder eine virtuelle Linux-Maschine.
- Mindestens **2 CPU-Kerne, 4 GB Arbeitsspeicher und 20 GB Speicherplatz**. Hochgeladene Dateien brauchen mit der Zeit mehr Platz.
- Einen **Domainnamen** mit einem DNS-A-Eintrag (und AAAA für IPv6), der auf den Server zeigt.
- Ein **Cloudflare-Konto** für das Captcha bei der Registrierung (Turnstile). Deine Domain muss nicht bei Cloudflare liegen.
- **Offene Ports:** 80 und 443 TCP für das Web, 7881 TCP und 50000 bis 50100 UDP für Sprache.

## Fünf Befehle

Alles kommt als ein einziger Docker-Compose-Stack. Caddy holt sich das Let's-Encrypt-Zertifikat für deine Domain von selbst, und LiveKit bringt Sprache, Kamera und Bildschirmfreigabe.

```
git clone https://github.com/zrzur/self-hosted.git
cd self-hosted
./generate_config.sh chat.example.com
docker compose pull
docker compose up -d
```

Das Skript fragt nach den Captcha-Schlüsseln, ob Zrzur hinter einem anderen Reverse Proxy läuft und ob Kamera und Bildschirmfreigabe eingeschaltet werden sollen. Öffne dann deine Domain im Browser und leg das erste Konto an. E-Mail ist optional: Ohne sie sind neue Konten sofort bereit. Richte sie ein, bevor du die Registrierung für andere öffnest.

## Updates und Backups

Mach vor jedem Update ein Backup, denn Änderungen an der Datenbank laufen von selbst, wenn der Server startet. Bewahre `secrets.env` sicher auf (ohne sie lassen sich die Dateien nicht entschlüsseln), sichere die Datenbank mit einem Dump und kopiere den Ordner `data/minio`. Dann aktualisierst du mit `git pull`, `docker compose pull` und `docker compose up -d`.

## Bots und Apps auf deinem eigenen Server

Bots, die mit `@zrzur/sdk` gebaut sind, funktionieren auch auf deinem Server: Richte sie mit den Optionen `apiUrl`, `wsUrl` und `cdnUrl` auf deine Adressen aus. Mehr dazu in [Bau deinen ersten Zrzur-Bot](/de/blog/build-a-zrzur-bot).

Die vollständige Anleitung mit allen Optionen steht auf der [Seite zum Selbsthosten](/de/selfhost) und im Repository [zrzur/self-hosted](https://github.com/zrzur/self-hosted).
