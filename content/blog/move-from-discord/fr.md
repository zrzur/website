---
title: "Quitter Discord pour Zrzur : déménage le serveur de ta communauté"
summary: Comment passer de Discord à Zrzur : copie salons, catégories et rôles depuis un modèle de serveur Discord, invite tes membres, installe des bots et suis une checklist simple.
date: 2026-12-12
tags: quitter Discord, alternative à Discord, modèle de serveur Discord, migrer un serveur Discord, Discord vers Zrzur
cover: /blog/move-from-discord/cover-fr.jpg
---
Déménager une communauté de Discord vers une autre app, ça ressemble à des semaines de travail. Avec Zrzur, c'est surtout un après-midi : tu copies la structure de ton serveur depuis un modèle de serveur Discord, tu invites tes membres avec un seul lien et tu règles le reste pas à pas. Ce guide explique comment passer de Discord à Zrzur, ce qui est repris, ce qui reste là-bas et ce qu'il faut vérifier avant d'ouvrir les portes.

Zrzur est un projet indépendant, sans lien avec Discord.

## Ce qui reste familier

Tes membres n'auront pas à apprendre une nouvelle app. Zrzur fonctionne comme ils en ont l'habitude :

- Des **serveurs** avec des **catégories** et des **salons** : texte, vocal, forums et fils.
- Des **rôles et permissions** pour tout le serveur ou pour un seul salon.
- Des **salons vocaux** où l'on passe quand on veut, le **partage d'écran** et les **salons scène**.
- La mise en forme des messages que l'on connaît de Discord, en plus de Markdown, avec emojis, réactions et réponses.

Nous expliquons pourquoi nous avons gardé cette disposition dans [pourquoi Zrzur ressemble à Discord](/fr/blog/why-it-looks-familiar).

## Copier les salons et rôles de ton serveur depuis Discord

Pas besoin de tout reconstruire à la main. Discord peut transformer la structure d'un serveur en **modèle de serveur**, et Zrzur sait le lire.

**Dans Discord :**

1. Ouvre **Server Settings**, puis **Server Templates**.
2. Donne un nom au modèle et appuie sur **Generate Template**.
3. Copie le lien du modèle.

**Dans Zrzur :**

