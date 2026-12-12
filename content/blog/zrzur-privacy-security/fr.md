---
title: "Vie privée et sécurité dans Zrzur : une messagerie chiffrée, expliquée simplement"
summary: Comment protéger ton compte et tes discussions privées dans Zrzur, une messagerie chiffrée : MP chiffrés de bout en bout, clés d'accès, double authentification, anti-spam, blocage.
date: 2026-12-12
tags: messagerie chiffrée, chiffrement de bout en bout, application de chat sécurisée, sécurité du compte, confidentialité Zrzur
cover: /blog/zrzur-privacy-security/cover-fr.jpg
---
Zrzur est une app de chat pour les amis et les communautés, et depuis la version 26.5 c'est aussi une messagerie chiffrée pour tes conversations privées. Ce guide passe en revue chaque réglage qui protège ton compte et tes discussions : ce qu'il fait, où le trouver et, tout aussi important, ce qu'il ne protège pas.

## Messagerie chiffrée : messages privés et groupes chiffrés de bout en bout

Les messages privés et les discussions de groupe peuvent être **chiffrés de bout en bout**. Seules les personnes de la discussion peuvent les lire, sur les appareils qu'elles ont déverrouillés. Les serveurs de Zrzur ne gardent que des données qu'ils ne peuvent pas lire. Le chiffrement repose sur **MLS**, une norme ouverte de chiffrement de groupe.

Pour l'activer, ouvre **Paramètres → Mon compte → Chiffrement** et appuie sur **Activer le chiffrement**. Ensuite :

- Tu reçois **12 mots de récupération**. Note-les dans l'ordre et garde-les en lieu sûr. Avec eux, tu déverrouilles tes discussions chiffrées sur un nouvel appareil. Quiconque les possède peut lire tes messages chiffrés, alors ne les partage jamais.
- Tu peux aussi **ajouter une clé d'accès** (passkey) pour déverrouiller avec ton empreinte, ton visage ou une clé de sécurité au lieu de taper les mots.
- À partir de là, les nouveaux messages privés et groupes avec des personnes qui l'ont aussi activé sont chiffrés. Une ligne l'indique dans la discussion : **Les messages ici sont chiffrés de bout en bout.**

Tes discussions chiffrées ne s'ouvrent que sur les appareils que tu as déverrouillés. Les clés restent dans la mémoire de l'onglet, et le chiffrement se verrouille tout seul après 30 minutes sans utilisation, quand tu te déconnectes ou quand tu fermes l'onglet. Tu peux aussi appuyer sur **Verrouiller maintenant**.

Si tu perds à la fois tes mots de récupération et tes clés d'accès, tu peux **recommencer** avec de nouvelles clés, mais les messages chiffrés d'avant ne pourront plus être lus, par personne. Même Zrzur ne peut pas les récupérer. C'est le prix d'un vrai chiffrement : garde bien tes mots.

## Ce que le chiffrement ne couvre pas

Nous préférons être clairs plutôt qu'impressionnants :

- **Les salons de serveur ne sont pas chiffrés de bout en bout.** Les modérateurs d'une communauté doivent pouvoir lire leurs propres salons.
- **Qui parle à qui, et quand, reste visible pour le serveur.** Le chiffrement cache ce que tu dis, pas le fait que tu parles.
- Il protège les messages en chemin et sur nos serveurs. Il ne protège pas un appareil que quelqu'un d'autre a déverrouillé, ni une capture d'écran.

## Appels chiffrés et chiffrement au repos

Les appels dans les messages privés peuvent eux aussi être chiffrés de bout en bout. C'est nouveau, et nous les testons encore dans d'autres navigateurs et applications. Ils fonctionnent dans une version récente de Chrome, Edge, Firefox ou Safari, ou dans l'[app de bureau](/fr/download). Si une personne de l'appel n'est pas chiffrée, l'appel te le signale.

