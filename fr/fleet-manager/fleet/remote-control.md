# Commande à distance

> Changez les modes de vol, armez ou désarmez, lancez des missions et démarrez une calibration pré-vol depuis le panneau de contrôle du drone de Fleet Manager, avec des contrôles de sécurité.

Le **Panneau de contrôle du drone** envoie des commandes au contrôleur de vol via UAVcast-Pro, par la connexion chiffrée de Fleet Manager. Il fonctionne sur toute liaison Internet dont dispose le drone, y compris la 4G, et n’a besoin d’aucun VPN.

Ouvrez-le avec **Opérations** sur une carte de la [flotte](https://docs.uavmatrix.com/fr/fleet-manager/fleet/), ou avec **Commandes** dans la fenêtre du drone sur la [carte de la flotte](https://docs.uavmatrix.com/fr/fleet-manager/map/). Sur la carte, le panneau comporte aussi les onglets **Terminal** et **Journaux**.

![Panneau de contrôle du drone avec les colonnes Mode de vol, Mission et Actions pour un quadrirotor armé](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Panneau de contrôle du drone pour un quadrirotor armé en LOITER : Mode de vol avec les boutons RTL, Circle et Loiter, Mission avec un relevé de 18 waypoints sélectionné, et Actions avec Armer et Désarmer.*

Seuls les **propriétaires** et les **administrateurs** peuvent envoyer des commandes. Voir [Rôles et permissions](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/).

> **Les commandes à distance déplacent de vrais aéronefs**
>
> Une commande envoyée depuis Fleet Manager agit sur l’aéronef comme si elle venait d’une station sol. Gardez toujours un pilote aux commandes de chaque vol, avec une station sol ou une radiocommande, respectez les règles locales pour les opérations à distance et en BVLOS, et considérez Fleet Manager comme un outil de supervision et de répartition, et non comme votre seule liaison.

## En-tête

L’en-tête affiche l’état du drone, les indicateurs **ARMÉ** et **FAILSAFE**, un badge **Sécurité GCS**, le sélecteur de couleur sur la carte (**Changer la couleur sur la carte**, avec **Revenir à la couleur auto**) et un lien **Détails** vers la [page du drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/).

Si la sécurité GCS du contrôleur de vol est désactivée, le panneau affiche ce message : **Sécurité GCS non activée. Sans sécurité GCS, le véhicule ne revient pas au point de départ s’il perd la liaison avec la station sol.** Configurez la sécurité dans votre logiciel de station sol (paramètre ArduPilot `FS_GCS_ENABLE`) avant de voler hors vue directe.

## Mode de vol

Choisissez un mode dans la liste déroulante, ou utilisez les boutons rapides **RTL**, **Circle** et **Loiter** (**Hold** sur les rovers). Chaque changement de mode demande une confirmation, et plus le mode est dangereux, plus la vérification est stricte :

| Confirmation | Modes |
| --- | --- |
| Simple **Passer en *MODE* ?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Confirmation avec une description de l’action du mode | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Saisir le nom du mode pour confirmer | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Boîte de confirmation du changement de mode demandant de saisir LAND pour confirmer](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Confirmation pour LAND, un mode qui doit être saisi pour être confirmé.*

Les listes de modes sont celles d’ArduPilot (Copter, Plane, Rover et Sub). Sur un contrôleur de vol PX4, changez de mode depuis votre station sol.

## Mission

Lance les [missions](https://docs.uavmatrix.com/fr/fleet-manager/missions/) enregistrées dans votre organisation :

- **Sélectionner une mission** choisit une mission enregistrée. Le compteur affiche le waypoint en cours sur le total, par exemple `3/18`, ou **Aucun**.
- **Démarrer** lit d’abord la mission sur le drone et la compare à celle que vous avez sélectionnée. Si elles diffèrent, **Mission non chargée sur le drone** propose **Envoyer et démarrer**.
- **Arrêter**, **Lire** (récupère la mission depuis le drone) et **Effacer**.

Chaque action demande une confirmation.

## Actions

- **Armer** et **Désarmer**. La boîte d’armement affiche **Le drone va être armé. Vérifiez que tout le monde est à l’écart des hélices avant d’armer.** Cochez **Forcer l’armement (ignorer les contrôles pré-armement)** uniquement sur l’établi : cela ignore les contrôles qui empêchent un décollage dangereux.
- **Sélectionner une action... → Calibration pré-vol** calibre le gyroscope et met l’accéléromètre à niveau. Gardez le véhicule parfaitement immobile sur une surface plane, puis sélectionnez **Démarrer la calibration**.

![Boîte de confirmation d’armement avec l’avertissement sur les hélices et la case Forcer l’armement](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Boîte d’armement avec l’avertissement sur les hélices et la case Forcer l’armement (ignorer les contrôles pré-armement) décochée.*

L’armement, le désarmement et la calibration pré-vol nécessitent UAVcast-Pro **6.3.0_rc13** ou une version ultérieure sur le drone. Sur les versions plus anciennes, le panneau affiche **Mise à jour d’UAVcast requise**. Voir [Mise à jour](https://docs.uavmatrix.com/fr/get-started/updating/).

## Quand une commande n’aboutit pas

- Le drone doit être en ligne. Les commandes envoyées à un drone hors ligne échouent.
- Fleet Manager attend que le drone confirme chaque commande. Si le contrôleur de vol refuse, par exemple un armement alors que les contrôles pré-armement ont échoué, l’erreur apparaît dans le panneau et dans les messages d’état du drone.
- Les messages du contrôleur de vol (échecs de pré-armement, changements de mode) s’affichent dans la fenêtre du drone sur la carte et dans l’onglet [Journaux](https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/#logs).

Pour les écrans de téléphone, voir [Vue allégée](https://docs.uavmatrix.com/fr/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-control/
