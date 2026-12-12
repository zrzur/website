---
title: "Rollen und Berechtigungen in Zrzur, einfach erklärt"
summary: So funktionieren Rollen und Berechtigungen in Zrzur: Farben, Rollenreihenfolge, Ausnahmen für Kanäle und Kategorien, verknüpfte Rollen und fertige Vorlagen für dein Team.
date: 2026-12-12
tags: Zrzur Rollen, Server-Berechtigungen, Discord-Rollen Alternative, Kanalberechtigungen, Moderator-Rolle
cover: /blog/roles-and-permissions/cover-de.jpg
---
Rollen legen fest, wer auf deinem Server was darf: wer einen Kanal liest, wer darin schreibt, wer moderiert. Dieser Leitfaden erklärt Rollen und Berechtigungen in Zrzur in einfachen Worten, von der ersten Rolle über private Kategorien und die Rollenreihenfolge bis zu verknüpften Rollen, mit fertigen Vorlagen zum Übernehmen.

## Was eine Rolle ist

Eine Rolle ist ein Name für eine Gruppe von Mitgliedern, mit Berechtigungen und einer Farbe. Du findest sie unter **Servereinstellungen → Rollen**. Tippe auf **Rolle erstellen**, gib einen **Rollennamen** ein und wähle, was die Rolle darf. Ein Server kann bis zu 250 Rollen haben.

Vor jeder Rolle gibt es **Alle**: die **Standardberechtigungen**, die jedes Mitglied hat, mit oder ohne Rolle. Halte sie knapp. Jede Rolle, die du vergibst, fügt dann Rechte hinzu.

Rollen vergibst und entziehst du in der Mitgliederliste, oder du lässt die Leute sie über Willkommensfragen selbst wählen, wie unser Leitfaden zum [Einrichten eines Community-Servers](/de/blog/set-up-community-server) zeigt.

## Farben, Symbole und getrennte Anzeige

In den Einstellungen einer Rolle wählst du:

- **Rollenfarbe**: Die Namen der Mitglieder nehmen sie auf dem Server an. Die Rollenfarbe hat Vorrang vor der eigenen Namensfarbe, Schrift und Effekt bleiben aber.
- **Rollensymbol**: ein kleines Bild neben den Namen der Mitglieder.
- **Mitglieder getrennt anzeigen**: Die Mitglieder der Rolle stehen in der Mitgliederliste in einer eigenen Gruppe, zum Beispiel dein Team ganz oben.

## Die wichtigsten Berechtigungen

Es gibt viele Berechtigungen, gruppiert nach ihrem Bereich. Über diese solltest du zuerst nachdenken:

- **Kanal ansehen**, **Nachrichten senden** und **Nachrichtenverlauf lesen**: die Grundlagen fürs Lesen und Schreiben.
- **Verbinden** und **Sprechen**: Sprachkanäle betreten und darin reden.
- **Nachrichten verwalten**: Nachrichten anderer löschen und anheften.
- **Mitglieder Timeouten**, **Mitglieder kicken** und **Mitglieder sperren**: Moderation, und nur bei rangniedrigeren Mitgliedern.
- **Audit-Log ansehen**: sehen, wer was am Server geändert hat.
- **Rollen zuweisen**: rangniedrigere Rollen an rangniedrigere Mitglieder vergeben.
- **Rollen verwalten**, **Berechtigungen verwalten**, **Kanäle verwalten** und **Server verwalten**: den Server selbst ändern. Zusammen kommen sie fast der vollen Kontrolle gleich.
- **Administrator**: jedes Recht in jedem Kanal, auch in privaten. Nur ein Administrator oder der Besitzer kann es vergeben. Gib es nur Menschen, denen du vertraust.
- **Alle erwähnen** und **Andere einladen**: auf großen Servern besser nur für vertrauenswürdige Rollen.

## Ausnahmen für Kanäle und Kategorien

Die Berechtigungen für den ganzen Server sind der Ausgangspunkt. Ein Kanal oder eine Kategorie kann sie mit **Ausnahmen** ändern. Für jede Berechtigung bekommt eine Rolle eine von drei Einstellungen:

- **Erlauben**: Diese Rolle darf es hier.
- **Ablehnen**: Diese Rolle darf es hier nicht.
- **Standard (geerbt)**: Nichts ändert sich, die Rolle behält, was sie hat.

Machst du einen Kanal privat, sehen ihn nur die Rollen, die du hineinlässt. Der Serverbesitzer und Administratoren sehen immer jeden Kanal. Du kannst auch Ausnahmen für einzelne Mitglieder setzen.