Indépendamment de tes discussions, Zrzur stocke **les adresses e-mail et les fichiers envoyés de façon chiffrée** sur ses serveurs. Une copie de la base de données ne suffit pas à les révéler. Tout ce qui passe entre ton appareil et nos serveurs est aussi chiffré en transit. Où sont les serveurs et combien de temps nous gardons les données : tout est dans notre article sur le [chat hébergé dans l'UE](/fr/blog/private-chat-eu).

## Verrouille ton compte : clés d'accès, double authentification et appareils

Ouvre **Paramètres → Mon compte → Compte** et regarde sous **Sécurité** :

- **Clés d'accès :** connecte-toi avec l'empreinte, le visage ou le code PIN de ton appareil au lieu de ton mot de passe.
- **Application d'authentification :** connexion en deux étapes avec un code venant d'une app sur ton téléphone.
- **Codes de récupération :** des codes de secours à usage unique, pour le jour où tu ne peux pas utiliser ton application d'authentification. Garde-les hors ligne.

Ouvre ensuite l'onglet **Appareils** juste à côté. Il liste chaque appareil connecté à ton compte, avec sa date de connexion et sa dernière utilisation. Déconnecte tout appareil que tu ne reconnais pas, ou appuie sur **Déconnecter les autres sessions** pour te déconnecter partout sauf ici.

Si quelqu'un change ton adresse e-mail ou ton mot de passe, l'e-mail que nous envoyons contient un lien **« Ce n'était pas moi »** qui annule le changement.

## Choisis qui peut te joindre

Dans **Paramètres → Vie privée et sécurité → Confidentialité**, tu décides qui passe :

- **Messages privés :** tout le monde, les amis et les membres de serveur, ou les amis seulement.
- **Demandes de message :** les premiers messages de personnes qui ne sont pas tes amis attendent ton accord.
- **Demandes d'ami :** limite-les aux membres de serveur et de groupe, ou coupe-les.
- **Compte privé :** seuls tes amis voient ton profil, tes badges, ton look, ton statut en ligne et ton activité. Les autres ne voient que ton nom et ta photo.

Les demandes venant de comptes qui ressemblent à des envois en masse arrivent dans les **Demandes indésirables**. Elles ne te notifient pas, et tu peux en accepter une pour la déplacer vers tes conversations. Un compte qui envoie trop de demandes de message ou d'ami en peu de temps voit ses nouvelles demandes mises en pause pendant un moment : un seul compte ne peut pas inonder des centaines de personnes.

## Flouter les contenus sensibles

Sous **Contenus sensibles**, sur la même page, choisis **Afficher**, **Flouter** ou **Masquer** pour les images qui pourraient être sexuelles, séparément pour les messages privés de tes amis, les messages privés des autres et les serveurs. C'est ton appareil qui vérifie les images et couvre celles qui pourraient être sexuelles. Rien n'est envoyé nulle part. Pour les moins de 18 ans, les images signalées sont toujours floutées ou masquées.

## Ignorer, bloquer et signaler

- **Ignorer** quelqu'un quand tu veux la paix sans faire d'histoire. Tu ne reçois plus de notifications, de mentions ni d'appels de cette personne, et ses messages restent repliés. Elle n'est pas prévenue et peut toujours t'écrire.
- **Bloquer** quelqu'un quand tu veux t'en débarrasser. Les personnes bloquées ne peuvent ni t'écrire ni t'envoyer de demandes.
- **Signaler** un message ou un utilisateur depuis son menu avec **Signaler ce message** ou **Signaler cet utilisateur**. Les contenus illégaux peuvent aussi nous être envoyés via le [formulaire de signalement](/fr/report).

Tu gères les personnes ignorées ou bloquées dans les onglets **Ignorés** et **Bloqué** de **Vie privée et sécurité**, et tu suis tes signalements dans **Paramètres → Retours et signalements → Signalements et sanctions**.

## La checklist de cinq minutes

1. Ajoute une clé d'accès ou une application d'authentification.
2. Active le chiffrement et note tes 12 mots de récupération.
3. Vérifie **Appareils** et déconnecte ce que tu ne reconnais pas.
4. Choisis qui peut t'écrire, et active les demandes de message.
5. Règle tes contenus sensibles.

## Et ensuite ?

[Ouvre Zrzur](https://app.zrzur.com) et suis la checklist, ou télécharge l'[app de bureau](/fr/download). Pour tout ce qui est arrivé avec ces fonctions, lis [les nouveautés de Zrzur 26.5](/fr/blog/zrzur-26-5). Si tu gères un serveur, [Protège ton serveur](/fr/blog/moderate-your-server) explique AutoMod, les rôles et les raids. Et notre [politique de confidentialité](/fr/legal/privacy) dit exactement ce que nous gardons, et pendant combien de temps.
