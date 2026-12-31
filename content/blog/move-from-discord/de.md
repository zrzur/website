---
title: "Von Discord zu Zrzur umziehen: So nimmst du deinen Server mit"
summary: So ziehst du von Discord zu Zrzur um: Kanäle, Kategorien und Rollen aus einer Discord-Servervorlage übernehmen, Mitglieder einladen, Bots einrichten, mit einfacher Checkliste.
date: 2026-12-12
tags: von Discord umziehen, Discord-Alternative, Discord-Servervorlage, Discord-Server umziehen, Discord zu Zrzur
cover: /blog/move-from-discord/cover-de.jpg
---
Eine Community von Discord in eine andere App umzuziehen klingt nach Wochen voller Arbeit. Mit Zrzur ist es meist ein Nachmittag: Du übernimmst den Aufbau deines Servers aus einer Discord-Servervorlage, lädst deine Leute mit einem Link ein und richtest den Rest Schritt für Schritt ein. Diese Anleitung zeigt, wie du von Discord zu Zrzur umziehst, was mitkommt, was dort bleibt und was du prüfen solltest, bevor du die Türen öffnest.

Zrzur ist ein unabhängiges Projekt und steht in keiner Verbindung zu Discord.

## Was vertraut bleibt

Deine Mitglieder müssen keine neue App lernen. Zrzur funktioniert so, wie sie es kennen:

- **Server** mit **Kategorien** und **Kanälen**: Text, Sprache, Foren und Threads.
- **Rollen und Berechtigungen** für den ganzen Server oder einzelne Kanäle.
- **Sprachkanäle** zum Reinspringen, **Bildschirmfreigabe** und **Bühnenkanäle**.
- Die Formatierung, die man von Discord kennt, auf Basis von Markdown, dazu Emojis, Reaktionen und Antworten.

Warum wir diesen Aufbau behalten haben, erklären wir in [Warum Zrzur wie Discord aussieht](/de/blog/why-it-looks-familiar).

## Kanäle und Rollen deines Servers von Discord übernehmen

Du musst deinen Server nicht von Hand neu bauen. Discord kann den Aufbau eines Servers in eine **Servervorlage** verwandeln, und Zrzur kann sie lesen.

**In Discord:**

1. Öffne **Server Settings**, dann **Server Templates**.
2. Gib der Vorlage einen Namen und tippe auf **Generate Template**.
3. Kopiere den Link der Vorlage.

**In Zrzur:**

