---
title: "Sprachchat für schwache Computer: was Zrzur wirklich braucht"
summary: "Wie viel Speicher Zrzur beim Sprachchat braucht, von uns gemessen: rund 15 MB in der kleinen Sprach-App, rund 230 MB im Gespräch in der Desktop-App. Und was hilft."
date: 2026-12-31
tags: Sprachchat für schwache Computer, leichter Voice-Chat, schwacher PC, Gaming-Voice-Chat, Discord-Alternative
cover: /blog/voice-chat-weak-computers/cover-de.jpg
---
Auf einem alten oder günstigen Computer braucht das Spiel alles, was es bekommen kann. Eine Sprach-App, die daneben Hunderte Megabyte belegt, kann den Unterschied zwischen flüssig und ruckelig machen. Dieser Beitrag zeigt mit unseren eigenen Zahlen, wie viel Speicher Zrzur belegt und was du abschalten kannst.

## Was wir gemessen haben

| App und Moment | Speicher |
|---|---|
| Zrzur Voice, ausgeblendet | rund 13 MB |
| Zrzur Voice, im Gespräch mit offenem Chat | rund 15 MB |
| Desktop-App, frisch gestartet | rund 120 MB |
| Desktop-App, im Sprachgespräch | rund 230 MB |
| Desktop-App, im Gespräch mit Bildschirmfreigabe in 1080p und 60 Bildern | rund 380 MB |

So liest du die Zahlen:

- Es ist der private Speicher unter Windows 11, auf unserem eigenen Computer. Bei dir weicht er ab, vor allem wegen des Grafiktreibers.
- Die Desktop-App haben wir am 20. Dezember 2026 gemessen, kurz vor Version 27.0.1. Wer viele Bilder und Profile ansieht, braucht mehr.
- Die Browser-Version, macOS und Linux haben wir nicht gemessen und andere Apps nicht getestet. Einen Vergleich ziehen wir deshalb nicht.

## Was du nehmen solltest

- **Zrzur Voice** ist eine kleine, eigene App fürs Spielen: deine Sprachräume, der Chat des Raums, in dem du bist, und Bildschirmfreigabe. Ausgeblendet zeichnet sie nichts. Du meldest dich mit deinem normalen Konto an. [Hol sie dir auf GitHub](https://github.com/zrzur/voice/releases/latest).
- **Das Sprachfenster der Desktop-App** zeigt nur deine Räume, das Gespräch und seinen Chat. Es ist seit Version 27.0.2 dabei; du schaltest es in den Desktop-Einstellungen der App ein. Gut, wenn du nach dem Spiel die ganze App willst.
- **Der Browser** braucht keine Installation, belegt aber selbst Speicher. Schließ auf einem schwachen Computer andere Tabs, oder nimm eine der beiden oberen Möglichkeiten.

## Was auf einem schwachen Computer hilft

1. **Teile beim Spielen nicht deinen Bildschirm.** In unseren Zahlen kamen dadurch rund 150 MB dazu, und der Computer muss das Bild auch noch kodieren.
2. **Teile kleiner, wenn es sein muss.** Wähl in den Einstellungen der Freigabe eine niedrigere Auflösung und weniger Bilder.
3. **Blende Streams aus, die du nicht ansiehst.** Die Desktop-App empfängt keine Videos, die du nicht siehst.
4. **Probier es ohne den stärksten Geräuschfilter.** In Zrzur Voice braucht die zusätzliche Geräuschisolierung im Gespräch rund 50 MB mehr.
5. **Nimm ein Headset.** Dann brauchst du die Filter vielleicht gar nicht.
6. **Schalte „Daten sparen“ und „Bewegung reduzieren“ ein**, dann warten Animationen und Videos.

Eine schwache Verbindung ist ein anderes Problem als ein schwacher Computer. Wird die Verbindung schlecht, senkt Zrzur die Datenrate des Tons, damit das Gespräch hält, und hebt sie später wieder an.

## Was noch fehlt

Die Installer sind nicht signiert, deshalb warnen Windows und macOS beim ersten Mal; die [Download-Seite](/de/download) erklärt es. Sprache in der Desktop-App ist bisher unter Windows getestet, und das Spiel-Overlay gibt es nur dort.

## Probier es aus

Installiere Zrzur Voice, geh mit jemandem in einen Raum, starte dein schwerstes Spiel und schau in den Task-Manager. Liegen deine Zahlen weit neben unseren, [sag uns Bescheid](/de/legal/contact): Wir wollen es wissen. Alles Weitere zur Sprache steht in [Sprachchat und Bildschirmfreigabe](/de/blog/voice-chat-screen-sharing).
