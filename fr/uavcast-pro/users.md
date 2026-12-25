# Utilisateurs et accès

> Sécurisez l’interface web d’UAVcast-Pro avec une connexion administrateur, ajoutez des utilisateurs en lecture seule qui suivent la télémétrie et la vidéo sans commander le drone, et changez ou réinitialisez les mots de passe.

Une installation neuve d’UAVcast-Pro n’a ni utilisateur ni connexion : quiconque peut ouvrir l’interface web a tous les droits d’administrateur. Ajoutez un utilisateur administrateur pour activer la connexion. Vous pouvez ensuite ajouter des utilisateurs en **Lecture seule** pour les observateurs, les clients ou les opérateurs de charge utile, qui doivent tout voir mais ne rien modifier. Ouvrez **Gestion → Utilisateurs**.

![Page Utilisateurs avec la boîte de dialogue d’ajout d’utilisateur ouverte, avec les champs nom d'utilisateur, mot de passe, confirmation du mot de passe et rôle](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Gestion → Utilisateurs avec la boîte de dialogue d’ajout d’utilisateur ouverte.*

## Activer la connexion

1. Allez dans **Utilisateurs** et sélectionnez **Ajouter un utilisateur**.
2. Saisissez un **Nom d'utilisateur** (au moins 3 caractères), un **Mot de passe** (au moins 6 caractères) et **Confirmer le mot de passe**.
3. Sélectionnez **Créer l'utilisateur**. Le premier utilisateur est toujours **Administrateur** (*Le premier utilisateur doit être administrateur*).

Dès maintenant, chaque visiteur voit une page de connexion. Une connexion dure 7 jours sur ce navigateur, ou jusqu’à ce que vous sélectionniez **Déconnexion** dans le menu utilisateur, en bas de la barre latérale.

> **L’interface web utilise HTTP simple**
>
> Les connexions et les réglages transitent en clair. C’est acceptable sur votre propre réseau local ou dans un [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/), mais ne redirigez jamais le port de l’interface web vers Internet.

## Rôles

| Peut… | **Administrateur** | **Lecture seule** |
| --- | --- | --- |
| Voir le Tableau de bord, le Flux de données, le Contrôleur de vol, la Carte de vol, les Stations sol et les pages Caméra | Oui | Oui |
| Regarder la vidéo et la télémétrie en direct, voir les tableaux de bord et les enregistrements | Oui | Oui |
| Modifier n’importe quel réglage | Oui | Non |
| Armer, désarmer, changer de mode, démarrer ou effacer des missions | Oui | Non |
| Démarrer ou arrêter des enregistrements | Oui | Non |
| Ouvrir Modem, Réseau privé virtuel, DNS dynamique, Réseaux, Gestion de flotte, Utilisateurs et Application | Oui | Non (masqué) |

Vous ne pouvez pas créer un utilisateur **Lecture seule** avant qu’un administrateur existe (*Créez d'abord un utilisateur administrateur avant d'ajouter des utilisateurs en lecture seule*).

Les utilisateurs web en lecture seule sont différents de l’interrupteur **Lecture seule** d’une destination de station sol, qui bloque les commandes envoyées par un programme de station sol. Voir [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/).

## Changer un mot de passe

Sélectionnez **Changer le mot de passe**, saisissez le **Mot de passe actuel** et le **Nouveau mot de passe** deux fois, puis sélectionnez **Mettre à jour le mot de passe**. Les mots de passe sont stockés sous forme de hachages bcrypt.

## Supprimer un utilisateur

Sélectionnez **Supprimer** sur la ligne de l’utilisateur, puis confirmez.

- Vous ne pouvez pas supprimer votre propre compte tant que d’autres utilisateurs existent.
- Supprimer le **dernier** utilisateur désactive de nouveau la connexion : *Après la suppression, l’application sera ouverte sans authentification tant qu’aucun nouvel utilisateur n’est créé.*

## Mot de passe administrateur oublié

Il n’existe pas de lien de réinitialisation, car le drone n’a pas d’adresse e-mail : la récupération du mot de passe n’est pas en libre-service.

- Si un autre administrateur peut encore se connecter, il peut supprimer votre utilisateur dans **Utilisateurs**, puis le recréer.
- Si personne ayant le rôle administrateur ne peut se connecter, contactez le support à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Indiquez votre clé de licence (ou l’adresse e-mail avec laquelle vous l’avez achetée), le nom d’hôte ou le nom de l’appareil tel qu’il apparaît sous **Application → Gestion des licences → Appareils activés**, la version d’UAVcast-Pro, et si vous pouvez joindre l’appareil en SSH.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/users/