Setzt du Ausnahmen an einer **Kategorie**, **folgt** jeder Kanal darin **der Kategorie**, bis du die Berechtigungen am Kanal selbst änderst. Einen aus Versehen geändert? Tippe auf **Kategorie folgen**: Die eigenen Rollenberechtigungen des Kanals werden entfernt, und er nutzt wieder die der Kategorie.

## So funktioniert die Rollenreihenfolge

Unter **Servereinstellungen → Rollen** stehen die Rollen von oben nach unten, die höchste zuerst. Ziehe sie, um die Reihenfolge zu ändern: Eine Rolle weiter oben steht im Rang über den Rollen darunter.

Die Reihenfolge zählt auf zwei Arten:

- **Wenn Rollen sich widersprechen, gewinnt die höhere.** Erlaubt eine deiner Rollen etwas in einem Kanal und eine höhere lehnt es ab, zählt die Ablehnung.
- **Du handelst nur unter dir.** Niemand kann eine Rolle auf Höhe seiner eigenen höchsten Rolle oder darüber ändern oder jemanden mit höherer Rolle kicken, sperren oder timeouten.

Also: Admin-Rolle ganz oben, Moderatoren darunter, normale Rollen weiter unten.
Wer den Server erstellt hat, ist sein **Besitzer**. Der Besitzer hat jedes Recht, sieht jeden Kanal und kann von niemandem gekickt, gesperrt oder getimeoutet werden. Mit **Inhaberschaft übertragen** geht der Server an jemand anderen; der neue Besitzer kann dich danach entfernen, also sei dir sicher.

## Verknüpfte Rollen

Neu in Zrzur 26.5: Eine Rolle kann eine **verknüpfte Rolle** sein. Wähle in den Einstellungen der Rolle unter **Verknüpfte Rolle** einen Dienst. Mitglieder, die unter **Einstellungen → Verknüpfungen** ein Konto bei diesem Dienst verknüpft haben, nehmen sich die Rolle selbst über **Deine Identität bearbeiten** im Servermenü und verlieren sie, wenn sie die Verknüpfung lösen. Das geht nur bei Rollen ohne Moderationsrechte.

## Bewährte Vorlagen

- **Moderator**: Nachrichten verwalten, Mitglieder Timeouten, Mitglieder kicken, Audit-Log ansehen, vielleicht Mitglieder sperren und Langsamen Modus umgehen. Kein Administrator.
- **Mitglied**: eine Rolle, die jeder Neue beim Beitritt bekommt, oder nach Regeln und Willkommensfragen. Gib ihr Kanal ansehen und Nachrichten senden in den Community-Kanälen und halte „Alle“ knapp.
- **Stumm**: eine Rolle mit **Ablehnen** bei Nachrichten senden und Sprechen, gesetzt an deinen Kategorien, damit jeder Kanal folgt. Stelle sie über die Mitgliederrolle, damit ihr Ablehnen gewinnt. Für kurze Pausen ist ein **Timeout** oft einfacher.
- **Verifiziert**: eine Rolle für Leute, die gezeigt haben, wer sie sind, zum Beispiel nach einer Bewerbung. Lass sie in einen Kanal, den andere nicht sehen.

Bevor du speicherst, nutze **Als Rolle ansehen**: Es zeigt die Kanäle und Aktionen einer Rolle. Nur deine Ansicht ändert sich, also geht beim Prüfen nichts kaputt.

## Fehler, die du vermeiden solltest

- **Administrator** an Helfer vergeben. Wähle lieber genau die nötigen Berechtigungen.
- Eine neue Rolle **über** deine eigene setzen: Du kannst sie dann nicht mehr ändern.
- Zu viel in **Alle**. Jedes Mitglied bekommt es, auch ein Fremder mit Einladungslink.
- Viele Kanäle einzeln ändern. Stelle die Kategorie ein und lass die Kanäle folgen.
- **Alle können unter einem anderen Namen schreiben** eingeschaltet lassen. Dann kann jeder als „Admin“ schreiben. Braucht dein Server das nicht, gib es nur einer Rolle.

## Wie es weitergeht

Lies, wie du [deinen Server schützt](/de/blog/moderate-your-server) mit AutoMod, Slowmode und Timeouts, und wie du Leute mit [Server-Bewerbungen](/de/blog/server-applications) hereinlässt. Neue Begriffe? Schau in [die Wörter von Zrzur erklärt](/de/blog/zrzur-words-explained) und alles Weitere in [alles in Zrzur](/de/blog/everything-in-zrzur). Bereit? [Öffne Zrzur](https://app.zrzur.com) und erstelle deine erste Rolle.
