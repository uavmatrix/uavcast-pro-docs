# Intégrer une flotte de drones avec Fleet Manager

> Planifiez les licences, puis nommez, appairez et connectez 20 drones UAVcast-Pro et plus à UAVmatrix Fleet Manager, avec les rôles d’équipe, le VPN de l’organisation et les affectations de flux.

Ce guide explique comment intégrer une flotte, par exemple 20 drones, dans [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/) en une seule fois : licences, noms, appairage, VPN de l’organisation et raccordement des stations au sol aux drones. Il suppose que chaque drone exécute déjà UAVcast-Pro, que son contrôleur de vol est connecté et qu’il a accès à internet.

## 1. Planifier les licences

Deux règles déterminent si un drone peut être appairé :

- **Chaque drone doit disposer d’une licence UAVcast-Pro active** sur l’appareil. Une même licence peut couvrir plusieurs drones : son nombre d’**Appareils autorisés** correspond au nombre d’emplacements. Pour 20 drones, il vous faut 20 emplacements au total, répartis sur une ou plusieurs licences.
- **La licence doit appartenir à un membre de l’organisation** dans laquelle vous appairez. Fleet Manager compare l’adresse e-mail du compte de la boutique ayant acheté la licence avec les adresses e-mail des membres. Si l’achat a été fait sous un autre compte, invitez ce compte dans l’organisation, ou demandez au support d’ajouter l’e-mail d’achat à votre utilisateur.

Vérifiez ce point avant le jour de l’appairage : un drone dont la licence appartient à une personne extérieure est refusé avec le message **La licence n’appartient à aucun membre de cette organisation**.

## 2. Configurer l’organisation et l’équipe

1. Connectez-vous à [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) avec votre compte uavmatrix.com et créez l’organisation. Voir [Configurer votre organisation](https://docs.uavmatrix.com/fr/fleet-manager/set-up-organization/).
2. Sous **Équipe**, invitez les membres de votre équipe. Les propriétaires et les administrateurs peuvent appairer, contrôler et retirer des drones ; les lecteurs peuvent seulement consulter. Voir [Rôles et autorisations](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/).
3. Répartissez le travail d’appairage entre deux ou trois administrateurs si vous avez beaucoup de drones. Chaque utilisateur peut effectuer 5 appairages par minute ; cette limite empêche de deviner un code par essais successifs, et ralentit aussi une personne qui appaire 20 drones d’affilée.

## 3. Nommer chaque drone avant l’appairage

Le nom d’un drone dans UAVcast-Pro devient son nom dans Fleet Manager. Choisissez un modèle de nom, par exemple `SURVEY-01` … `SURVEY-20`, et étiquetez les cellules en conséquence.

Sur chaque drone, ouvrez UAVcast-Pro → **Gestion de flotte** et renseignez **Nom de l’appareil**. Sans nom, le drone apparaît avec son nom d’hôte. Vous pourrez le renommer plus tard dans Fleet Manager.

## 4. Appairer chaque drone

Répétez pour chaque drone. Avec deux fenêtres de navigateur côte à côte (UAVcast-Pro du drone et Fleet Manager), chaque appairage prend environ une minute.

1. Dans UAVcast-Pro, ouvrez **Gestion de flotte** et appuyez sur **Connecter à Fleet Manager**. Un **Code d’appairage** à 8 chiffres apparaît. Il expire au bout de 5 minutes.
2. Dans Fleet Manager, allez dans **Flotte → Appairer un appareil**.
3. Passez à l’étape **Sélectionner une organisation**, puis à **Saisir le code d’appairage**.
4. Passez à l’étape **Confirmer l’appareil** : vérifiez le nom, le nom d’hôte, l’architecture et la version d’UAVcast, pour être certain d’appairer le bon drone.
5. Étape **Connexion VPN** : cochez **Activer le VPN pour ce drone** si les stations au sol doivent joindre le drone par le VPN de l’organisation. Si le drone utilise déjà Tailscale, **Remplacer le VPN existant par le réseau Fleet Manager** le fait passer sur le réseau de l’organisation.
6. Sélectionnez **Terminer l’appairage**. Dans UAVcast-Pro, **Connexion à la flotte** passe à **Connecté**.

![Assistant d’appairage de Fleet Manager à l’étape Confirmer l’appareil, affichant le nom du UAV, le nom d’hôte, l’architecture et la version d’UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotte → Appairer un appareil, étape Confirmer l’appareil.*

Erreurs et leur signification : [Code d’appairage invalide ou expiré](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/). L’assistant complet est décrit dans [Appairer votre premier UAV](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/).

## 5. Vérifier la flotte

Ouvrez **Flotte**. Chaque drone doit apparaître en ligne. Sur **Carte de la flotte**, chaque drone s’affiche à sa position GPS dès que son contrôleur de vol a obtenu un fix. Un drone qui affiche **Hors ligne** n’a pas envoyé de données depuis 20 secondes : voir [Drone hors ligne dans Fleet Manager](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/).

## 6. Connecter les stations au sol

1. Allez dans **Réseau** et appuyez sur **Activer le réseau VPN** si le VPN de l’organisation n’est pas encore activé.
2. Appuyez sur **Connecter un appareil**, choisissez **Station de contrôle au sol (GCS)** et copiez la **Commande de connexion GCS**. Exécutez-la dans un terminal **sur l’ordinateur de la station au sol**, avec Tailscale installé. Ne la collez pas dans UAVcast-Pro.
3. L’ordinateur apparaît sous **Stations sol** dès qu’il est connecté.
4. Sous **Affectations des flux**, appuyez sur **Ajouter une affectation de flux** et reliez chaque drone à la station au sol qui doit le recevoir. Le drone doit être en ligne, car Fleet Manager lui envoie la destination.
5. Chaque affectation dispose de son propre bloc de ports sur cette station au sol : le premier drone utilise les valeurs par défaut, 5600 (vidéo) et 14550 (télémétrie), et chaque drone suivant obtient le bloc libre suivant. Configurez le logiciel de la station au sol avec les ports affichés sur chaque affectation.

![Page Réseau de Fleet Manager, avec des affectations de flux reliant plusieurs drones à une même station au sol, avec des ports attribués automatiquement](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Réseau → Affectations des flux : chaque affectation indique sa station au sol et ses ports vidéo et télémétrie.*

Détails : [Connecter une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/) et [Affectations des flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/).

> **Double flux et audio**
>
> Chaque affectation dispose de son propre bloc de ports sur la station au sol, avec de la place pour la seconde caméra du drone et l’audio après son port vidéo, afin que plusieurs drones puissent partager une même station au sol.

## 7. Au quotidien

- **Réappairage requis** : lorsque Fleet Manager affiche ce badge, réappairez le drone une fois depuis UAVcast-Pro. Il conserve son nom et son historique. Voir [Retirer ou transférer un UAV](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/).
- **Remplacer la carte SD ou la carte électronique d’un drone** ne libère pas d’emplacement à lui seul : désenregistrez l’ancien appareil sous **Application → Gestion des licences → Appareils activés** sur n’importe quel drone qui utilise la même licence, puis appairez le nouveau.
- **Intervention à distance sur un drone** : la page de détails de l’UAV dans Fleet Manager propose un terminal, des journaux et des actions comme le redémarrage. Voir [Détails de l’UAV](https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/fr/guides/fleet-onboarding/
