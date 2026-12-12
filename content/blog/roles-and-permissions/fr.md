---
title: "Rôles et permissions sur Zrzur, expliqués simplement"
summary: Comment fonctionnent les rôles et permissions sur Zrzur : couleurs, ordre des rôles, exceptions de salons et de catégories, rôles liés et réglages prêts pour ton équipe.
date: 2026-12-12
tags: rôles Zrzur, permissions serveur, alternative aux rôles Discord, permissions des salons, rôle modérateur
cover: /blog/roles-and-permissions/cover-fr.jpg
---
Les rôles décident qui peut faire quoi sur ton serveur : qui lit un salon, qui y écrit, qui modère. Ce guide explique simplement les rôles et permissions sur Zrzur, du premier rôle aux catégories privées, à l'ordre des rôles et aux rôles liés, avec des réglages prêts à copier.

## Qu'est-ce qu'un rôle ?

Un rôle est un nom pour un groupe de membres, avec des permissions et une couleur. Tu les trouves dans **Paramètres du serveur → Rôles**. Appuie sur **Créer un rôle**, donne-lui un **Nom du rôle**, puis choisis ce qu'il peut faire. Un serveur peut avoir jusqu'à 250 rôles.

Avant tout rôle, il y a **Tout le monde** : les **Permissions par défaut** que chaque membre possède, avec ou sans rôle. Garde-les modestes. Chaque rôle que tu donnes ajoute ensuite des droits par-dessus.

Tu donnes et retires les rôles depuis la liste des membres, ou tu laisses les gens choisir les leurs avec les questions de bienvenue, comme le montre notre guide pour [créer un serveur communautaire](/fr/blog/set-up-community-server).

## Couleurs, icônes et affichage séparé

Dans les réglages du rôle, tu peux choisir :

- **Couleur du rôle** : les noms des membres la prennent sur le serveur. La couleur du rôle passe avant la couleur de nom choisie par la personne, mais sa police et son effet restent.
- **Icône du rôle** : une petite image à côté du nom des membres.
- **Afficher les membres séparément** : les membres du rôle forment leur propre groupe dans la liste des membres, par exemple ton équipe en haut.

## Les permissions qui comptent le plus

Il existe beaucoup de permissions, rangées par domaine. Voici celles à regarder en premier :

- **Voir le salon**, **Envoyer des messages** et **Lire l'historique des messages** : la base pour lire et écrire.
- **Se connecter** et **Parler** : rejoindre les salons vocaux et y parler.
- **Gérer les messages** : supprimer et épingler les messages des autres.
- **Exclure temporairement des membres**, **Expulser des membres** et **Bannir des membres** : la modération, et seulement sur les membres de rang inférieur.
- **Voir le journal d'audit** : savoir qui a changé quoi sur le serveur.
- **Attribuer des rôles** : donner des rôles inférieurs à des membres de rang inférieur.
- **Gérer les rôles**, **Gérer les permissions**, **Gérer les salons** et **Gérer le serveur** : modifier le serveur lui-même. Ensemble, elles sont proches du contrôle total.
- **Administrateur** : tous les droits dans tous les salons, privés compris. Seul un administrateur ou le propriétaire peut la donner. Ne la donne qu'à des gens de confiance.
- **Mentionner tout le monde** et **Inviter d'autres personnes** : à garder pour les rôles de confiance sur les grands serveurs.

## Exceptions de salons et de catégories

Les permissions du serveur entier sont le point de départ. Un salon ou une catégorie peut les changer avec des **exceptions**. Pour chaque permission, un rôle reçoit l'un de trois choix :

- **Autoriser** : ce rôle peut, ici.
- **Refuser** : ce rôle ne peut pas, ici.
- **Par défaut (hérité)** : rien ne change, le rôle garde ce qu'il a.

Rends un salon privé et seuls les rôles que tu laisses entrer le voient. Le propriétaire du serveur et les administrateurs voient toujours tous les salons. Tu peux aussi ajouter des exceptions pour une personne précise.

