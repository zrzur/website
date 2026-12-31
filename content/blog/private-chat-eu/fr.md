---
title: Chat hébergé dans l'UE : ce que Zrzur garde, et combien de temps
summary: Où sont les serveurs de Zrzur, quelles entreprises nous aident, ce qui est chiffré ou non, combien de temps nous gardons les données, et comment les télécharger ou les supprimer.
date: 2026-11-13
cover: /blog/private-chat-eu/cover-fr.jpg
tags: vie privée, RGPD, messagerie UE, protection des données
---
Quand tu choisis une app de discussion pour tes amis ou ta communauté, tu choisis aussi qui détient tes messages. Nous pensons que tu dois pouvoir répondre à cette question en une minute, pas après avoir lu quarante pages. Cet article donne les réponses courtes : où Zrzur fonctionne, qui nous aide, ce que nous gardons, combien de temps, et ce que tu peux y faire. Tous les détails se trouvent dans notre [politique de confidentialité](/fr/legal/privacy).

## Où se trouvent tes données

Les serveurs, les bases de données et le stockage de fichiers de Zrzur sont hébergés par **Datalix à Francfort-sur-le-Main, en Allemagne**, au sein de l'Union européenne. Zrzur est géré depuis l'Autriche : le **RGPD** s'applique donc, et notre autorité de contrôle est l'autorité autrichienne de protection des données.

La voix et la vidéo passent par **notre propre serveur vocal**, construit sur le logiciel open source LiveKit. Aucune entreprise extérieure ne reçoit ta voix ni ta vidéo.

## Les entreprises qui nous aident

Ces entreprises traitent des données pour nous dans le cadre d'un contrat de traitement des données :

- **Cloudflare** protège nos serveurs contre les attaques et distribue l'app. Tout le trafic vers notre app et nos serveurs passe par Cloudflare. Cloudflare est établie aux États-Unis ; les transferts reposent sur le cadre de protection des données UE-États-Unis (Data Privacy Framework) et sur les clauses contractuelles types.
- **Cloudflare Turnstile** vérifie que tu es une personne quand tu t'inscris, quand tu te connectes après plusieurs essais ratés, quand tu réinitialises ton mot de passe, quand tu demandes un nouvel e-mail de vérification ou quand tu envoies le formulaire de signalement public. Il n'utilise pas de cookies publicitaires.
- **Resend** envoie les e-mails de service, comme la vérification et la réinitialisation du mot de passe. Il reçoit ton adresse e-mail et le contenu de l'e-mail, et les stocke aux États-Unis.

Deux autres n'interviennent que si tu le choisis. Quand tu actives les notifications, un jeton de notification et le contenu de la notification passent par le service push de ton appareil ou de ton navigateur. Et si tu soutiens Zrzur sur Ko-fi, Ko-fi gère ce paiement selon sa propre politique de confidentialité ; il n'est pas lié à ton compte Zrzur.

Les paiements ne sont pas activés dans Zrzur, donc aucune entreprise de paiement ne reçoit quoi que ce soit de notre part.

## Ce qui est chiffré, et ce qui ne l'est pas

- Tout ce qui circule entre ton appareil et nos serveurs est **chiffré en transit** (TLS).
- Les mots de passe ne sont stockés que sous forme de **hash**, jamais en clair.
- La **connexion en deux étapes** est disponible pour qui la veut.

Nous voulons être clairs sur ce qui est protégé, et comment. Les messages des **salons de serveur ne sont pas chiffrés de bout en bout** : ils sont stockés sur nos serveurs pour que tu puisses les lire sur tous tes appareils, et pour que les modérateurs d'une communauté puissent lire leurs propres salons. **Les messages privés et les discussions de groupe peuvent être chiffrés de bout en bout** depuis Zrzur 26.5 : active-le et seules les personnes de la conversation peuvent la lire, pas nous. Sur nos serveurs, les adresses e-mail et les fichiers envoyés sont aussi stockés chiffrés.

## Ce que nous gardons sur toi, et combien de temps

Pour ta date de naissance, nous ne gardons que le **mois et l'année**, jamais le jour, afin d'appliquer l'âge minimum de 16 ans. Certaines données ne sont gardées que peu de temps :

- Journaux du serveur web (adresse IP, requêtes) : **14 jours**.
- Métadonnées vocales (qui a rejoint, et quand) : **30 jours**.
- Sauvegardes : les données supprimées peuvent rester dans les sauvegardes **jusqu'à 30 jours**, puis elles sont effacées.

Nous ne montrons à personne de **publicité fondée sur le profilage**.

## Télécharge tes données

Dans **Paramètres › Mes données**, tu peux télécharger une copie de tes données dans un format courant et lisible par machine. Le fichier est conservé **7 jours**, puis il est supprimé.

## Supprime ton compte

Tu peux supprimer ton compte toi-même. Tu confirmes par e-mail, le compte est **verrouillé immédiatement** et il est **effacé 14 jours plus tard**. Pendant ces 14 jours, tu peux encore changer d'avis en écrivant à privacy@zrzur.com depuis l'adresse de ton compte.

## D'autres façons de protéger ta vie privée

- **Sessions** : vois où tu es connecté et mets fin à n'importe quelle session à tout moment.
- Le **mode streamer** masque ton e-mail, ton tag, les liens d'invitation et les aperçus des messages privés pendant que tu streames.
- Seuls des amis peuvent ouvrir une conversation privée avec les personnes de 16 et 17 ans.

## Open source

Zrzur est open source sous licence AGPL, donc son fonctionnement n'a rien de secret. Avec l'hébergement dans l'UE et une courte liste de prestataires, c'est ce que nous entendons par respectueux de la vie privée : pas une promesse, mais des choses que tu peux vérifier.

## Essaie

[Ouvre Zrzur](https://app.zrzur.com) et crée un compte. Les questions sur tes données vont à privacy@zrzur.com. Pour voir tout ce que Zrzur sait faire, lis [les fonctionnalités de Zrzur en un coup d'œil](/fr/blog/zrzur-features).
