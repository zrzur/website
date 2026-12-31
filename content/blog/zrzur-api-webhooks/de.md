---
title: "Zrzur-API und Webhooks: der Entwicklerleitfaden nach deinem ersten Bot"
summary: Die Zrzur-API für Entwickler: HTTP-API und Echtzeit-Ereignisse, Webhooks mit Embeds, Anmelden mit Zrzur per OAuth2, Ratenbegrenzungen und die Entwicklerbedingungen.
date: 2026-12-12
tags: Zrzur API, Webhooks, OAuth2 Anmeldung, Chat-API, Entwickler
cover: /blog/zrzur-api-webhooks/cover-de.jpg
---
Dein erster Bot läuft – und jetzt? Dieser Leitfaden zeigt den Rest der Zrzur-API: die HTTP-API und Echtzeit-Ereignisse, Webhooks, die mit einer einzigen Anfrage in einen Kanal posten, „Mit Zrzur anmelden“ für deine Website, die Ratenbegrenzungen und die Entwicklerbedingungen. Wenn du noch keinen Bot gebaut hast, fang mit [deinem ersten Zrzur-Bot](/de/blog/build-a-zrzur-bot) an: Dieser Beitrag wiederholt ihn nicht.

## Die Bausteine der Zrzur-API

- **Die REST-API** unter `https://api.zrzur.com`. Ein Bot schickt sein Token im Header `x-bot-token`. Damit handelt ein Programm.
- **Das Gateway**, ein WebSocket unter `wss://events.zrzur.com`. Damit hört ein Programm zu: Nachrichten, Befehle, Klicks und Mitgliederänderungen kommen dort als Ereignisse an.
- **Webhooks**, die in einen Kanal posten, ohne Bot und ohne offene Verbindung.
- **OAuth2**, mit dem sich Menschen mit ihrem Zrzur-Konto auf deiner Website anmelden.

Es ist schlichtes HTTP und WebSocket, also geht jede Sprache. Jede Route, die ein Bot nutzen kann, ist als OpenAPI-Dokument veröffentlicht, und die vollständige Referenz steht im Entwicklerportal unter developers.zrzur.com, verlinkt auf der [Entwicklerseite](/de/developers).

## Die API aus Code aufrufen

