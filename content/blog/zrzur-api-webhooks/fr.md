---
title: "API et webhooks de Zrzur : le guide du développeur après ton premier bot"
summary: L'API de Zrzur pour les développeurs : API HTTP et événements en temps réel, webhooks avec embeds, connexion avec Zrzur via OAuth2, limites de débit et conditions.
date: 2026-12-12
tags: API Zrzur, webhooks, connexion OAuth2, API de chat, développeurs
cover: /blog/zrzur-api-webhooks/cover-fr.jpg
---
Ton premier bot tourne ; et maintenant ? Ce guide parcourt le reste de l'API de Zrzur : l'API HTTP et les événements en temps réel, les webhooks qui publient dans un salon en une seule requête, « Se connecter avec Zrzur » pour ton site, les limites de débit et les conditions pour les développeurs. Si tu n'as pas encore créé de bot, commence par [ton premier bot Zrzur](/fr/blog/build-a-zrzur-bot) : cet article ne le répète pas.

## Les briques de l'API de Zrzur

- **L'API REST** sur `https://api.zrzur.com`. Un bot envoie son token dans l'en-tête `x-bot-token`. C'est ainsi qu'un programme agit.
- **La passerelle** (gateway), un WebSocket sur `wss://events.zrzur.com`. C'est ainsi qu'un programme écoute : messages, commandes, clics et changements de membres y arrivent sous forme d'événements.
- **Les webhooks**, qui publient dans un salon sans bot ni connexion ouverte.
- **OAuth2**, qui permet aux gens de se connecter à ton site avec leur compte Zrzur.

C'est du HTTP et du WebSocket tout simples, donc n'importe quel langage fait l'affaire. Chaque route qu'un bot peut utiliser est publiée dans un document OpenAPI, et la référence complète se trouve dans le portail développeur sur developers.zrzur.com, accessible depuis la [page Développeurs](/fr/developers).

## Appeler l'API depuis ton code

