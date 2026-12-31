---
title: Zrzur 26.3.3: alles Neue in dieser Version
summary: Profile in Bannerfarben, sanfte Bewegung, zuverlässigere Anrufe und Benachrichtigungen und Dutzende behobene Probleme. Alles Neue und alles Behobene in Zrzur 26.3.3.
date: 2026-11-29
cover: /blog/zrzur-26-3-3/cover-de.jpg
tags: Zrzur 26.3.3, Updates, neue Funktionen, Discord-Alternative
---
Zrzur 26.3.3 ist jetzt für alle da: auf [app.zrzur.com](https://app.zrzur.com/) und in der Desktop-App auf der [Download-Seite](/de/download). In dieser Version ging es darum, Zrzur schneller, ruhiger und klarer zu machen und Dutzende Probleme zu beheben, die ihr uns gemeldet habt. Hier ist alles, was sich geändert hat, und danach alles, was wir behoben haben.

## Profile

- **Farben aus dem Banner:** Eine Profilkarte übernimmt ihre Farben aus dem Bannerbild, sodass jedes Profil von oben bis unten wie aus einem Guss wirkt. Die Farben stehen sofort beim Öffnen, ohne kurz die alten zu zeigen.
- **Vorgeladen:** Zeigst du auf einen Namen, bereitet Zrzur die Karte schon vor dem Klick vor, sodass sie sofort aufgeht.
- **Klarere Reihenfolge:** Kontodaten wie das Beitrittsdatum stehen jetzt am Ende der Karte. Die Statusblase ist dunkles Glas und bleibt über jedem Banner gut lesbar.
- **Kreationen:** Designs erscheinen so, wie sie getragen aussehen, drei pro Reihe.

## Sanfte Bewegung überall

- Reaktionszahlen rollen zur neuen Zahl, und das Ungelesen-Abzeichen pulsiert kurz, wenn es sich ändert.
- Neue Nachrichten und ihre Trenner gleiten sanft herein, und Bilder blenden ein, sobald sie geladen sind.
- Die Bewegung folgt der Sprache, im Arabischen also von rechts nach links.
- In den Einstellungen kannst du Bewegung abschwächen oder ausschalten.

## Menüs und Fehlermeldungen

- **Menüs:** ein ruhiges Design in Zrzurs eigenen Farben. Tooltips haben weichere Ecken.
- **Fehlermeldungen:** Sie sagen jetzt in einfachen Worten, was passiert ist, zum Beispiel wie groß eine Datei sein darf, statt technischer Meldungen. Alle sind übersetzt.

## Anrufe und Bildschirmfreigabe

- Ein geteilter Bildschirm erscheint in jedem Anruf groß und lässt sich im Vollbild öffnen.
- Auf dem Handy wird ein Anruf als kleine Leiste gezeigt, und die Gesichter bleiben sichtbar.
- **Anrufe in Direktnachrichten:** Sie enden, wie sie sollen, und das Klingeln hört nach einem Neustart auf. Öffnest du Zrzur auf einem anderen Gerät, läuft derselbe Anruf dort weiter, statt neu zu beginnen.
- **Privatsphäre:** Über eine Nachrichtenanfrage, die du nicht angenommen hast, kann dich niemand anrufen, ebenso wenig jemand, den du blockiert hast. Wer während eines Anrufs blockiert wird, verlässt ihn.
- **Volle Sprachkanäle:** Eigentümer, Admins und alle, die Mitglieder verschieben dürfen, können trotzdem beitreten.

## Benachrichtigungen

- Benachrichtigungen kommen zuverlässiger an, auch wenn Zrzur in einem anderen Tab offen ist, und sie funktionieren jetzt auch in Safari.
- Deine Einstellungen gelten auch dann, wenn die App geschlossen ist.
- Eine Nachrichtenanfrage bleibt still, bis du sie annimmst.
- In den Einstellungen gibt es einen Knopf, um Benachrichtigungen zu testen.

## Serverliste

- Ziehen und Ablegen ist präzise: Du siehst genau, wo ein Server landet.
- Ordner erscheinen in ihrer Farbe, und ein geschlossener Ordner zeigt seine Server nebeneinander.

## Designs und das Creator-Studio

- **Effekte:** Sie laufen auf dem Profil in voller Länge und sind sofort nach dem Veröffentlichen live, wie jedes andere Design.
- **Blitzprüfung:** Sie läuft schon vor dem Hochladen. Das Studio sagt dir, wo dein Design blinkt, in welcher Sekunde und wie weit über dem Limit, damit du es beheben kannst, bevor es abgelehnt wird. Das Limit gilt für alle gleich, weil es Menschen mit fotosensitiver Epilepsie schützt.
- **Paket-Uploads:** Sie prüfen die Länge jedes Effekts vor dem Senden und erklären jede Ablehnung in klaren Worten.
- **Designseiten:** Die Seite eines Designs zeigt es auf deinem ganzen Profil, und das kleine Designfenster ist jetzt schlicht: Name, wer es gemacht hat, und die Knöpfe.
- **Namensschilder:** Im Arabischen werden sie gespiegelt, sodass die Grafik immer gegenüber dem Namen steht.
- **Namenseffekte:** Leuchten und Rand liegen auf den Buchstaben selbst, ohne Kasten um einen Namen auf einem Namensschild.

## Die Desktop-App

- Zrzurs eigene Benachrichtigungen unter Windows und ein Ungelesen-Zähler auf jedem System. Ein Klick auf eine Benachrichtigung holt das Fenster zurück.
- **Neue Installer:** ein gestaltetes macOS-Disk-Image, ein `.rpm` für Fedora sowie Flatpak und AppImage für Linux.
- Hol sie dir auf der [Download-Seite](/de/download); die neuen Installer liegen auf der [GitHub-Release-Seite](https://github.com/zrzur/desktop/releases/tag/v26.3.3).

## Schneller und leichter

Der erste Download der App ist kleiner. Der Player für Sprachnachrichten und der Videoplayer laden erst, wenn eine Nachricht sie braucht, sodass Zrzur schneller startet, besonders auf dem Handy.

## Behobene Probleme

Diese Version behebt auch eine lange Liste von Dingen, die ihr gemeldet oder wir beim Testen gefunden haben:

**Profile und Designs**
- Eine Profilkarte zeigte kurz ihre alten Farben vor denen des Banners und lud langsam. Jetzt öffnet sie sofort in den richtigen Farben.
- Der Bereich Kreationen wiederholte Designs und zeigte mehr, als Platz hatte, und das Bild eines Namensschilds ragte aus seinem Kasten. Jetzt zeigt er drei Designs, ordentlich und jedes vollständig.
- Effekte wurden nach vier Sekunden abgeschnitten, egal wie lang sie waren. Jetzt laufen sie vollständig.
- Beim Hochladen eines Design-Pakets fiel der Effekt stillschweigend weg. Jetzt prüft das Studio die Länge vor dem Senden und erklärt den Grund.
- Wurde ein Design wegen Blinkens abgelehnt, gab es keine Erklärung. Jetzt nennt das Studio Stelle, Zeitpunkt und wie weit es darüber liegt.
- Effekte warteten auf eine unnötige Prüfung. Jetzt sind sie sofort live.
- Die Seite eines Effekts zeigte eine leere Karte statt deines Profils, und das Designfenster war gedrängt: Text brach Wort für Wort um, und der Knopf „Anwenden“ sah aus wie normaler Text. Jetzt ist alles klar und aufgeräumt.
- Im Arabischen lag die Grafik eines Namensschilds unter dem Namen. Jetzt steht sie immer auf der Gegenseite.
- Um einen Namen in Rollenfarbe erschien auf einem Namensschild ein grauer Kasten. Jetzt liegt das Leuchten nur auf den Buchstaben.

**Anrufe**
- Ein Anruf in Direktnachrichten blieb offen, nachdem die letzte Person gegangen war, und das Klingeln ging nach einem Neustart weiter. Beides ist behoben.
- Zrzur auf einem zweiten Gerät startete den Anruf neu. Jetzt läuft er dort weiter.
- Über eine nicht angenommene Nachrichtenanfrage konnte dich jemand anrufen, und eine blockierte Person blieb im Anruf. Beides ist geschlossen.
- Ein geteilter Bildschirm war klein und ließ sich nicht im Vollbild öffnen, und ein geteilter Handybildschirm erschien seitlich. Jetzt ist er groß und aufrecht.
- Wer Mitglieder verschieben darf, kam nicht in einen vollen Sprachkanal. Jetzt geht es.

**Benachrichtigungen und Anmeldung**
- Benachrichtigungen kamen nicht an, wenn Zrzur in einem anderen Tab offen war, und funktionierten nicht in Safari. Jetzt kommen sie in beiden Fällen.
- Deine Benachrichtigungseinstellungen wurden bei geschlossener App ignoriert. Jetzt gelten sie.
- Wer gesperrt oder gebannt war, sah bei der Anmeldung einen unklaren Fehler. Jetzt steht der Grund in einer klaren Karte.

**In der ganzen App**
- Die Kanalliste sprang beim Öffnen eines Kanals nach oben. Jetzt bleibt sie, wo sie war.
- Das Ziehen von Servern war ungenau, und geschlossene Ordner stapelten ihre Server übereinander. Jetzt ist das Ziehen präzise und die Ordner sind ordentlich.
- Manche Namen blieben „Unbekannter Nutzer“, wenn sie beim ersten Mal nicht luden. Jetzt versucht Zrzur es erneut.
- Fehlermeldungen waren technisch und wiederholten sich. Jetzt sind sie in einfachen Worten und übersetzt.
- Die Designs-Seite war beim Laden kurz leer, und die Typenleiste schwebte darüber. Jetzt öffnet sie sofort und bleibt stabil.
- Die Karten der Steam-Spiele waren ungleich groß. Jetzt sind sie gleich.
- Das `.rpm`-Paket für Linux ließ sich nicht bauen. Jetzt gibt es es mit den anderen Installern.

## Danke

Viele dieser Änderungen kamen aus eurem Feedback. Sagt uns weiter, was euch stört und was ihr euch wünscht: Jede Version entsteht mit euch.
