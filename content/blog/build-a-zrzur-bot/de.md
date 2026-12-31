---
title: "Bau deinen ersten Zrzur-Bot mit @zrzur/sdk"
summary: Slash-Befehle, Buttons, Menüs und Formulare für deinen Server. Leg im Entwicklerportal einen Bot an, installiere @zrzur/sdk und beantworte dein erstes /ping, Schritt für Schritt.
date: 2026-12-12
tags: Zrzur-Bot, Chatbot, Slash-Befehle, discord.js-Alternative, Entwickler
cover: /blog/build-a-zrzur-bot/cover-de.jpg
---
Bots bringen Leben in einen Server: Sie begrüßen neue Mitglieder, starten Umfragen, verteilen Rollen, öffnen Tickets und sorgen für Ordnung. Auf Zrzur baust du sie mit **@zrzur/sdk**, und seine Bot-API folgt discord.js. Wenn du schon einmal einen Discord-Bot geschrieben hast, kannst du also das meiste von dem, was du weißt, weiter nutzen.

## Was du brauchst

- **Node.js 22.3 oder neuer** (Deno 2.2 geht auch). Das SDK bringt seine eigenen TypeScript-Typen mit und hat keine nativen Abhängigkeiten.
- Ein Zrzur-Konto und einen eigenen Server zum Testen. Ein Server ist in wenigen Sekunden angelegt, und dort kannst du gefahrlos Dinge ausprobieren.

## 1. Leg den Bot an

Öffne das [Entwicklerportal](https://developers.zrzur.com), leg eine Anwendung an und kopiere ihr **Token**. Das Token ist das Passwort des Bots: Bewahre es in einer Umgebungsvariable auf, nie in deinem Code, und füge es nie in einen Chat ein.

## 2. Installiere das SDK

```
npm install @zrzur/sdk
```

## 3. Ein Bot, der auf /ping antwortet

Das ist der ganze Bot. Er wartet auf den Befehl `/ping` und antwortet mit „Pong!“:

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

Registriere den Befehl einmal mit dem REST-Client (die README des SDK zeigt, wie), und starte den Bot dann mit gesetzten `ZRZUR_BOT_TOKEN` und `ZRZUR_BOT_ID`. Ein Bot beantwortet eine Interaktion innerhalb von 3 Sekunden oder schiebt seine Antwort auf.

## 4. Füg ihn deinem Server hinzu

Lade den Bot mit dem Link aus seinen Einstellungen im Portal ein. Probier ihn zuerst in deinem eigenen Server aus und teile ihn dann mit anderen.

## Was dein Bot kann

- **Slash-Befehle** mit Optionen, Unterbefehlen und Autovervollständigung sowie Rechtsklick-Befehle für Mitglieder und Nachrichten.
- **Buttons und Menüs**, um Optionen, Mitglieder, Rollen oder Kanäle auszuwählen.
- **Formulare:** Pop-up-Formulare mit Textfeldern, Kontrollkästchen, Auswahlen und Datei-Uploads.
- **Reichhaltige Nachrichten:** Embeds, Anhänge und Layout-Blöcke wie Abschnitte, Galerien und Trennlinien.
- **Events:** neue Nachrichten, Mitglieder und mehr über das Gateway, mit Intents, damit der Bot nur bekommt, was er braucht.
- **Interaktionen über HTTP:** keine offene Verbindung nötig. Empfange Befehle an deiner eigenen HTTPS-Adresse, signiert mit HMAC-SHA256.

## Fang mit einem Beispiel an

Im Repository des SDK liegen fertige Bots zum Kopieren: Willkommensnachrichten, Umfragen mit Buttons, selbst wählbare Rollen, Tickets mit Formular und privatem Kanal, Moderationsbefehle und ein Bot für Spieleabende, der alles auf einmal nutzt.

Du betreibst deinen eigenen Zrzur-Server? Richte den Bot mit den Optionen `apiUrl`, `wsUrl` und `cdnUrl` von `new Client()` darauf aus. Mehr auf der [Entwicklerseite](/de/developers), und lies bitte die [Entwicklerbedingungen](/de/legal/developer-terms), bevor du einen Bot veröffentlichst.
