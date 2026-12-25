# Onglet Planification de mission

> Planifiez une mission par waypoints dans l’onglet Planification de mission d’UAVcast-Pro, réglez le repère d’altitude et le rayon, enregistrez-la au format .waypoints et envoyez-la au contrôleur de vol ArduPilot.

L’onglet Planification de mission permet de planifier une mission simple par waypoints dans le navigateur, puis de l’envoyer au contrôleur de vol via UAVcast-Pro, depuis n’importe quel endroit où l’interface web est accessible. Les missions sont enregistrées dans le même format `.waypoints` (QGC WPL 110) que celui qu’utilisent Mission Planner et QGroundControl : vous pouvez donc les transférer d’un outil à l’autre. Ouvrez **Carte de vol → Planification de mission**.

![Onglet Planification de mission avec une carte satellite, un tableau de waypoints vide et les boutons Enregistrer, Charger, Envoyer, Lire et Effacer](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Carte de vol → Planification de mission avant l’ajout de tout waypoint. Cliquez sur la carte pour en ajouter un.*

## Planifier une mission

1. Cliquez sur la carte à l’endroit du premier waypoint. La première fois, **Définir les valeurs par défaut** demande l’**Altitude par défaut (mètres)**, le **Rayon des points de passage (mètres)** et le **Repère d'altitude**. Sélectionnez **Continuer**.
2. Continuez à cliquer pour ajouter des waypoints. Faites glisser un marqueur pour le déplacer.
3. Ajustez chaque waypoint dans le tableau : **Alt (m)**, **Repère** et **Rayon (m)**. Supprimez un waypoint dans la colonne **Action**.
4. Vérifiez **Points de passage** et **Distance** pour le trajet total.

| Valeur par défaut | Valeur | Options |
| --- | --- | --- |
| **Altitude par défaut (mètres)** | `100` | toute valeur |
| **Rayon des points de passage (mètres)** | `30` | toute valeur |
| **Repère d'altitude** | **Relatif** | **Relatif** (au-dessus du départ), **Absolu** (au-dessus du niveau moyen de la mer), **Terrain** (au-dessus du sol, nécessite les données de terrain sur le contrôleur de vol) |

Dans le tableau, les repères sont abrégés en **Rel**, **Abs** et **Ter**. Les waypoints sont envoyés sous la forme `MAV_CMD_NAV_WAYPOINT`.

## Envoyer au contrôleur de vol

1. Sous **Contrôleur de vol**, sélectionnez **Envoyer**.
2. Confirmez avec **Envoyer la mission**. La boîte de dialogue avertit qu’elle remplace la mission du contrôleur de vol.
3. Vous voyez *Mission envoyée au contrôleur de vol*.

- **Lire** télécharge dans le planificateur la mission présente sur le contrôleur de vol.
- **Effacer** supprime les waypoints du planificateur.

Pour voler la mission, utilisez **Départ** dans l’onglet **Actions** de la carte de vol, ou passez en AUTO depuis votre radiocommande ou votre station au sol.

## Enregistrer et charger des fichiers

Sous **Fichiers** :

- **Enregistrer** télécharge la mission sous le nom `mission.waypoints`.
- **Charger** ouvre un fichier `.waypoints` ou `.txt` au format QGC WPL, par exemple un fichier enregistré depuis Mission Planner.

## Limites

Ce planificateur gère uniquement les waypoints simples. **Charger** conserve la position, l’altitude, le repère et le rayon de chaque ligne, mais transforme chaque ligne en waypoint simple : les commandes de décollage, d’atterrissage, de Loiter et DO (déclenchement de caméra, servo) ne sont pas conservées, et une commande sans position devient un waypoint en 0, 0. Pour les commandes de décollage et d’atterrissage, les commandes DO, les grilles de relevé, les géofences et les points de ralliement, planifiez et envoyez directement depuis Mission Planner ou QGroundControl.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/mission-planner/