1. [Öffne Zrzur](https://app.zrzur.com) und tippe auf das Plus in der Serverliste, um einen Server zu erstellen.
2. Wähle unter **Oder fertig starten** den Punkt **Server-Einrichtung übernehmen**.
3. Füge den Vorlagenlink ein und tippe auf **Vorlage lesen**. Lässt sich der Link nicht lesen, wähle **Kein Link? Füge stattdessen den Vorlagentext ein** und folge der kurzen Anleitung.
4. Zrzur zeigt dir, was gebaut wird: die Zahl der Kategorien, Kanäle und Rollen, jeden Kanal unter seiner Kategorie und die Rollen, die höchste zuerst. Zu diesem Zeitpunkt existiert noch nichts.
5. Füge ein Symbol und einen Namen hinzu, stimme den Regeln für Serverbetreiber zu und tippe auf **Server anlegen**.

**Zrzur fragt nie nach deinem Discord-Passwort**, und auf deinem Discord-Server ändert sich nichts. Kopiere nur einen Server, den du betreibst oder kopieren darfst.

## Was mitkommt und was dort bleibt

**Kommt mit:** Kategorien, Kanäle, Rollen, ihre Farben und die Berechtigungen, für die Zrzur eine Entsprechung hat.

**Bleibt dort:** Nachrichten, Mitglieder, Bots, Dateien und angepinnte Nachrichten. Auch die Einstellungen zur Sprachqualität, der AFK-Kanal und das Serverbild kommen nicht mit. Eine Vorlage enthält keine Emojis, die fügst du nach dem Bau selbst hinzu.

Vor dem Bau zeigt dir die Liste **Kommt nicht mit** genau, was weggelassen wurde, zum Beispiel Kanäle einer Art, die Zrzur nicht bauen kann, Berechtigungen für einzelne Mitglieder oder zu lange Namen. Altersbeschränkte Kanäle bleiben altersbeschränkt und folgen den Altersregeln von Zrzur.

Nach dem Bau kannst du sie unter **Bring deine Emojis mit** von deinem Computer hinzufügen. Speichere die Emoji-Bilder deines Servers aus Discord und wähle die Dateien dann in Zrzur aus. Der Dateiname wird zum Namen des Emojis. Ein Server kann bis zu 250 Emojis haben.

## Rollen und Berechtigungen prüfen

Zrzur ordnet Berechtigungen so genau zu, wie es geht. Prüfe sie, bevor du Leute einlädst. Zwei Dinge brauchen einen Blick:

- **Die Kontrolle wird zurückgehalten.** Den Server, seine Rollen und Berechtigungen zu verwalten, wird nicht übernommen. Rollen, die das konnten, tragen den Hinweis **Kontrolle zurückgehalten**, und du schaltest es selbst unter **Servereinstellungen → Rollen** ein.
- **Rollen starten leer.** Niemand hat eine Rolle, bis Leute beitreten. Verteile sie in den **Servereinstellungen**, sobald deine Mitglieder da sind. Eine Rolle, die zu einem Discord-Bot gehörte, kannst du dort entfernen.

Ein Zrzur-Server fasst bis zu 500 Kanäle und 250 Rollen. Hat deine Vorlage mehr, zeigt dir die Vorschau, was weggelassen wurde.

## Lade deine Mitglieder ein

Ist der Server fertig, bekommst du einen **Einladungslink** und **eine Nachricht für deine alte Community**, die du anpassen kannst. Zrzur postet nirgendwo etwas: Du kopierst die Nachricht und postest sie selbst dort, wo deine Community heute liest.

Einladungslinks funktionieren in jedem Browser, niemand muss etwas installieren. Man öffnet den Link, wählt einen Namen und ist im Server; die E-Mail wird danach bestätigt. Wer die App möchte, findet sie auf der [Download-Seite](/de/download).

Du musst nicht alle auf einmal umziehen. Viele Communitys beginnen mit einem Kanal oder einem wöchentlichen Sprachtreffen und wachsen von dort.

## Bots: was es gibt und was du tun kannst

Deine Discord-Bots bleiben dort, denn sie sind für Discord gebaut. In Zrzur hast du drei Möglichkeiten:

- **Einen Bot finden** unter **Entdecken**, wo öffentliche Server und Bots stehen. Ein verifizierter Bot trägt ein deutliches Kennzeichen.
- **Webhooks nutzen**, damit ein anderer Dienst in einen Kanal posten kann.
- **Einen eigenen bauen** mit **@zrzur/sdk**. Die Bot-API folgt discord.js, wenn du also schon einen Discord-Bot geschrieben hast, nimmst du das meiste mit: Slash-Befehle, Buttons, Menüs und Formulare. Starte mit [Bau deinen ersten Zrzur-Bot](/de/blog/build-a-zrzur-bot) oder der [Entwicklerseite](/de/developers).

## Was in Zrzur anders ist

- **Open Source** unter der AGPL-Lizenz: [der Code liegt auf GitHub](https://github.com/zrzur).
- **In der EU gehostet**, ohne Werbung auf Basis von Profiling.
- **Sieben Sprachen**, mit Arabisch von Grund auf und richtigem Rechts-nach-links.
- **Eingebaute Werkzeuge für Communitys:** Lobby, Willkommensfragen, die Rollen vergeben, Events, AutoMod sowie Turniere und Teams.
- **Ende-zu-Ende-verschlüsselte Direktnachrichten und Gruppenchats** für alle, die es einschalten. Serverkanäle sind nicht Ende-zu-Ende-verschlüsselt, damit deine Moderation sie weiter lesen kann. Mehr in [Datenschutz und Sicherheit in Zrzur](/de/blog/zrzur-privacy-security).

## Checkliste: von Discord umziehen

1. Erstelle in Discord eine Servervorlage und kopiere ihren Link.
2. Wähle in Zrzur **Server-Einrichtung übernehmen**, füge den Link ein und lies die Vorschau.
3. Lege den Server an und prüfe die Berechtigungen jeder Rolle.
4. Schalte die Kontrolle für deine Admin-Rollen selbst ein.
5. Bring deine Emojis mit.
6. Richte Lobby, Regeln, Willkommensfragen und AutoMod ein.
7. Füge die Bots hinzu, die du brauchst, oder bau sie selbst.
8. Poste deinen Einladungslink und deine Nachricht an die alte Community.
9. Verteile Rollen, sobald Leute ankommen.

## Wie geht es weiter?

[Öffne Zrzur](https://app.zrzur.com) und übernimm deine Server-Einrichtung. Lies dann [So richtest du einen Community-Server ein](/de/blog/set-up-community-server) für Lobby und Willkommensfragen, und [Schütze deinen Server](/de/blog/moderate-your-server), bevor die erste Welle Mitglieder kommt. Noch unentschlossen? Schau dir [Zrzur als Discord-Alternative](/de/blog/discord-alternative) oder alle [Funktionen](/de/features) an.
