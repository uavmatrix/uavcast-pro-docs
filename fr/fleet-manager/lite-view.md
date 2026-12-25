# Vue allégée

> La vue allégée est l’écran de contrôle de Fleet Manager pour téléphone : liste de la flotte, batterie, GPS et altitude en direct, modes de vol, démarrage, pause et RTL des missions.

La **Vue allégée** est une version de Fleet Manager adaptée aux téléphones, pour une utilisation sur le terrain : gros boutons, l’essentiel seulement, et mises à jour en direct via les données mobiles de votre téléphone.

## Ouvrir la vue allégée

Sur votre téléphone, connectez-vous à Fleet Manager, ouvrez le menu et sélectionnez **Flotte → Vue allégée**. Vous pouvez aussi aller directement à `https://fleet-manager.uavmatrix.com/lite`. Ajoutez-la à votre écran d’accueil pour y accéder d’un seul geste.

## Liste de la flotte

La liste affiche tous les drones avec leur état et leur batterie (orange en dessous de 40 %, rouge en dessous de 20 %), un indicateur **Mises à jour en direct actives** et le compte **n en ligne / n au total**. Touchez un drone pour ouvrir son écran de contrôle.

![Liste de la flotte en vue allégée sur un téléphone, avec plusieurs drones, leur état et leur batterie](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Vue allégée sur un téléphone de 390 × 844 : liste de la flotte avec 33 en ligne / 46 au total, mode de vol et batterie de chaque drone.*

## Écran du drone

- Bannières **Véhicule armé** et **Failsafe actif**.
- Cartes **Batterie**, **GPS**, **Altitude** et **Vitesse**.
- **ID de l’appareil**, **Organisation**, **Position** et **Voir tous les détails** (ouvre la page complète du drone).

![Écran du drone en vue allégée avec la bannière armé, les cartes d’état et les boutons de contrôle](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Vue allégée d’un drone armé en AUTO : bannière Véhicule armé, cartes Batterie, GPS, Altitude et Vitesse, et commandes de mode et de mission.*

### État de sécurité

La vue allégée affiche **ARMÉ** (*Moteurs actifs : soyez prudent*) ou **DÉSARMÉ** (*Approche sans danger*), mais elle n’a pas de bouton d’armement ni de désarmement : **Par sécurité, l’armement et le désarmement doivent se faire depuis votre station de contrôle au sol (QGC, Mission Planner).**

### Mode de vol (propriétaire et administrateur)

**Accès rapide** affiche les modes que vous utilisez le plus pour ce type de véhicule, **Tous les modes** affiche la liste complète. Les modes sûrs basculent après une simple confirmation ; les modes de navigation et les modes dangereux demandent **Passer en *MODE* ?** avec une vérification plus stricte, comme dans le [panneau de contrôle](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-control/#flight-mode).

### Contrôle de mission (propriétaire et administrateur)

Pour une mission déjà présente sur le drone :

- **Démarrer** / **Reprendre**, **Pause**, **RTL** et **Arrêter**, chacun avec une confirmation. Les rovers utilisent HOLD au lieu de LOITER pour mettre en pause et arrêter.
- **Aller à un point de passage** : choisissez le numéro avec − et +, puis **Aller au WP n**. **Actuellement au point de passage n** indique la progression.
- **Actualiser la mission** recharge la mission depuis le drone.

Si le drone n’a pas de mission, vous voyez **Aucune mission chargée**. Envoyez-en une depuis [Missions](https://docs.uavmatrix.com/fr/fleet-manager/missions/) sur un ordinateur, au préalable.

Source: https://docs.uavmatrix.com/fr/fleet-manager/lite-view/
