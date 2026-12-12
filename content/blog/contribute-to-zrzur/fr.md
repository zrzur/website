---
title: "Contribuer à Zrzur : aide à bâtir une alternative open source à Discord"
summary: Zrzur est open source et construit par des bénévoles. Comment contribuer : signaler bugs et idées, traduire, coder, faire du design et signer tes commits.
date: 2026-12-12
tags: contribuer à l'open source, alternative open source à Discord, Zrzur GitHub, traduire Zrzur, AGPL
cover: /blog/contribute-to-zrzur/cover-fr.jpg
---
Zrzur est une alternative open source à Discord, et tout le monde peut aider à la construire. Pas besoin d'écrire du code : un rapport de bug clair, une meilleure phrase dans ta langue ou un regard neuf sur un design comptent tout autant. Cet article présente toutes les façons de contribuer à Zrzur, et ce qu'il faut savoir avant de commencer.

## Open source, construit par des bénévoles

Le code du serveur, des applications et de ce site est public sur [GitHub](https://github.com/zrzur). Il n'y a ni entreprise ni équipe à plein temps derrière Zrzur : des bénévoles le construisent à côté de leur travail et de leurs études. Pour toi, cela veut dire deux choses. Ton aide change vraiment les choses, et les réponses comme les relectures peuvent prendre du temps. Sois patient avec les personnes de l'autre côté.

## Signaler des bugs et proposer des idées

La façon la plus rapide d'aider, c'est de nous dire ce qui n'a pas marché.

- **Dans l'application :** ouvre **Paramètres → Retours et signalements** et choisis **Signaler un bug**. Tu y suis l'état de ton rapport, et les rapports vérifiés rapportent le badge **Chasseur de bugs**. Pour une idée, choisis **Suggérer une fonctionnalité ou envoyer un avis** : de vraies personnes la lisent, et tu reçois la réponse dans **Contacter le support**.
- **Sur GitHub :** ouvre une issue dans le dépôt concerné par le problème et choisis un formulaire.
- **Les problèmes de sécurité** ne vont jamais dans une issue publique. Envoie un rapport de sécurité privé depuis **Signaler un bug**, ou suis la politique de sécurité du dépôt.

Un bon rapport dit ce que tu as fait, ce que tu attendais et ce qui s'est passé à la place, sur quel appareil et dans quelle version. Une capture d'écran aide, tant qu'elle ne montre les messages privés de personne.

## Traduire Zrzur

Zrzur parle sept langues : anglais, arabe, allemand, français, espagnol, russe et chinois simplifié. L'arabe n'est pas un ajout de dernière minute : chaque écran se lit de droite à gauche, en arabe standard moderne.

Les textes de l'application se trouvent dans le [dépôt web](https://github.com/zrzur/web) sous forme de fichiers `.po`, un par langue, gérés avec Lingui. L'anglais est la source. Chaque modification de l'application apporte ses nouveaux textes en anglais, en arabe et en allemand, et une vérification automatique bloque une modification quand une ligne arabe ou allemande manque. C'est en français, en espagnol, en russe et en chinois que l'aide compte le plus en ce moment.

Tu peux aider de deux façons :

- **Sans code :** si une phrase sonne mal dans ta langue, dis-nous comment elle devrait se lire via **Suggérer une fonctionnalité ou envoyer un avis**.
- **Avec une pull request :** modifie le fichier `messages.po` de ta langue et ouvre une pull request.

## Écrire du code

Voici les dépôts publics :

- **backend** (Rust) : l'API, les événements en temps réel, les fichiers et les médias.
- **web** (Solid.js) : l'application dans le navigateur.
- **desktop** (Tauri) : l'application pour Windows, macOS et Linux.
- **sdk-js** (TypeScript) : la bibliothèque pour les bots et les applications.
- **self-hosted** (Docker) : fais tourner ton propre serveur Zrzur.
- **website** (Solid.js) : le code de ce site.

Commence par le README du dépôt et son `CONTRIBUTING.md`. Dans les dépôts web et backend, tu crées ta branche à partir de `beta` et tu ouvres ta pull request vers `beta`. Un seul sujet par pull request, lance le build et les tests indiqués dans le README, et ne committe jamais de mots de passe, de clés, de tokens, de fichiers `.env` ou de vraie configuration. Les dépôts publics comparent aussi chaque fichier à une liste vérifiée, pour que rien de privé ne soit publié par erreur ; le `CONTRIBUTING.md` explique la seule commande à lancer.

## Signer chaque commit

Chaque commit doit être signé avec le Developer Certificate of Origin. Une seule option suffit :

```
git commit -s -m "Short description of the change"
```

En signant, tu confirmes que tu as écrit la modification, ou que tu as le droit de la proposer sous la licence du dépôt. Git ajoute une ligne `Signed-off-by` avec ton nom.

## La licence en mots simples

La plus grande partie de Zrzur est sous **AGPL-3.0**, une licence de logiciel libre. Tu peux utiliser le code, l'étudier, le modifier et le partager. La condition la plus importante : si tu modifies Zrzur et que tu le fais tourner comme service pour d'autres personnes, tu dois leur proposer le code source de ta version modifiée. Ainsi, Zrzur et chacune de ses copies restent ouverts. Zrzur est construit sur Stoat (anciennement Revolt), dont les mentions de copyright et les crédits restent en place. La bibliothèque pour bots, `@zrzur/sdk`, est sous licence MIT. Tout ce que tu proposes est publié sous la licence du dépôt auquel tu contribues.

## Design, documentation et tests

Le code n'est qu'une partie du travail. Designers, testeurs et rédacteurs sont aussi les bienvenus.

- **Design :** Zrzur a un style plat et calme. Les idées qui peaufinent l'existant valent plus qu'une toute nouvelle mise en page.
- **Documentation :** chaque dépôt a un README, et le SDK a un guide complet. Si quelque chose t'a perdu, une petite correction de la doc aide la personne suivante.
- **Tests :** essaie les nouvelles versions sur tes appareils et signale ce qui casse, surtout en arabe et sur téléphone.
- **Auto-hébergement :** fais tourner Zrzur sur ton propre serveur et raconte-nous ce que tu apprends. Le [guide d'auto-hébergement](/fr/blog/self-host-zrzur) explique comment faire.
- **Bots :** crée un bot et partage-le avec d'autres communautés. Commence par [ton premier bot Zrzur](/fr/blog/build-a-zrzur-bot).

## Quelques règles de base

Les dépôts suivent un code de conduite : sois bienveillant et présume la bonne foi. Signale les problèmes de Zrzur à Zrzur, pas à l'équipe de Stoat. Et merci de ne pas mettre la pression aux bénévoles quand une réponse tarde ; les questions respectueuses sont toujours les bienvenues.

## Et maintenant ?

Choisis une petite chose et lance-toi : [ouvre Zrzur](https://app.zrzur.com) et signale le premier bug que tu croises, ou parcours [le code sur GitHub](https://github.com/zrzur). Lis [qui fait tourner Zrzur](/fr/blog/support-zrzur) pour voir ce qui aide aussi, et [ce qu'est Zrzur](/fr/blog/what-is-zrzur) si tu débutes. La [page Soutenir](/fr/support) et la [page Développeurs](/fr/developers) en disent plus.