En JavaScript ou en TypeScript, le cœur de [@zrzur/sdk](https://www.npmjs.com/package/@zrzur/sdk) te donne un client HTTP typé et un client pour la passerelle :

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

Le dépôt du SDK contient aussi un petit exemple sans aucune bibliothèque, en JavaScript et en Python.

## Les événements en temps réel via WebSocket

Sans le SDK, tu ouvres le WebSocket et tu envoies un message `Authenticate` avec ton token dans les 15 secondes. Le serveur répond `Authenticated`, puis `Ready` avec tes données de départ, et c'est seulement après que les événements arrivent. Envoie un `Ping` toutes les 20 secondes pour rester connecté.

**Les intents** décident des événements que tu reçois, pour qu'un bot n'obtienne que ce dont il a besoin. Trois sont privilégiés : le contenu des messages, la liste des membres et la présence. Tu les actives dans le portail développeur, et un bot présent dans plus de 100 serveurs ne les garde qu'après l'accord de Zrzur.

## Les webhooks : publier dans un salon en une requête

Un webhook convient à une tâche de CI, un script de surveillance, un formulaire ou un fil d'actualités. Crée-le dans **Paramètres du serveur → Webhooks**, ou dans les paramètres d'un salon sous **Webhooks** ; il te faut la permission **Gérer les webhooks**. Un bot peut aussi en créer.

L'adresse ne s'affiche **qu'une seule fois**, alors garde-la. Toute personne qui la possède peut publier : traite-la comme un mot de passe. Si elle fuite, crée un nouveau token et l'ancien cesse aussitôt de fonctionner.

```
curl -X POST "https://api.zrzur.com/webhooks/$WEBHOOK_ID/$WEBHOOK_TOKEN?wait=true" \
  -H "content-type: application/json" \
  -d '{"content": "Build finished", "username": "CI"}'
```

Avec le SDK, `WebhookClient` n'a besoin que de l'adresse, sans token de bot :

```
import { EmbedBuilder, WebhookClient } from "@zrzur/sdk/bot";

const hook = new WebhookClient({ url: process.env.ZRZUR_WEBHOOK_URL });

await hook.send({
  content: "Build passed",
  username: "CI",
  embeds: [new EmbedBuilder().setTitle("main").setColor(0x57f287)],
});
```

Bon à savoir :

- Un message contient jusqu'à 2000 caractères, 10 embeds et 5 fichiers.
- Un nouveau webhook ne peut pas mentionner `@everyone` ni des rôles tant qu'un gestionnaire ne l'a pas autorisé.
- Seuls les webhooks créés par un bot peuvent porter des boutons et des menus, et les clics vont à ce bot.
- Des formats prêts à l'emploi existent pour les envois de GitHub et les messages à la manière de Slack : beaucoup d'outils existants peuvent donc publier directement dans Zrzur.

## Se connecter avec Zrzur (OAuth2)

OAuth2 permet aux gens de se connecter à ton site avec leur compte Zrzur. Dans le portail développeur, ouvre l'onglet **OAuth2** de ton application et ajoute tes **URI de redirection**. Choisis ensuite les **Portées** (scopes) dont tu as besoin :

- `identify` : qui est la personne.
- `servers.read` : dans quels serveurs elle se trouve, et ce qu'elle a le droit d'y faire.
- `applications.commands` : tes commandes peuvent être ajoutées.
- `bot.install` : installer ton bot dans un serveur choisi par la personne.

Le parcours est le flux classique avec code d'autorisation, et PKCE est toujours obligatoire, même avec un secret client. Un code ne sert qu'une fois et doit être échangé dans les 10 minutes. Les tokens d'accès durent 1 heure et les tokens de rafraîchissement 30 jours, et chaque token de rafraîchissement ne sert qu'une fois. Un token d'accès lit seulement qui est la personne et ses serveurs : il n'agit jamais en son nom sur le reste de l'API. Les gens peuvent retirer l'accès à ton application dans leurs paramètres à tout moment.

Tu crées un tableau de bord pour ton bot ? Ne demande que les serveurs que la personne peut gérer, et vérifie de nouveau ses droits de ton côté avant chaque modification.

## Les limites de débit

Chaque route compte dans un compartiment (bucket) sur une fenêtre de 10 secondes, et un bot fait au plus 50 requêtes par seconde au total. Chaque réponse porte des en-têtes `X-RateLimit-*` qui indiquent où tu en es. Au-delà de la limite, l'API répond `429` avec `retry_after` en millisecondes : attends ce temps, puis réessaie. Le SDK attend les limites courtes à ta place.

Les webhooks ont leurs propres limites : 5 messages en 2 secondes par webhook, et 30 par minute pour tous les webhooks d'un même salon réunis.

## Les conditions pour les développeurs en mots simples

Avant de publier quoi que ce soit, lis les [conditions pour les développeurs](/fr/legal/developer-terms). En bref :

- **Garde les tokens secrets.** Tokens de bot, secrets client et adresses de webhook sont des mots de passe. Ne fais jamais tourner un bot sur un compte utilisateur normal.
- **Respecte les limites**, et ne les contourne pas avec plus de tokens, de comptes ou d'adresses.
- **Utilise le moins de données possible.** Ne demande que les portées nécessaires, publie une politique de confidentialité et supprime les données quand on te le demande.
- **Pas de scraping ni de vente de données**, et pas d'entraînement d'IA sur les messages sans l'accord clair de chacun.
- **Sois honnête :** signale les bots comme des bots, et ne donne pas à ton application l'air d'être officielle ou faite par Zrzur.
- Les bots présents dans plus de 100 serveurs doivent être vérifiés.

## Et maintenant ?

Tu fais tourner ton propre serveur ? Le SDK accepte les adresses de ton serveur en options ; le [guide d'auto-hébergement](/fr/blog/self-host-zrzur) explique comment en installer un. Lance un bot de test avec [ton premier bot Zrzur](/fr/blog/build-a-zrzur-bot), découvre tout ce que fait Zrzur dans [tout Zrzur en un article](/fr/blog/everything-in-zrzur), et lis le code de `@zrzur/sdk` sur [GitHub](https://github.com/zrzur/sdk-js). Envie d'aider à construire Zrzur lui-même ? Vois [comment contribuer](/fr/blog/contribute-to-zrzur).
