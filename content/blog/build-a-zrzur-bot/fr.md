---
title: "Crée ton premier bot Zrzur avec @zrzur/sdk"
summary: Commandes slash, boutons, menus et formulaires pour ton serveur. Crée un bot dans le portail développeurs, installe @zrzur/sdk et réponds à ton premier /ping, étape par étape.
date: 2026-12-12
tags: bot Zrzur, bot de chat, commandes slash, alternative à discord.js, développeurs
cover: /blog/build-a-zrzur-bot/cover-fr.jpg
---
Les bots donnent vie à un serveur : ils accueillent les nouveaux membres, lancent des sondages, distribuent des rôles, ouvrent des tickets et maintiennent l'ordre. Sur Zrzur, tu les crées avec **@zrzur/sdk**, et son API de bots suit discord.js : si tu as déjà écrit un bot Discord, l'essentiel de ce que tu sais reste valable.

## Ce qu'il te faut

- **Node.js 22.3 ou plus récent** (Deno 2.2 fonctionne aussi). Le SDK fournit ses propres types TypeScript et n'a aucune dépendance native.
- Un compte Zrzur et un serveur à toi pour tester. Créer un serveur prend quelques secondes, et c'est l'endroit sûr pour faire des essais.

## 1. Crée le bot

Ouvre le [portail développeurs](https://developers.zrzur.com), crée une application et copie son **token**. Le token est le mot de passe du bot : garde-le dans une variable d'environnement, jamais dans ton code, et ne le colle jamais dans un chat.

## 2. Installe le SDK

```
npm install @zrzur/sdk
```

## 3. Un bot qui répond à /ping

Voici le bot en entier. Il attend la commande `/ping` et répond « Pong! » :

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

Enregistre la commande une fois avec le client REST (le README du SDK montre comment), puis lance le bot avec `ZRZUR_BOT_TOKEN` et `ZRZUR_BOT_ID` définis. Un bot répond à une interaction en moins de 3 secondes, ou diffère sa réponse.

## 4. Ajoute-le à ton serveur

Invite le bot avec le lien qui se trouve dans ses paramètres sur le portail. Essaie-le d'abord dans ton propre serveur, puis partage-le avec d'autres.

## Ce que ton bot peut faire

- **Commandes slash** avec options, sous-commandes et autocomplétion, et commandes par clic droit sur les membres et les messages.
- **Boutons et menus** pour choisir des options, des membres, des rôles ou des salons.
- **Formulaires :** des formulaires pop-up avec champs de texte, cases à cocher, choix et envoi de fichiers.
- **Messages enrichis :** embeds, pièces jointes et blocs de mise en page comme des sections, des galeries et des séparateurs.
- **Événements :** nouveaux messages, membres et plus encore via la gateway, avec des intents pour que le bot ne reçoive que ce dont il a besoin.
- **Interactions par HTTP :** aucune connexion ouverte nécessaire. Reçois les commandes à ta propre adresse HTTPS, signées avec HMAC-SHA256.

## Pars d'un exemple

Le dépôt du SDK contient des bots complets à copier : messages de bienvenue, sondages avec boutons, rôles en libre-service, tickets avec formulaire et salon privé, commandes de modération, et un bot de soirée jeux qui utilise tout à la fois.

Tu fais tourner ton propre serveur Zrzur ? Fais pointer le bot vers lui avec les options `apiUrl`, `wsUrl` et `cdnUrl` de `new Client()`. Plus d'infos sur la [page développeurs](/fr/developers), et lis s'il te plaît les [conditions pour les développeurs](/fr/legal/developer-terms) avant de publier un bot.
