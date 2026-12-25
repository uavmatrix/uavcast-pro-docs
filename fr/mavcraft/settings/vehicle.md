# Véhicule, Sorties et Pré-vol

> Armez, décollez, changez le mode de vol et contrôlez l’état du véhicule dans MavCraft GCS. Déplacez les servos et les relais, lancez les fonctions AUX de la radio, et réglez la liste de contrôle avant vol.

Ces trois onglets sur le bord droit concernent le véhicule devant vous.

## Actions

![La section Actions du panneau Véhicule : Glisser pour armer, Armer et décoller 10 m, Armer et lancer la mission, RTL, Atterrir, Altitude de décollage 10 m, et Vitesse sol avec un bouton Définir](https://docs.uavmatrix.com/fr/img/mavcraft/settings/vehicle-actions.webp)

- **Glisser pour armer :** faites glisser la poignée jusqu’au bout. Glissez à nouveau pour désarmer.
- **Armer et décoller :** arme le véhicule et le fait monter à l’**Altitude de décollage** que vous réglez sous les boutons.
- **Armer et lancer la mission :** vole la mission qui se trouve sur le véhicule.
- **RTL** revient au point de départ. **Atterrir** pose le véhicule là où il se trouve.
- **Vitesse sol :** modifie la vitesse en vol.

> **danger**
>
> Les moteurs peuvent démarrer dès que le véhicule est armé. Tenez les personnes à l’écart des hélices, et retirez les hélices quand vous testez sur un établi.

## Modes de vol

![La section Modes de vol avec un bouton par mode, comme Stabilize, Guided, Loiter et RTL](https://docs.uavmatrix.com/fr/img/mavcraft/settings/vehicle-modes.webp)

Cliquez sur un mode pour y passer. La liste affiche les modes que ce véhicule possède. Pendant que le véhicule est armé, MavCraft vous demande confirmation avant de passer à un mode qui nécessite les manches du pilote.

## État de santé

![La section État de santé : RC OK, variance EKF 0.10, vibrations, charge CPU et qualité de la liaison, avec les bonnes valeurs en vert](https://docs.uavmatrix.com/fr/img/mavcraft/settings/vehicle-health.webp)

- **Variance EKF :** à quel point l’autopilote est sûr de sa position. Le vert est bon. ArduPilot avertit à 0.8.
- **Vibrations :** sur les trois axes, en m/s². Restez en dessous de 30.
- **Charge CPU** du contrôleur de vol.
- **Liaison :** messages par seconde, et combien ont été perdus.

## Configuration et calibration

![La section Configuration et calibration avec des boutons pour chaque page de configuration, et Redémarrer le véhicule](https://docs.uavmatrix.com/fr/img/mavcraft/settings/vehicle-setup.webp)

Chaque bouton ouvre une page de **Configuration**, comme le cadre, la boussole, la radio ou le test moteur. **Redémarrer le véhicule** redémarre le contrôleur de vol. Cela ne fonctionne que lorsque le véhicule est désarmé.

## Sorties

L’onglet **Sorties** déplace les servos et commute les relais à la main, pour une pince, une lumière ou un déclencheur de caméra.

> **attention**
>
> Les sorties qui pilotent des moteurs ou des gouvernes peuvent faire bouger le véhicule. MavCraft les masque jusqu’à ce que vous cliquiez sur **+4 sorties moteur**, et demande confirmation avant d’envoyer quoi que ce soit vers elles ou pendant que le véhicule est armé. Retirez les hélices avant de tester.

### Sorties servo

![La section Sorties servo : une ligne par sortie avec les boutons Bas, Milieu, Haut et Bascule. La sortie 9 s’appelle Pince et la sortie 10 Lumières](https://docs.uavmatrix.com/fr/img/mavcraft/settings/outputs-servos.webp)

- **Bas**, **Milieu** et **Haut** envoient cette valeur PWM. **Bascule** passe à Bas ou à Haut, selon celui qui est le plus éloigné.
- Cliquez sur le crayon pour **nommer une sortie** et régler ses valeurs Bas et Haut. Elles commencent à 1100 et 1900 µs, et sont enregistrées pour ce véhicule.
- ArduPilot ne vous laisse déplacer que les sorties non affectées, en passthrough RC, pince ou pulvérisateur. Les autres sont marquées **en service**.

### Relais

![La section Relais avec un relais nommé Projecteur et les boutons Arrêt, Marche et Bascule](https://docs.uavmatrix.com/fr/img/mavcraft/settings/outputs-relays.webp)

Une ligne pour chaque relais configuré sur le véhicule. Cliquez sur le crayon pour les nommer.

Aucun relais dans la liste ? Réglez la fonction et la broche d’un relais dans Param., par exemple :

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Fonctions AUX

![La section Fonctions AUX avec des lignes pour Déclencheur caméra, Pince, Activation géofence et Relais2 Marche/Arrêt, chacune avec Bas, Milieu et Haut](https://docs.uavmatrix.com/fr/img/mavcraft/settings/outputs-aux.webp)

Lance une des fonctions AUX RC d’ArduPilot sans interrupteur sur la radiocommande. Choisissez une fonction dans la liste, puis cliquez sur **Bas**, **Milieu** ou **Haut** comme si vous aviez bougé l’interrupteur. Cliquez sur **+** pour ajouter une ligne. Les lignes sont enregistrées pour ce véhicule.

### Sorties PX4

![La section Actionneurs Offboard sur un véhicule PX4 : Actionneur 1 sur MAIN 5 et Actionneur 2 sur MAIN 6, avec Bas, Milieu et Haut](https://docs.uavmatrix.com/fr/img/mavcraft/settings/px4-actuators.webp)

Sur PX4, vous pouvez déplacer les sorties réglées sur **Offboard Actuator Set 1** à **6**. Réglez d’abord cette fonction sous **Configuration › Actionneurs**. **Sorties en direct** affiche la valeur de chaque sortie à cet instant.

## Pré-vol

L’onglet **Pré-vol** affiche votre liste de contrôle, avec une liste séparée pour les copters, les avions, les VTOL et les rovers. MavCraft choisit la liste qui correspond au véhicule connecté. Le compteur en haut indique combien d’éléments ont réussi.

### Contrôles de l’autopilote

![La section Contrôles de l’autopilote : Impossible d’armer, avec Boussole non calibrée en rouge et un lien Corriger](https://docs.uavmatrix.com/fr/img/mavcraft/settings/preflight-autopilot.webp)

Ce que dit l’autopilote lui-même au sujet de l’armement. S’il ne peut pas armer, chaque raison est listée ici, et **Corriger** ouvre la page où vous pouvez la résoudre.

### Contrôles automatiques

![La section Automatique : fix GPS, satellites, batterie, EKF et autres contrôles avec un point vert, jaune ou rouge, la valeur actuelle et la limite](https://docs.uavmatrix.com/fr/img/mavcraft/settings/preflight-automatic.webp)

MavCraft les lit sur le véhicule. Vert signifie réussi, rouge non réussi, et jaune signifie qu’il n’y a pas encore d’information. Le nombre gris à droite est la limite. Cliquez sur le crayon en haut du panneau pour modifier les limites, ou pour ajouter et retirer des contrôles.

### Contrôles manuels

![La section Manuel : une liste de cases à cocher, comme Hélices fixées et intactes, et Batterie sanglée](https://docs.uavmatrix.com/fr/img/mavcraft/settings/preflight-manual.webp)

Ce que vous seul pouvez voir. Cochez-les au fur et à mesure que vous faites le tour du véhicule. Les coches sont effacées après chaque vol. Utilisez le crayon pour écrire vos propres éléments.

### Options

![La section Options avec Avertir à l'armement activé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/preflight-options.webp)

**Avertir à l'armement** demande d’abord si vous faites glisser pour armer alors que des éléments restent ouverts. Cela ne bloque jamais l’armement.

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/vehicle/
