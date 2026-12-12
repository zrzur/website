---
title: Protège ton serveur : AutoMod, mode lent et pauses
summary: Rôles, filtres AutoMod, mode lent, exclusions temporaires, bannissements, journal d'audit et pauses en cas de raid. Un guide pratique pour modérer une communauté sur Zrzur.
date: 2026-11-13
cover: /blog/moderate-your-server/cover-fr.jpg
tags: modération, AutoMod, sécurité de la communauté, modération de serveur, anti-spam
---
Une communauté grandit mieux quand les gens s'y sentent en sécurité. Pour cela, pas besoin d'une grande équipe de modération : il faut de bons outils, réglés une fois, qui font la partie ennuyeuse à ta place. Ce guide présente les outils de modération de Zrzur, des rôles aux pauses d'urgence, et explique comment régler chacun d'eux.

## Commence par les rôles et les permissions

Tout serveur sûr commence par des **rôles**. Un rôle est un ensemble de permissions : qui peut lire un salon, qui peut écrire, qui peut supprimer des messages, qui peut exclure temporairement ou bannir. Un serveur peut avoir jusqu'à **250 rôles**, et les permissions peuvent être réglées pour tout le serveur ou modifiées pour **chaque salon** séparément.

Une configuration simple qui convient à la plupart des communautés :

- **Tout le monde** : lire et écrire dans les salons publics, rien de plus.
- **Modérateurs** : supprimer des messages, exclure temporairement et expulser des membres, voir le journal d'audit.
- **Admins** : tout, y compris les paramètres du serveur.

Réserve l'écriture dans les salons d'annonces à ton équipe, et donne aux nouveaux membres leur propre salon où dire bonjour.

## AutoMod : des filtres qui travaillent pendant que tu dors

**AutoMod** vérifie les messages avant qu'ils n'apparaissent. Tu le trouves dans **Paramètres du serveur › Protection**, sous Filtres. Chaque règle cherche une seule chose :

- **Mots bloqués** : des mots et des expressions, un par ligne. Mets `*` au début ou à la fin pour correspondre à une partie d'un mot, et garde une liste de mots **toujours autorisés**. Une liste facultative d'**insultes arabes** courantes est là pour commencer : active-la et elle devient une règle que tu peux modifier.
- **Spam de mentions** : le nombre maximal de mentions autorisées dans un message.
- **Spam de liens** : les liens de membres arrivés il y a moins de 10 minutes, 1 heure, 1 jour ou 7 jours. Tu peux lister des **domaines autorisés** qui passent toujours.
- **Messages répétés** : le même texte dans plusieurs salons en peu de temps, selon une durée que tu choisis, le schéma classique du spam.

Quand une règle correspond, AutoMod peut faire une ou plusieurs choses : **bloquer** le message, **envoyer une alerte** dans un salon que ton équipe lit, et **exclure temporairement** l'auteur pour 1 minute, 10 minutes, 1 heure, 1 jour ou 7 jours. L'auteur voit une courte note indiquant que l'AutoMod du serveur a bloqué le message.

## Le mode lent pour les salons animés

Quand un salon va trop vite pour être lu, active le **mode lent** dans les paramètres du salon. Chaque membre doit alors attendre un peu entre deux messages. Les rôles qui doivent pouvoir parler librement, comme ton équipe, peuvent être **exemptés du mode lent**.

## Exclusions temporaires, expulsions et bannissements

Tous les problèmes ne demandent pas un bannissement.

- Une **exclusion temporaire** empêche quelqu'un de participer pendant un moment : la personne peut lire, mais ni écrire ni parler.
- Une **expulsion** retire quelqu'un du serveur ; la personne peut revenir avec une nouvelle invitation.
- Un **bannissement** la retire pour de bon : les personnes bannies ne peuvent pas revenir, même avec une invitation, tant que tu ne lèves pas le bannissement.

Quand tu agis sur un membre, tu peux écrire une **raison**. Elle est enregistrée dans le journal d'audit, pour que le reste de ton équipe sache pourquoi.

## Qui peut rejoindre

Dans **Paramètres du serveur › Accès**, tu décides comment les gens entrent :

- **Vérification** : avant que quelqu'un puisse écrire, exige un e-mail vérifié ; ou un e-mail vérifié et un compte de plus de 5 minutes ; ou tout cela et 10 minutes passées dans ton serveur.
- **Règles à accepter** : les nouveaux membres lisent et acceptent tes règles avant d'écrire.
- **Demandes d'adhésion** : au lieu de rejoindre tout de suite, les gens envoient une demande et ton équipe l'approuve à la main.

## Urgence : la pause en un clic

Il arrive qu'un serveur soit attaqué : beaucoup de nouveaux comptes arrivent en même temps et se mettent à publier. Pour cela, il y a **Paramètres du serveur › Protection**, sous Urgence. En un clic, tu peux :

- **Suspendre les invitations** : personne de nouveau ne peut rejoindre, même avec un lien.
- **Suspendre les messages privés** entre les membres de ton serveur.

Chaque pause dure **1 heure, 6 heures, 12 heures ou 1 jour**, et tu peux y mettre fin plus tôt avec **Terminer maintenant**. Toute personne qui essaie de rejoindre entre-temps voit une courte note indiquant que le serveur a suspendu les nouvelles arrivées pour le moment.

## Le journal d'audit : qui a changé quoi

Le **journal d'audit** liste les changements dans ton serveur : rôles, salons, bannissements et paramètres, qui les a faits et pour quelle raison. Quand quelque chose semble anormal, c'est le premier endroit à regarder.

## Statistiques : vois comment va ta communauté

Les **Statistiques** montrent comment ton serveur grandit : les messages par salon, qui est arrivé et qui est parti, et combien de personnes écrivent chaque jour. Un pic soudain d'arrivées est souvent le premier signe que quelque chose ne va pas.

## Quand nous signaler un problème

Tes outils s'occupent de ton serveur. Pour tout ce qui est illégal, ou pour une personne qui nuit à d'autres sur plusieurs serveurs, **signale** le message, le profil ou le serveur, et notre équipe l'examine. Et seuls des amis peuvent ouvrir une conversation privée avec les personnes de 16 et 17 ans.

## Essaie

Tous ces outils sont inclus dans chaque serveur. [Ouvre Zrzur](https://app.zrzur.com), crée un serveur et passe cinq minutes dans les **Paramètres du serveur** : règle tes rôles, une règle AutoMod contre le spam et tes règles à accepter. Si tu lances une nouvelle communauté, lis ensuite notre guide pour [créer un serveur communautaire](/fr/blog/set-up-community-server).
