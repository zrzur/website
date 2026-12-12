---
title: "Fais tourner Zrzur sur ton propre serveur : un guide d'auto-hébergement"
summary: Zrzur est open source : tu peux faire tourner le même serveur que zrzur.com sur une machine que tu contrôles. Ce qu'il te faut, les cinq commandes et comment le garder à jour.
date: 2026-12-12
tags: chat auto-hébergé, auto-héberger Zrzur, alternative open source à Discord, Docker
cover: /blog/self-host-zrzur/cover-fr.jpg
---
Zrzur est open source sous licence AGPL-3.0. Ça veut dire que tu n'es pas lié à zrzur.com : tu peux faire tourner exactement le même code serveur sur une machine que tu contrôles, à ta propre adresse, pour tes amis, ta communauté ou ton organisation. Cet article explique à qui ça s'adresse, ce qu'il te faut et comment ça marche.

## Ton propre serveur ou zrzur.com ?

Les deux font tourner le même code. Ce qui change, c'est qui s'en occupe.

- **Sur zrzur.com**, l'équipe Zrzur gère tout. Tu utilises app.zrzur.com avec un seul compte pour tous les serveurs, les liens d'invitation sont sur zrzur.cc, les données sont conservées dans l'UE (Francfort-sur-le-Main), les mises à jour se font pour toi, et Découvrir et Zrzur Designs sont inclus.
- **Sur ton propre serveur**, tu choisis l'adresse (par exemple chat.example.com), les comptes sont les tiens (ouverts à tous ou sur invitation seulement), et les données restent sur ta machine. En échange, les mises à jour, les sauvegardes et la modération sont à ta charge. Découvrir et Zrzur Designs ne font pas partie de la version auto-hébergée.

## À qui ça s'adresse

- **Amis et famille :** un petit ordinateur toujours allumé à la maison. Il lui faut un nom de domaine et il doit être joignable depuis internet.
- **Communautés :** un serveur virtuel loué (VPS) pour un groupe de joueurs, un club ou une communauté ouverte, avec tes propres règles.
- **Organisations :** associations, écoles et entreprises qui veulent leur chat sur leurs propres machines, selon leurs propres politiques.

## Ce qu'il te faut

- Un **serveur Linux** avec Docker Engine, le plugin Docker Compose (version 2 ou plus récente), Git, Bash et OpenSSL. Windows et macOS ne sont pas couverts par le guide : utilise Linux ou une machine virtuelle Linux.
- Au moins **2 cœurs de processeur, 4 Go de mémoire et 20 Go de disque**. Les fichiers envoyés demandent plus de disque avec le temps.
- Un **nom de domaine** avec un enregistrement DNS A (et AAAA pour l'IPv6) qui pointe vers le serveur.
- Un **compte Cloudflare** pour le captcha d'inscription (Turnstile). Ton domaine n'a pas besoin d'être chez Cloudflare.
- **Ports ouverts :** 80 et 443 TCP pour le web, 7881 TCP et 50000 à 50100 UDP pour la voix.

## Cinq commandes

Tout arrive sous la forme d'une seule stack Docker Compose. Caddy obtient tout seul le certificat Let's Encrypt pour ton domaine, et LiveKit apporte la voix, la caméra et le partage d'écran.

```
git clone https://github.com/zrzur/self-hosted.git
cd self-hosted
./generate_config.sh chat.example.com
docker compose pull
docker compose up -d
```

Le script te demande les clés du captcha, si Zrzur se trouve derrière un autre reverse proxy, et s'il faut activer la caméra et le partage d'écran. Ouvre ensuite ton domaine dans le navigateur et crée le premier compte. L'e-mail est facultatif : sans lui, les nouveaux comptes sont prêts tout de suite. Configure-le avant d'ouvrir l'inscription aux autres.

## Mises à jour et sauvegardes

Fais une sauvegarde avant chaque mise à jour, car les changements de base de données s'exécutent tout seuls au démarrage du serveur. Garde `secrets.env` en lieu sûr (sans lui, les fichiers ne peuvent pas être déchiffrés), fais un dump de la base de données et copie le dossier `data/minio`. Ensuite, mets à jour avec `git pull`, `docker compose pull` et `docker compose up -d`.

## Bots et apps sur ton propre serveur

Les bots créés avec `@zrzur/sdk` fonctionnent aussi sur ton serveur : fais-les pointer vers tes adresses avec les options `apiUrl`, `wsUrl` et `cdnUrl`. Voir [Crée ton premier bot Zrzur](/fr/blog/build-a-zrzur-bot).

Le guide complet, avec toutes les options, se trouve sur la [page d'auto-hébergement](/fr/selfhost) et dans le dépôt [zrzur/self-hosted](https://github.com/zrzur/self-hosted).
