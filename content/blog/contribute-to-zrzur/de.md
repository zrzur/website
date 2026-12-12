---
title: "Bei Zrzur mitmachen: hilf mit an einer Open-Source-Alternative zu Discord"
summary: Zrzur ist Open Source und wird von Freiwilligen gebaut. So machst du mit: Fehler und Ideen melden, übersetzen, programmieren, gestalten und Commits signieren.
date: 2026-12-12
tags: bei Open Source mitmachen, Open-Source-Alternative zu Discord, Zrzur GitHub, Zrzur übersetzen, AGPL
cover: /blog/contribute-to-zrzur/cover-de.jpg
---
Zrzur ist eine Open-Source-Alternative zu Discord, und jeder kann beim Bauen helfen. Du musst dafür nicht programmieren: Ein klarer Fehlerbericht, ein besserer Satz in deiner Sprache oder ein frischer Blick auf ein Design zählen genauso. Dieser Beitrag zeigt alle Wege, bei Zrzur mitzumachen, und was du vorher wissen solltest.

## Open Source, von Freiwilligen gebaut

Der Code des Servers, der Apps und dieser Website ist öffentlich auf [GitHub](https://github.com/zrzur). Hinter Zrzur stehen keine Firma und kein Vollzeitteam: Freiwillige bauen es neben Arbeit und Studium. Für dich heißt das zweierlei. Deine Hilfe bewegt wirklich etwas, und Antworten und Reviews können dauern. Hab bitte Geduld mit den Menschen auf der anderen Seite.

## Fehler melden und Ideen vorschlagen

Am schnellsten hilfst du, wenn du uns sagst, was schiefgelaufen ist.

- **In der App:** Öffne **Einstellungen → Feedback & Meldungen** und wähle **Fehler melden**. Dort verfolgst du den Stand deines Berichts, und bestätigte Berichte bringen das Abzeichen **Fehlerjäger**. Für eine Idee wähle **Funktion vorschlagen oder Feedback senden**: Menschen lesen sie, und die Antwort bekommst du unter **Support kontaktieren**.
- **Auf GitHub:** Eröffne ein Issue in dem Repository, zu dem das Problem gehört, und wähle ein Formular.
- **Sicherheitsprobleme** gehören nie in ein öffentliches Issue. Schick einen privaten Sicherheitsbericht über **Fehler melden** oder folge der Sicherheitsrichtlinie des Repositorys.

Ein guter Bericht sagt, was du getan hast, was du erwartet hast und was stattdessen passiert ist, auf welchem Gerät und in welcher Version. Ein Screenshot hilft, solange er keine privaten Nachrichten anderer zeigt.

## Zrzur übersetzen

Zrzur spricht sieben Sprachen: Englisch, Arabisch, Deutsch, Französisch, Spanisch, Russisch und vereinfachtes Chinesisch. Arabisch ist kein Nachgedanke: Jeder Bildschirm läuft von rechts nach links, in Hocharabisch.

Die Texte der App liegen im [Web-Repository](https://github.com/zrzur/web) als `.po`-Dateien, eine pro Sprache, verwaltet mit Lingui. Englisch ist die Quelle. Jede Änderung an der App bringt ihre neuen Texte auf Englisch, Arabisch und Deutsch mit, und eine automatische Prüfung hält eine Änderung an, wenn eine arabische oder deutsche Zeile fehlt. Bei Französisch, Spanisch, Russisch und Chinesisch zählt Hilfe gerade am meisten.

Du kannst auf zwei Arten helfen:

- **Ohne Code:** Wenn eine Zeile in deiner Sprache holprig klingt, sag uns über **Funktion vorschlagen oder Feedback senden**, wie sie lauten sollte.
- **Mit einem Pull Request:** Bearbeite die Datei `messages.po` deiner Sprache und öffne einen Pull Request.

## Code schreiben

Das sind die öffentlichen Repositorys:

- **backend** (Rust): die API, Echtzeit-Ereignisse, Dateien und Medien.
- **web** (Solid.js): die App im Browser.
- **desktop** (Tauri): die App für Windows, macOS und Linux.
- **sdk-js** (TypeScript): die Bibliothek für Bots und Apps.
- **self-hosted** (Docker): betreibe deinen eigenen Zrzur-Server.
- **website** (Solid.js): der Quellcode dieser Website.

Fang mit der README und der `CONTRIBUTING.md` des Repositorys an. In den Repositorys web und backend zweigst du von `beta` ab und öffnest deinen Pull Request gegen `beta`. Ein Thema pro Pull Request, führe den Build und die Tests aus, die die README nennt, und committe niemals Passwörter, Schlüssel, Tokens, `.env`-Dateien oder echte Konfiguration. Öffentliche Repositorys prüfen außerdem jede Datei gegen eine geprüfte Liste, damit nichts Privates aus Versehen veröffentlicht wird; die `CONTRIBUTING.md` erklärt den einen Befehl, den du dafür brauchst.

## Jeden Commit signieren

Jeder Commit muss mit dem Developer Certificate of Origin abgezeichnet sein. Dafür reicht ein Schalter:

```
git commit -s -m "Short description of the change"
```

Damit bestätigst du, dass du die Änderung geschrieben hast oder das Recht hast, sie unter der Lizenz des Repositorys einzureichen. Git fügt eine Zeile `Signed-off-by` mit deinem Namen hinzu.

## Die Lizenz in einfachen Worten

Der größte Teil von Zrzur steht unter der **AGPL-3.0**, einer Lizenz für freie Software. Du darfst den Code nutzen, untersuchen, ändern und weitergeben. Die wichtigste Bedingung: Wenn du Zrzur änderst und als Dienst für andere betreibst, musst du diesen Menschen den Quellcode deiner geänderten Fassung anbieten. So bleiben Zrzur und jede Kopie davon offen. Zrzur baut auf Stoat (früher Revolt) auf, und dessen Copyright-Hinweise und Nennungen bleiben erhalten. Die Bot-Bibliothek `@zrzur/sdk` steht unter der MIT-Lizenz. Was du beiträgst, wird unter der Lizenz des Repositorys veröffentlicht, zu dem du beiträgst.

## Design, Doku und Testen

Code ist nur ein Teil der Arbeit. Designerinnen, Tester und Schreibende sind ebenso willkommen.

- **Design:** Zrzur sieht flach und ruhig aus. Ideen, die das Bestehende verfeinern, sind mehr wert als ein ganz neues Layout.
- **Doku:** Jedes Repository hat eine README, und das SDK hat einen vollständigen Leitfaden. Wenn dich etwas verwirrt hat, hilft eine kurze Korrektur der Doku der nächsten Person.
- **Testen:** Probier neue Versionen auf deinen Geräten aus und melde, was kaputtgeht, besonders auf Arabisch und auf Handys.
- **Selbst hosten:** Betreib Zrzur auf deinem eigenen Server und erzähl uns, was du dabei lernst. Der [Leitfaden zum Selbsthosten](/de/blog/self-host-zrzur) zeigt, wie es geht.
- **Bots:** Bau einen Bot und teile ihn mit anderen Communitys. Fang mit [deinem ersten Zrzur-Bot](/de/blog/build-a-zrzur-bot) an.

## Ein paar Grundregeln

Die Repositorys folgen einem Verhaltenskodex: Sei freundlich und geh von guten Absichten aus. Melde Probleme mit Zrzur bei Zrzur, nicht beim Stoat-Team. Und setz die Freiwilligen bitte nicht unter Druck, wenn eine Antwort dauert; respektvolle Fragen sind immer willkommen.

## Wie geht es weiter?

Such dir eine kleine Sache aus und leg los: [Öffne Zrzur](https://app.zrzur.com) und melde den ersten Fehler, über den du stolperst, oder stöbere [im Code auf GitHub](https://github.com/zrzur). Lies, [wer Zrzur am Laufen hält](/de/blog/support-zrzur), um zu sehen, was sonst noch hilft, und [was Zrzur ist](/de/blog/what-is-zrzur), wenn du neu bist. Mehr findest du auf der [Unterstützen-Seite](/de/support) und der [Entwicklerseite](/de/developers).