1. [Ouvre Zrzur](https://app.zrzur.com) et appuie sur le bouton plus de la liste des serveurs pour créer un serveur.
2. Sous **Ou commence avec un modèle prêt à l'emploi**, choisis **Copier la configuration d'un serveur**.
3. Colle le lien du modèle et appuie sur **Lire le modèle**. Si le lien ne peut pas être lu, choisis **Pas de lien ? Collez plutôt le texte du modèle** et suis les courtes instructions.
4. Zrzur te montre ce qui sera construit : le nombre de catégories, de salons et de rôles, chaque salon sous sa catégorie et les rôles, du plus haut au plus bas. À ce stade, rien n'existe encore.
5. Ajoute une icône et un nom, accepte les règles pour les propriétaires de serveur et appuie sur **Construire le serveur**.

**Zrzur ne te demande jamais ton mot de passe Discord**, et rien ne change sur ton serveur Discord. Ne copie qu'un serveur que tu gères ou que tu as le droit de copier.

## Ce qui est repris, et ce qui reste là-bas

**Repris :** les catégories, les salons, les rôles, leurs couleurs et les permissions pour lesquelles Zrzur a un équivalent.

**Reste là-bas :** les messages, les membres, les bots, les fichiers et les messages épinglés. Les réglages de qualité vocale, le salon AFK et l'image du serveur ne sont pas repris non plus. Un modèle ne contient pas d'emojis : tu ajoutes les tiens une fois le serveur construit.

Avant la construction, la liste **Ne sera pas repris** te dit exactement ce qui a été laissé de côté, par exemple des salons d'un type que Zrzur ne sait pas construire, des permissions réglées pour un seul membre ou des noms trop longs. Les salons soumis à une limite d'âge le restent et suivent les règles d'âge de Zrzur.

Après la construction, la section **Apportez vos emojis** te permet de les ajouter depuis ton ordinateur. Enregistre les images des emojis de ton serveur depuis Discord, puis choisis les fichiers dans Zrzur. Le nom de chaque fichier devient le nom de l'emoji. Un serveur peut avoir jusqu'à 250 emojis.

## Vérifier les rôles et les permissions

Zrzur fait correspondre les permissions du mieux qu'il peut. Vérifie-les avant d'inviter du monde. Deux points méritent ton attention :

- **Le contrôle est mis de côté.** Gérer le serveur, ses rôles et ses permissions n'est pas copié. Les rôles qui avaient ce pouvoir portent la mention **Contrôle mis de côté**, et c'est toi qui l'actives dans **Paramètres du serveur → Rôles**.
- **Les rôles commencent vides.** Personne n'a de rôle tant que les gens n'ont pas rejoint : attribue-les dans les **Paramètres du serveur** quand tes membres arrivent. Un rôle qui appartenait à un bot Discord peut y être supprimé.

Un serveur Zrzur peut contenir jusqu'à 500 salons et 250 rôles. Si ton modèle en a plus, l'aperçu te dit ce qui a été laissé de côté.

## Invite tes membres

Quand le serveur est prêt, Zrzur te donne un **lien d'invitation** et **un message pour ton ancienne communauté**, que tu peux modifier. Zrzur ne publie rien nulle part : tu copies le message et tu le publies toi-même, là où ta communauté lit aujourd'hui.

Les liens d'invitation fonctionnent dans n'importe quel navigateur, personne n'a besoin d'installer quoi que ce soit. On ouvre le lien, on choisit un nom et on est dans le serveur ; on confirme son e-mail ensuite. Ceux qui veulent l'app la trouvent sur la [page de téléchargement](/fr/download).

Pas besoin de faire venir tout le monde d'un coup. Beaucoup de communautés commencent par un salon ou un appel vocal hebdomadaire, puis grandissent.

## Les bots : ce qui existe et que faire

Tes bots Discord restent là-bas, parce qu'ils sont faits pour Discord. Dans Zrzur, tu as trois options :

- **Trouver un bot** dans **Découvrir**, qui liste les serveurs et bots publics. Un bot vérifié porte une étiquette claire.
- **Utiliser des webhooks** pour qu'un autre service publie dans un salon.
- **Créer le tien** avec **@zrzur/sdk**. Son API de bots suit discord.js : si tu as déjà écrit un bot Discord, l'essentiel de ce que tu sais reste valable, des commandes slash aux boutons, menus et formulaires. Commence par [crée ton premier bot Zrzur](/fr/blog/build-a-zrzur-bot) ou la [page développeurs](/fr/developers).

## Ce qui change dans Zrzur

- **Open source** sous licence AGPL : [le code est sur GitHub](https://github.com/zrzur).
- **Hébergé dans l'UE**, sans publicité fondée sur le profilage.
- **Sept langues**, avec l'arabe dès le départ et un vrai affichage de droite à gauche.
- **Des outils intégrés pour les communautés :** une salle d'attente, des questions d'accueil qui donnent des rôles, des événements, AutoMod, des tournois et des équipes.
- **Messages privés et discussions de groupe chiffrés de bout en bout** pour qui l'active. Les salons de serveur ne sont pas chiffrés de bout en bout, pour que tes modérateurs puissent toujours les lire. Plus de détails dans [vie privée et sécurité dans Zrzur](/fr/blog/zrzur-privacy-security).

## Checklist pour quitter Discord

1. Crée un modèle de serveur dans Discord et copie son lien.
2. Dans Zrzur, choisis **Copier la configuration d'un serveur**, colle le lien et lis l'aperçu.
3. Construis le serveur, puis vérifie les permissions de chaque rôle.
4. Active toi-même le contrôle pour tes rôles d'administration.
5. Apporte tes emojis.
6. Prépare la salle d'attente, les règles, les questions d'accueil et AutoMod.
7. Ajoute ou crée les bots dont tu as besoin.
8. Publie ton lien d'invitation et ton message à ton ancienne communauté.
9. Attribue les rôles à mesure que les gens arrivent.

## Et ensuite ?

[Ouvre Zrzur](https://app.zrzur.com) et copie la configuration de ton serveur. Lis ensuite [créer un serveur communautaire](/fr/blog/set-up-community-server) pour la salle d'attente et les questions d'accueil, et [protège ton serveur](/fr/blog/moderate-your-server) avant l'arrivée des premiers membres. Tu hésites encore ? Regarde [Zrzur comme alternative à Discord](/fr/blog/discord-alternative) ou toutes les [fonctionnalités](/fr/features).