In JavaScript oder TypeScript gibt dir der Kern von [@zrzur/sdk](https://www.npmjs.com/package/@zrzur/sdk) einen typisierten HTTP-Client und einen Gateway-Client:

```
import { Api, Gateway, Intents } from "@zrzur/sdk";

const api = new Api({
  baseURL: "https://api.zrzur.com",
  authentication: { bot: process.env.ZRZUR_BOT_TOKEN },
});

const me = await api.get("/users/@me");
await api.post(`/channels/${channelId}/messages`, { content: "Hi" });

const gateway = new Gateway({ intents: Intents.Default, resume: true });
gateway.on("event", (packet) => console.log(packet.type));
gateway.connect("wss://events.zrzur.com", process.env.ZRZUR_BOT_TOKEN);
```

Im Repository des SDK gibt es außerdem ein kleines Beispiel ganz ohne Bibliothek, in JavaScript und in Python.

## Echtzeit-Ereignisse über WebSocket

Ohne SDK öffnest du den WebSocket und schickst innerhalb von 15 Sekunden eine Nachricht `Authenticate` mit deinem Token. Der Server antwortet mit `Authenticated`, dann mit `Ready` und deinen Startdaten, und erst danach kommen Ereignisse an. Schick alle 20 Sekunden ein `Ping`, um verbunden zu bleiben.

**Intents** legen fest, welche Ereignisse du bekommst, sodass ein Bot nur erhält, was er braucht. Drei davon sind privilegiert: Nachrichteninhalt, die Mitgliederliste und Präsenz. Du schaltest sie im Entwicklerportal ein, und ein Bot in mehr als 100 Servern behält sie nur, wenn Zrzur ihn freigibt.

## Webhooks: mit einer Anfrage in einen Kanal posten

Ein Webhook passt zu einem CI-Job, einem Monitoring-Skript, einem Formular oder einem Newsfeed. Leg einen unter **Servereinstellungen → Webhooks** an oder in den Einstellungen eines Kanals unter **Webhooks**; du brauchst dafür die Berechtigung **Webhooks verwalten**. Auch ein Bot kann Webhooks anlegen.

Die Adresse wird **nur einmal** angezeigt, also speichere sie. Wer sie hat, kann posten, also behandle sie wie ein Passwort. Wenn sie bekannt wird, erzeuge ein neues Token; das alte hört sofort auf zu funktionieren.

```
curl -X POST "https://api.zrzur.com/webhooks/$WEBHOOK_ID/$WEBHOOK_TOKEN?wait=true" \
  -H "content-type: application/json" \
  -d '{"content": "Build finished", "username": "CI"}'
```

Mit dem SDK braucht `WebhookClient` nur die Adresse, kein Bot-Token:

```
import { EmbedBuilder, WebhookClient } from "@zrzur/sdk/bot";

const hook = new WebhookClient({ url: process.env.ZRZUR_WEBHOOK_URL });

await hook.send({
  content: "Build passed",
  username: "CI",
  embeds: [new EmbedBuilder().setTitle("main").setColor(0x57f287)],
});
```

Gut zu wissen:

- Eine Nachricht fasst bis zu 2000 Zeichen, 10 Embeds und 5 Dateien.
- Ein neuer Webhook kann `@everyone` oder Rollen erst erwähnen, wenn jemand mit Verwaltungsrechten es erlaubt.
- Nur Webhooks, die ein Bot angelegt hat, können Buttons und Menüs tragen, und die Klicks gehen an diesen Bot.
- Es gibt fertige Formate für GitHub-Zustellungen und Nachrichten im Slack-Stil, sodass viele bestehende Tools direkt in Zrzur posten können.

## Mit Zrzur anmelden (OAuth2)

Mit OAuth2 melden sich Menschen mit ihrem Zrzur-Konto auf deiner Website an. Öffne im Entwicklerportal den Tab **OAuth2** deiner Anwendung und trag deine **Weiterleitungs-URIs** ein. Dann wähl die **Bereiche** (Scopes), die du brauchst:

- `identify`: wer die Person ist.
- `servers.read`: in welchen Servern sie ist und was sie dort darf.
- `applications.commands`: deine Befehle dürfen hinzugefügt werden.
- `bot.install`: deinen Bot in einem Server installieren, den die Person auswählt.

Der Ablauf ist der übliche Authorization-Code-Flow, und PKCE ist immer Pflicht, auch mit einem Client-Secret. Ein Code funktioniert einmal und muss innerhalb von 10 Minuten eingelöst werden. Zugriffstokens gelten 1 Stunde, Refresh-Tokens 30 Tage, und jedes Refresh-Token funktioniert nur einmal. Ein Zugriffstoken liest nur, wer jemand ist und in welchen Servern: Es handelt nie im Namen dieser Person auf dem Rest der API. Menschen können deiner App jederzeit in ihren Einstellungen den Zugriff entziehen.

Du baust ein Dashboard für deinen Bot? Frag nur die Server ab, die die Person verwalten kann, und prüf ihre Rechte vor jeder Änderung noch einmal auf deiner Seite.

## Ratenbegrenzungen

Jede Route zählt gegen einen Bucket in einem Fenster von 10 Sekunden, und ein Bot stellt insgesamt höchstens 50 Anfragen pro Sekunde. Jede Antwort trägt `X-RateLimit-*`-Header, die zeigen, wo du stehst. Über dem Limit antwortet die API mit `429` und `retry_after` in Millisekunden: Warte so lange und versuch es dann noch einmal. Das SDK wartet kurze Limits für dich ab.

Webhooks haben eigene Grenzen: 5 Nachrichten in 2 Sekunden pro Webhook und 30 pro Minute für alle Webhooks eines Kanals zusammen.

## Die Entwicklerbedingungen in einfachen Worten

Bevor du etwas veröffentlichst, lies die [Entwicklerbedingungen](/de/legal/developer-terms). Kurz gesagt:

- **Halte Tokens geheim.** Bot-Tokens, Client-Secrets und Webhook-Adressen sind Passwörter. Betreib nie einen Bot über ein normales Nutzerkonto.
- **Halte die Grenzen ein** und umgeh sie nicht mit mehr Tokens, Konten oder Adressen.
- **Nutze so wenig Daten wie möglich.** Fordere nur die Scopes an, die du brauchst, veröffentliche eine Datenschutzerklärung und lösche Daten, wenn Menschen darum bitten.
- **Kein Scraping und kein Verkauf von Daten**, und kein KI-Training mit Nachrichten ohne klare Zustimmung aller.
- **Sei ehrlich:** Kennzeichne Bots als Bots, und lass deine App nicht offiziell oder wie von Zrzur gemacht aussehen.
- Bots in mehr als 100 Servern müssen verifiziert sein.

## Wie geht es weiter?

Du betreibst deinen eigenen Server? Das SDK nimmt die Adressen deines Servers als Optionen; der [Leitfaden zum Selbsthosten](/de/blog/self-host-zrzur) zeigt, wie du einen einrichtest. Starte einen Testbot mit [deinem ersten Zrzur-Bot](/de/blog/build-a-zrzur-bot), sieh dir in [alles in Zrzur](/de/blog/everything-in-zrzur) an, was Zrzur kann, und lies den Quellcode von `@zrzur/sdk` auf [GitHub](https://github.com/zrzur/sdk-js). Du willst Zrzur selbst mitbauen? Lies, [wie du bei Zrzur mitmachst](/de/blog/contribute-to-zrzur).
