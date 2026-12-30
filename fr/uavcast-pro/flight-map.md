# Carte de vol

> Suivez votre drone en direct sur la carte de vol UAVcast-Pro avec un HUD de cockpit, des fenêtres vidéo, l’armement et le désarmement, les modes de vol, RTL, Loiter, le failsafe GCS et les messages du contrôleur de vol.

La carte de vol est une station au sol accessible depuis le navigateur, intégrée à UAVcast-Pro. Elle affiche le drone sur une carte avec sa traînée, la mission active et la position de départ, un HUD de cockpit, la vidéo en direct et les messages du contrôleur de vol. Vous pouvez armer et désarmer, changer de mode de vol, lancer une mission et déclencher RTL ou Loiter, le tout derrière des fenêtres de confirmation. Ouvrez **Carte de vol → Vue carte**.

Elle sert à surveiller le drone et à envoyer des commandes simples depuis n’importe quel téléphone, tablette ou ordinateur portable. Pour la planification complète des missions et le travail sur les paramètres, continuez à utiliser Mission Planner ou QGroundControl en parallèle.

![Carte de vol avec la carte, le HUD de cockpit à droite et l’onglet État avec les cartes Liaison, batterie, contrôleur de vol, télémétrie, GPS et attitude](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Carte de vol → Vue carte sur une unité de banc sans fix GPS : la carte n’affiche donc aucune position du drone.*

## Disposition

- **Carte** (à gauche) : le drone avec son cap, sa traînée, le repère de départ et la mission. **Sats** indique le nombre de satellites ; **Panoramique automatique** garde le drone au centre. Changez de couche avec le bouton de couches (**Plan des rues**, **Satellite** et d’autres). Si le drone n’a pas de fix, vous voyez **Pas de verrouillage GPS** : *At least 4 satellites required*.
- **Barre supérieure** : les boutons d’**Enregistrement** (**Télémétrie**, **CAM 1**, **CAM 2**), l’espace libre pour l’enregistrement, la fréquence de mise à jour de la télémétrie (de **1 Hz** à **10 Hz**), le débit de données actuel et un bouton qui ouvre la carte dans sa propre fenêtre.
- **Cockpit** (à droite) : un HUD d’attitude avec les bandes de vitesse et d’altitude, le mode de vol actuel, l’état d’armement, la tension de la batterie et le dernier message de pré-armement.
- **Onglets latéraux** : **État**, **Jauge**, **Actions**, **Messages** et **Enregistrements**. Faites glisser le bord du panneau pour le redimensionner ; double-cliquez sur la poignée pour le réinitialiser.
- **Fenêtres vidéo** : une par flux caméra actif. Faites-les glisser, agrandissez-les, réduisez-les ou masquez-les ; les fenêtres masquées se rangent en onglets en bas de la carte.

La barre supérieure, présente sur toutes les pages, affiche aussi **FC connecté**, **Armé**/**Désarmé**, le type de véhicule, le mode de vol, et **Failsafe GCS activé** ou **Failsafe GCS désactivé**.

## Armer et désarmer

1. Ouvrez l’onglet **Actions**, ou utilisez la commande d’armement sous le cockpit.
2. Sélectionnez **Armer**. La boîte de dialogue avertit : *Les hélices peuvent se mettre à tourner. Assurez-vous que personne ne se trouve près du drone et que la zone autour est dégagée.*
3. Confirmez avec **Armer**.

Ce sont toujours les vérifications de pré-armement du contrôleur de vol qui décident. S’il refuse, vous voyez *Le drone a refusé l'armement. Vérifiez le message PreArm à l'écran.* La raison s’affiche sous le cockpit et dans **Messages**.

**Désarmer** arrête les moteurs immédiatement. Le contrôleur de vol le refuse tant que le drone vole.

## Changer de mode de vol

Choisissez un mode dans le sélecteur de mode de vol. La liste correspond au type de véhicule (Copter, Plane, Rover, Sub) et se répartit en **Modes sécurisés** (maintien de position et stabilisation), **Navigation** (modes autonomes) et **Avancés** (modes manuel et d’urgence). Les modes plus risqués sont marqués d’une icône d’avertissement et demandent une confirmation avant l’envoi de la commande.

## Onglet Actions

| Groupe | Boutons | Ce qui se passe |
| --- | --- | --- |
| **Mission** | **Lire**, **Masquer**, **Départ**, **Effacer** | **Lire** charge la mission depuis le contrôleur de vol sur la carte. **Départ** la lance (après confirmation). **Effacer** supprime la mission du contrôleur de vol et attend sa confirmation. |
| **Modes** | **Loiter illimité**, **RTL** | Changements de mode rapides. |
| **Pré-vol** | **Calibration pré-vol**, **Charger la mission**, **Effacer la mission** | La calibration lance la calibration au sol du contrôleur de vol (gyroscope, baromètre). Uniquement au sol. |
| **Commandes d’urgence** | **Retour au point de départ**, **Loiter illimité** | Derrière une confirmation. RTL ramène le drone, qui atterrit ou reste en loiter selon les réglages du contrôleur de vol. Loiter illimité fait décrire des cercles au drone à sa position actuelle. |
| **Sécurité** | interrupteur **Failsafe GCS** | Écrit `FS_GCS_ENABLE` (Copter) et `FS_GCS_ENABL` (Plane) sur le contrôleur de vol. |

> **Activez le failsafe GCS pour les vols en 4G/LTE**
>
> Le failsafe GCS se déclenche lorsque le contrôleur de vol ne reçoit plus les heartbeats MAVLink d’une station au sol. Sur 4G/LTE, la liaison peut être coupée à tout moment. Configurez ce que fait le failsafe (action `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`) dans votre station au sol avant de vous y fier.

Les utilisateurs en lecture seule voient l’onglet Actions mais ne peuvent pas l’utiliser (*Les utilisateurs en lecture seule ne peuvent pas commander le drone*).

## Messages

**Messages** liste chaque message texte du contrôleur de vol. Les **Alertes actives** affichent séparément les problèmes en cours (par exemple les échecs de pré-armement), du **Journal des messages**. Activez **Problèmes uniquement** pour masquer les messages courants, et **Vider le journal** pour repartir de zéro. L’onglet affiche une pastille avec le nombre d’alertes actives.

## Onglets État et Jauge

- **État** : cartes **LIAISON** (perte de paquets, connecté), **CONTRÔLEUR DE VOL** (armé, mode, véhicule), débit de données de la télémétrie, position, **GPS** (verrouillage, satellites, **ALTITUDE (AGL)**, **ALTITUDE (AMSL)**) et **BATTERIE**.
- **Jauge** : instruments ronds pour les mêmes données.

AGL est la hauteur au-dessus du point de décollage ; AMSL est l’altitude au-dessus du niveau moyen de la mer.

## Réglages de la carte

| Réglage | Effet |
| --- | --- |
| **Panoramique automatique** | Garde le drone au centre de la carte. |
| **Afficher le cap de l’aéronef** | Trace une ligne de cap depuis le drone. |
| **Longueur de la traînée** | Nombre de points conservés dans la traînée de vol. |
| **Couleur de la traînée** | Couleur de la traînée. **Effacer la trajectoire** la supprime. |
| **Afficher la distance au départ** | Affiche la distance jusqu’au repère de départ. |
| **Rétablir les valeurs par défaut** | Restaure tous les réglages de la carte. |

## Fenêtres détachées

- **Fenêtre de la carte de vol** : le bouton à droite de la barre supérieure ouvre la carte seule dans une nouvelle fenêtre (`/flightmapwindow`), dimensionnée pour un second écran.
- **Fenêtre du HUD** : depuis le cockpit, ouvrez le HUD dans sa propre fenêtre (`/hud`).

![HUD de cockpit avec indicateur d’attitude, bandes de vitesse et d’altitude, cap et mode de vol](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Le HUD de cockpit sur /hud. L’horizon est à l’envers ici, car le contrôleur de vol de cette unité de banc est monté à l’envers.*

## Fréquence de mise à jour de la télémétrie

Le sélecteur de fréquence de la barre supérieure (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) règle la fréquence à laquelle UAVcast-Pro envoie la télémétrie au navigateur. Il ne change pas ce que reçoivent vos stations au sol. Sur une connexion lente à l’interface web, choisissez une fréquence basse.

## Voir aussi

- [Onglet Planification de mission](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/mission-planner/)
- [Radio (canaux RC)](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/radio/)
- [Inspecteur MAVLink](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/inspector/)
- [Analyse de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/flight-analytics/)
- [Enregistrements et analyse de vol](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/
