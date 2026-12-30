# Missions

> Tracez des missions de waypoints sur la carte, choisissez les commandes MAVLink et les référentiels d’altitude, enregistrez les missions pour toute l’organisation et envoyez-les à n’importe quel drone en ligne.

**Missions** (dans la barre latérale, **Gestion de flotte → Missions**) est un planificateur de waypoints dans le navigateur. Les missions sont enregistrées pour l’organisation : chaque membre de l’équipe peut en charger une, et un propriétaire ou un administrateur peut l’envoyer à n’importe quel drone en ligne.

![Planificateur de missions avec un motif de relevé tracé sur une carte satellite](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Planificateur de missions en style Satellite avec une grille de relevé de 18 waypoints, Takeoff et Return to Launch, et l’en-tête indiquant 18 waypoints et la distance totale.*

Les observateurs peuvent ouvrir et consulter les missions enregistrées. Enregistrer, envoyer et supprimer exigent le rôle de propriétaire ou d’administrateur.

## Planifier une mission

1. Sélectionnez **Nouvelle** (ou **Missions → Nouvelle mission**).
2. Cliquez sur la carte pour ajouter des waypoints. Faites glisser un waypoint pour le déplacer. Pendant le placement, **WP suivant** indique la distance depuis le waypoint précédent (**Préc. :**) et depuis le départ (**Départ :**).
3. Ouvrez le panneau des waypoints (**n waypoints**) pour modifier chaque ligne : **Commande**, **Param.**, **Alt**, **Référentiel** et **Rayon**. Faites glisser les lignes pour les réordonner. La ligne **H** est la position de départ.
4. Réglez **Par défaut :** pour les nouveaux waypoints, en haut du panneau : **Alt** (50 m par défaut) et **Rayon WP** (30 m par défaut).

![Panneau des waypoints avec des colonnes pour la commande, les paramètres, les coordonnées, l’altitude, le référentiel, le rayon et la distance](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Panneau des waypoints avec un Takeoff, plusieurs lignes Waypoint, un Change Speed et un Return to Launch, Référentiel réglé sur Relatif.*

### Référentiels d’altitude

| Référentiel | L’altitude est mesurée à partir de |
| --- | --- |
| **Relatif** (par défaut) | La position de départ |
| **Absolu** | Le niveau moyen de la mer |
| **Terrain** | Le sol sous le waypoint (nécessite les données de terrain du contrôleur de vol) |

### Commandes

Le sélecteur de **Commande** est consultable et liste les commandes de mission MAVLink qu’ArduPilot comprend, regroupées ainsi :

- **Navigation :** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay et d’autres.
- **Conditions :** Delay, Change Alt, Distance, Yaw.
- **Commandes Do :** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition et d’autres.

Les commandes qui prennent des paramètres (par exemple le délai, le nombre de tours de Loiter, la vitesse ou le PWM du servo) ont des champs modifiables dans **Param.**.

Limites : altitude de 0 à 10 000 m, rayon de 1 à 1 000 m, au moins un waypoint.

## Enregistrer

Sélectionnez **Enregistrer**, saisissez un **Nom** (100 caractères maximum) et une **Description** facultative, puis confirmez avec **Enregistrer la mission**. L’en-tête affiche **Non enregistrée** tant qu’il y a des modifications ; **Mettre à jour la mission** les enregistre. Ouvrez les missions enregistrées via **Missions → Missions enregistrées**.

## Envoyer au drone

1. Enregistrez la mission. Une mission non enregistrée ne peut pas être envoyée (**Mission non enregistrée**).
2. Sélectionnez **Envoyer au drone**, choisissez le drone sous **Sélectionner un drone**, puis confirmez.
3. Attendez la confirmation. L’envoi expire au bout de 30 secondes si le drone ne répond pas.

![Boîte de dialogue Envoyer la mission au drone avec la liste des drones en ligne](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Boîte de dialogue Envoyer la mission au drone, avec les drones en ligne à choisir.*

Pour la faire voler, sélectionnez la mission dans le [panneau de contrôle](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-control/#mission) du drone, puis sélectionnez **Démarrer**. Si la mission présente sur le drone diffère de celle que vous avez sélectionnée, le panneau propose **Envoyer et démarrer**.

## Lire une mission depuis un drone

Sous **Missions → Lire depuis le drone**, choisissez un drone en ligne. Sa mission actuelle se charge dans le planificateur sous le nom **Mission de *name***. Enregistrez-la pour en garder une copie, par exemple avant de l’écraser.

> **Vérifiez la mission dans votre station sol avant le vol**
>
> Fleet Manager envoie exactement ce que vous avez planifié. Avant un vol automatique, vérifiez la mission et les failsafes du véhicule dans QGroundControl ou Mission Planner, comme vous le feriez avec tout autre outil de planification.

Source: https://docs.uavmatrix.com/fr/fleet-manager/missions/
