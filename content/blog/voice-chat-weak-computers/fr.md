---
title: "Chat vocal pour petits ordinateurs : ce dont Zrzur a besoin"
summary: "La mémoire que prend Zrzur pour le chat vocal, mesurée par nous : environ 15 Mo dans la petite appli vocale, environ 230 Mo en appel dans l'app de bureau."
date: 2026-12-31
tags: chat vocal pour petit PC, chat vocal léger, PC peu puissant, chat vocal pour joueurs, alternative à Discord
cover: /blog/voice-chat-weak-computers/cover-fr.jpg
---
Sur un ordinateur ancien ou bon marché, le jeu a besoin de tout ce qu'il peut prendre. Une application vocale qui occupe des centaines de mégaoctets à côté peut faire la différence entre un jeu fluide et un jeu qui saccade. Cet article montre, avec nos propres chiffres, combien de mémoire prend Zrzur et ce que tu peux désactiver.

## Ce que nous avons mesuré

| Application et moment | Mémoire |
|---|---|
| Zrzur Voice, masqué | environ 13 Mo |
| Zrzur Voice, en appel avec le chat ouvert | environ 15 Mo |
| App de bureau, juste après le lancement | environ 120 Mo |
| App de bureau, en appel vocal | environ 230 Mo |
| App de bureau, en appel avec partage d'écran en 1080p à 60 images | environ 380 Mo |

Comment lire ces chiffres :

- Il s'agit de la mémoire privée sous Windows 11, sur notre propre ordinateur. Chez toi, ce sera différent, surtout à cause du pilote graphique.
- L'app de bureau a été mesurée le 20 décembre 2026, peu avant la sortie de la version 27.0.1. Si tu regardes beaucoup d'images et de profils, elle prend davantage.
- Nous n'avons mesuré ni la version navigateur, ni macOS, ni Linux, et nous n'avons pas testé d'autres applications. Nous ne faisons donc pas de comparaison ici.

## Laquelle choisir

- **Zrzur Voice** est une petite application à part pour jouer : tes salons vocaux, le chat du salon où tu es et le partage d'écran. Masquée, elle ne dessine rien. Tu te connectes avec ton compte habituel. [Télécharge-la sur GitHub](https://github.com/zrzur/voice/releases/latest).
- **La fenêtre vocale de l'app de bureau** ne montre que tes salons, l'appel et son chat. Elle existe depuis la version 27.0.2 ; tu l'actives dans les paramètres de bureau de l'app. Pratique si tu veux l'application complète une fois la partie finie.
- **Le navigateur** ne demande aucune installation, mais il prend lui aussi de la mémoire. Sur un petit ordinateur, ferme les autres onglets, ou prends l'une des deux solutions ci-dessus.

## Ce qui aide sur un petit ordinateur

1. **Ne partage pas ton écran pendant que tu joues.** Dans nos mesures, le partage ajoutait environ 150 Mo, et l'ordinateur doit en plus encoder l'image.
2. **Partage en plus petit si tu dois le faire.** Choisis une résolution plus basse et moins d'images dans les réglages du partage.
3. **Masque les diffusions que tu ne regardes pas.** L'app de bureau ne reçoit pas les vidéos que tu ne vois pas.
4. **Essaie sans le filtre de bruit le plus fort.** Dans Zrzur Voice, l'isolation supplémentaire du bruit prend environ 50 Mo de plus pendant un appel.
5. **Utilise un casque.** Tu n'auras peut-être pas besoin des filtres du tout.
6. **Active « Économiser les données » et « Réduire les animations »** dans les paramètres : les animations et les vidéos attendront.

Une connexion faible est un autre problème qu'un ordinateur faible. Quand la connexion se dégrade, Zrzur baisse le débit du son pour que l'appel tienne, puis le remonte plus tard.

## Ce qui n'est pas encore là

Les installateurs ne sont pas signés, Windows et macOS affichent donc un avertissement la première fois ; la [page de téléchargement](/fr/download) l'explique. La voix dans l'app de bureau a été testée sous Windows pour l'instant, et l'overlay de jeu n'existe que là.

## Essaie

Installe Zrzur Voice, rejoins un salon avec un ami, lance ton jeu le plus lourd et regarde le gestionnaire des tâches. Si tes chiffres sont loin des nôtres, [dis-le-nous](/fr/legal/contact) : nous voulons le savoir. Tout le reste sur la voix est dans [chat vocal et partage d'écran](/fr/blog/voice-chat-screen-sharing).