Si tu règles des exceptions sur une **catégorie**, chaque salon à l'intérieur **suit la catégorie**, jusqu'à ce que tu changes les permissions du salon lui-même. Tu en as modifié un par erreur ? Appuie sur **Suivre la catégorie** : les permissions de rôles propres au salon sont retirées et il reprend celles de la catégorie.

## Comment fonctionne l'ordre des rôles

Dans **Paramètres du serveur → Rôles**, les rôles sont listés du plus haut au plus bas. Fais-les glisser pour changer l'ordre : un rôle plus haut dans la liste est au-dessus de ceux d'en dessous.

L'ordre compte de deux façons :

- **Quand des rôles se contredisent, le plus haut gagne.** Si l'un de tes rôles autorise quelque chose dans un salon et qu'un rôle plus haut le refuse, c'est le refus qui compte.
- **Tu n'agis que sous toi.** Personne ne peut modifier un rôle au niveau de son propre rôle le plus haut ou au-dessus, ni expulser, bannir ou exclure temporairement quelqu'un qui a un rôle plus haut.

Garde donc le rôle admin en haut, les modérateurs en dessous et les rôles ordinaires plus bas.
La personne qui a créé le serveur en est le **propriétaire**. Il a tous les droits, voit tous les salons et personne ne peut l'expulser, le bannir ou l'exclure temporairement. La propriété peut passer à quelqu'un d'autre avec **Transférer la propriété** ; le nouveau propriétaire pourra alors te retirer, alors sois sûr de toi.

## Les rôles liés

Nouveau dans Zrzur 26.5 : un rôle peut être un **rôle lié**. Dans les réglages du rôle, choisis un service sous **Rôle lié**. Les membres qui ont lié un compte sur ce service, dans **Paramètres → Connexions**, prennent eux-mêmes le rôle depuis **Modifier votre profil sur le serveur** dans le menu du serveur, et le perdent s'ils retirent le lien. Cela ne marche que pour les rôles sans permissions de modération.

## Des réglages courants

- **Modérateur** : Gérer les messages, Exclure temporairement des membres, Expulser des membres, Voir le journal d'audit, peut-être Bannir des membres et Ignorer le mode lent. Pas Administrateur.
- **Membre** : un rôle que chaque nouveau reçoit en arrivant, ou après les règles et les questions de bienvenue. Donne-lui Voir le salon et Envoyer des messages dans les salons de la communauté, et garde « Tout le monde » limité.
- **Muet** : un rôle avec **Refuser** sur Envoyer des messages et Parler, réglé sur tes catégories pour que chaque salon suive. Place-le au-dessus du rôle membre pour que son refus gagne. Pour une courte pause, une **exclusion temporaire** est souvent plus simple.
- **Vérifié** : un rôle que tu donnes à ceux qui ont montré qui ils sont, par exemple après une candidature. Ouvre-lui un salon que les autres ne voient pas.

Avant d'enregistrer, utilise **Voir en tant que rôle** : il montre les salons et les actions d'un rôle. Seule ta vue change, donc rien ne casse pendant que tu vérifies.

## Les erreurs à éviter

- Donner **Administrateur** à un assistant. Choisis plutôt les permissions exactes.
- Placer un nouveau rôle **au-dessus** du tien : tu ne pourras plus le modifier.
- Trop de droits dans **Tout le monde**. Chaque membre les reçoit, même un inconnu avec un lien d'invitation.
- Changer beaucoup de salons un par un. Règle la catégorie et laisse les salons la suivre.
- Laisser **Tout le monde peut publier sous un autre nom** activé. N'importe qui pourrait écrire en tant qu'« Admin ». Si ton serveur n'en a pas besoin, donne-le à un seul rôle.

## Et ensuite ?

Lis comment [protéger ton serveur](/fr/blog/moderate-your-server) avec AutoMod, le mode lent et les exclusions temporaires, et comment faire entrer les gens avec les [candidatures au serveur](/fr/blog/server-applications). Des mots nouveaux ? Regarde [les mots de Zrzur expliqués](/fr/blog/zrzur-words-explained), et tout le reste dans [tout ce qu'il y a dans Zrzur](/fr/blog/everything-in-zrzur). Prêt ? [Ouvre Zrzur](https://app.zrzur.com) et crée ton premier rôle.
