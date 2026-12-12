---
title: "Zrzur sur tous tes appareils : navigateur, Windows, macOS, Linux et téléphone"
summary: Un seul compte, tous les écrans. Comment utiliser Zrzur dans le navigateur, installer l'app de bureau sur Windows, macOS ou Linux, et le mettre sur l'écran d'accueil de ton téléphone.
date: 2026-12-12
tags: télécharger Zrzur, app de bureau Zrzur, Zrzur sur mobile, alternative à Discord pour Linux
cover: /blog/zrzur-on-every-device/cover-fr.jpg
---
Zrzur, c'est un seul compte qui te suit partout. Tu peux commencer dans le navigateur de ton ordinateur portable, continuer à parler dans l'app de bureau pendant que tu joues, et lire la suite sur ton téléphone en rentrant chez toi. Tes serveurs, tes messages et tes amis sont les mêmes sur chaque écran.

## Dans le navigateur : rien à installer

Ouvre [app.zrzur.com](https://app.zrzur.com) dans un navigateur récent et connecte-toi. C'est tout : salons textuels, salons vocaux, partage d'écran et tous les paramètres fonctionnent directement là. C'est aussi la façon la plus rapide d'essayer Zrzur, et la façon de l'utiliser sur un ordinateur où tu ne peux rien installer.

## L'app de bureau pour Windows, macOS et Linux

L'app de bureau est construite avec Tauri et un cœur en Rust, elle est donc légère : l'installateur Windows fait environ 3 Mo, et l'app utilise bien moins de mémoire qu'une app de chat à l'ancienne. Elle ajoute ce qu'un onglet de navigateur ne peut pas faire : une icône dans la barre des tâches avec un badge des non-lus, des notifications, le partage d'écran avec le sélecteur de Zrzur, le son de l'ordinateur dans un écran partagé, les touches de jeu et, sur Windows, un overlay en jeu qui montre qui parle par-dessus ton jeu.

- **Windows :** Windows 10 et 11, 64 bits. Un installateur `.exe`, ou un fichier `.msi` pour installer sur de nombreux ordinateurs.
- **macOS :** macOS 13 ou plus récent, pour Apple silicon et pour Intel.
- **Linux :** 64 bits, un paquet `.deb` pour Debian et Ubuntu, ou une AppImage pour les autres systèmes. L'AppImage a besoin de WebKitGTK 4.1.

Récupère les fichiers sur la [page de téléchargement](/fr/download). Elle repère ton système et montre comment ouvrir l'app la première fois.

### Pourquoi le premier lancement affiche un avertissement

L'app n'est pas encore signée avec un certificat de développeur payant, donc Windows et macOS t'avertissent la première fois. Cet avertissement est normal. Les fichiers sont ceux de la page des releases de Zrzur sur GitHub, construits à partir du code source public, et chacun a une somme de contrôle SHA-256 que tu peux comparer. Télécharge Zrzur uniquement depuis zrzur.com ou github.com/zrzur : un téléchargement proposé ailleurs au nom de Zrzur ne vient pas de nous.

## Sur ton téléphone

Il n'y a pas encore d'app dans les stores. Zrzur fonctionne à la place dans le navigateur de ton téléphone, et tu peux l'ajouter à ton écran d'accueil pour qu'il s'ouvre comme une app, en plein écran avec sa propre icône.

- **iPhone et iPad :** ouvre app.zrzur.com dans Safari et connecte-toi, touche Partager, puis « Sur l'écran d'accueil ».
- **Android :** ouvre app.zrzur.com dans Chrome et connecte-toi, touche le menu à trois points, puis « Installer l'application ».

Une fois connecté, Zrzur te propose de le faire pour toi à partir de ta deuxième visite sur un téléphone. Sur téléphone, le chat d'un salon vocal prend l'écran pendant que l'appel continue dans une petite carte.

## Un seul compte partout

Quelle que soit la façon que tu choisis, c'est le même compte. Connecte-toi sur un deuxième appareil et tout est déjà là. Si tu veux plus de sécurité, active la connexion en deux étapes dans les paramètres avant d'ajouter d'autres appareils.

Nouveau sur Zrzur ? Lis [Zrzur, c'est quoi ?](/fr/blog/what-is-zrzur) puis [tes dix premières minutes](/fr/blog/zrzur-getting-started).
