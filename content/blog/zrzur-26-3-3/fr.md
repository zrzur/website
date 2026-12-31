---
title: "Zrzur 26.3.3 : toutes les nouveautés de cette version"
summary: Des profils aux couleurs de leur bannière, des animations fluides, des appels et notifications plus fiables, et des dizaines de problèmes corrigés. Tout ce qui change dans Zrzur 26.3.3.
date: 2026-11-29
cover: /blog/zrzur-26-3-3/cover-fr.jpg
tags: Zrzur 26.3.3, mises à jour, nouvelles fonctions, alternative à Discord
---
Zrzur 26.3.3 est disponible pour tout le monde : sur [app.zrzur.com](https://app.zrzur.com/) et dans l'application de bureau depuis la [page de téléchargement](/fr/download). Cette version rend Zrzur plus rapide, plus fluide et plus clair, et corrige des dizaines de problèmes que vous nous avez signalés. Voici tout ce qui a changé, puis tout ce que nous avons corrigé.

## Profils

- **Les couleurs de la bannière :** une carte de profil prend ses couleurs dans l'image de bannière, pour que chaque profil forme un tout du haut en bas. Les couleurs apparaissent dès l'ouverture, sans flash des anciennes.
- **Chargé à l'avance :** pointez le nom de quelqu'un et Zrzur prépare sa carte avant que vous cliquiez, pour qu'elle s'ouvre aussitôt.
- **Un ordre plus clair :** les informations du compte, comme la date d'arrivée, sont désormais à la fin de la carte. La bulle de statut est en verre sombre et reste lisible sur n'importe quelle bannière.
- **Créations :** les designs s'affichent tels qu'ils apparaissent une fois portés, trois par ligne.

## Des animations fluides partout

- Les compteurs de réactions défilent jusqu'à leur nouveau nombre, et le badge de non-lus fait un petit bond quand il change.
- Les nouveaux messages et leurs séparateurs glissent en douceur, et les images apparaissent en fondu une fois arrivées.
- Les animations suivent la langue : elles vont de droite à gauche en arabe.
- Vous pouvez atténuer les animations ou les désactiver dans les paramètres.

## Menus et messages d'erreur

- **Menus :** un design unique et calme aux couleurs de Zrzur. Les infobulles ont des coins plus doux.
- **Erreurs :** elles disent maintenant ce qui s'est passé avec des mots simples, par exemple la taille maximale d'un fichier, au lieu de messages techniques. Toutes sont traduites.

## Appels et partage d'écran

- Un écran partagé s'affiche en grand dans chaque appel et peut passer en plein écran.
- Sur un téléphone, un appel s'affiche sous forme d'une petite barre et les visages restent visibles.
- **Appels en message privé :** ils se terminent comme ils le doivent, et la sonnerie s'arrête après un redémarrage. Ouvrez Zrzur sur un autre appareil et il poursuit le même appel au lieu de recommencer.
- **Confidentialité :** personne ne peut vous appeler via une demande de message que vous n'avez pas acceptée, ni après que vous l'avez bloqué. Bloquer quelqu'un pendant un appel le fait sortir de l'appel.
- **Salons vocaux pleins :** le propriétaire, les administrateurs et toute personne autorisée à déplacer des membres peuvent quand même rejoindre.

## Notifications

- Les notifications arrivent de façon plus fiable, même quand Zrzur est ouvert dans un autre onglet, et elles fonctionnent aussi sur Safari.
- Vos choix de notifications sont respectés même quand l'application est fermée.
- Une demande de message reste silencieuse jusqu'à ce que vous l'acceptiez.
- Les paramètres ont un bouton pour essayer les notifications.

## Liste des serveurs

- Le glisser-déposer est précis : vous voyez exactement où un serveur va atterrir.
- Les dossiers s'affichent dans leur couleur, et un dossier fermé montre ses serveurs côte à côte.

## Les designs et le studio des créateurs

- **Effets :** ils se jouent sur toute leur durée sur un profil, et ils sont en ligne dès que vous les publiez, comme tous les autres designs.
- **Contrôle des clignotements :** il a lieu avant l'envoi. Le studio vous indique où votre design clignote, à quelle seconde et de combien il dépasse la limite, pour que vous puissiez le corriger avant qu'il soit refusé. La limite est la même pour tous, car elle protège les personnes atteintes d'épilepsie photosensible.
- **Envoi de packs :** chaque effet voit sa durée vérifiée avant l'envoi, et tout refus est expliqué avec des mots simples.
- **Pages de design :** la page d'un design le montre sur tout votre profil, et la petite fenêtre de design est désormais simple : le nom, qui l'a créé et les boutons.
- **Plaques de nom :** elles sont inversées en arabe, pour que l'illustration soit toujours du côté opposé au nom.
- **Effets de nom :** une lueur ou un contour est dessiné sur les lettres elles-mêmes, sans cadre autour d'un nom sur une plaque de nom.

## L'application de bureau

- Les notifications propres à Zrzur sur Windows et un compteur de non-lus sur tous les systèmes. Cliquer sur une notification ramène la fenêtre.
- **Nouveaux installateurs :** une image disque macOS aux couleurs de Zrzur, un `.rpm` pour Fedora, ainsi que Flatpak et AppImage pour Linux.
- Téléchargez-la depuis la [page de téléchargement](/fr/download) ; les nouveaux installateurs sont sur la [page de la version sur GitHub](https://github.com/zrzur/desktop/releases/tag/v26.3.3).

## Plus rapide et plus léger

Le premier téléchargement de l'application est plus petit. Le lecteur de messages vocaux et le lecteur vidéo ne se chargent que lorsqu'un message en a besoin, donc Zrzur s'ouvre plus vite, surtout sur un téléphone.

## Problèmes corrigés

Cette version corrige aussi une longue liste de choses que vous avez signalées ou que nous avons trouvées en testant :

**Profils et designs**
- Une carte de profil montrait un instant ses anciennes couleurs avant celles de la bannière, et se chargeait lentement. Elle s'ouvre maintenant aussitôt dans les bonnes couleurs.
- La section des créations répétait des designs et en montrait plus qu'il n'en tenait, et l'image d'une plaque de nom débordait de son cadre. Elle montre maintenant trois designs, proprement, chacun en entier.
- Les effets étaient coupés après quatre secondes, quelle que soit leur durée, donc seule la moitié se jouait. Ils se jouent maintenant en entier.
- L'envoi d'un pack de designs abandonnait l'effet sans prévenir. Le studio vérifie maintenant la durée avant l'envoi et explique pourquoi.
- Un design refusé pour clignotement ne venait avec aucune explication. Le studio indique maintenant l'endroit, le moment et de combien il dépasse.
- Les effets attendaient une vérification dont ils n'avaient pas besoin. Ils sont maintenant en ligne aussitôt.
- La page d'un effet montrait une carte vide au lieu de votre profil, et la fenêtre de design était à l'étroit, avec un texte coupé à chaque mot et un bouton Appliquer qui ressemblait à du simple texte. Tout est clair et soigné maintenant.
- En arabe, l'illustration d'une plaque de nom se trouvait sous le nom. Elle est maintenant toujours du côté opposé.
- Un cadre gris apparaissait autour d'un nom à la couleur d'un rôle sur une plaque de nom. La lueur est maintenant sur les lettres seules.

**Appels**
- Un appel en message privé restait ouvert après le départ de la dernière personne, et la sonnerie continuait après un redémarrage de l'application. Les deux sont corrigés.
- Ouvrir Zrzur sur un deuxième appareil redémarrait l'appel. Il le poursuit maintenant.
- Quelqu'un pouvait vous appeler via une demande de message que vous n'aviez pas acceptée, et une personne bloquée restait dans l'appel. Les deux failles sont fermées.
- Un écran partagé était petit et ne passait pas en plein écran, et l'écran partagé d'un téléphone s'affichait de travers. Il est maintenant grand et droit.
- Les personnes autorisées à déplacer des membres ne pouvaient pas rejoindre un salon vocal plein. Maintenant, elles le peuvent.

**Notifications et connexion**
- Les notifications n'arrivaient pas quand Zrzur était ouvert dans un autre onglet, et ne fonctionnaient pas sur Safari. Elles arrivent maintenant dans les deux cas.
- Vos choix de notifications étaient ignorés quand l'application était fermée. Ils sont maintenant respectés.
- Une personne bannie ou suspendue voyait une erreur peu claire en se connectant. Elle voit maintenant la raison, dans une carte claire.

**Dans toute l'application**
- La liste des salons remontait tout en haut quand vous ouvriez un salon. Elle reste maintenant là où elle était.
- Le glissement des serveurs était imprécis, et les dossiers fermés empilaient leurs serveurs les uns sur les autres. Le glissement est précis maintenant, et les dossiers sont bien rangés.
- Certains noms restaient « Utilisateur inconnu » s'ils n'avaient pas pu se charger la première fois. Zrzur réessaie maintenant.
- Les messages d'erreur étaient techniques et se répétaient. Ils sont maintenant écrits avec des mots simples, et traduits.
- La page Designs restait vide un instant pendant le chargement, et la rangée des catégories flottait par-dessus. Elle s'ouvre maintenant aussitôt et reste stable.
- Les cartes de jeux Steam avaient des tailles inégales. Elles sont égales maintenant.
- Le paquet Linux `.rpm` ne se construisait pas. Il est maintenant disponible avec les autres installateurs.

## Merci

Beaucoup de ces changements viennent de vos retours. Continuez à nous dire ce qui vous gêne et ce que vous aimeriez voir : chaque version se construit avec vous.
