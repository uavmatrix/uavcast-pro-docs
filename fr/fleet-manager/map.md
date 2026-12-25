# Carte en direct

> Suivez chaque drone de votre flotte sur une seule carte en direct : anneaux d’état, lignes de cap, traces de 5 minutes, mode suivi et calques d’espace aérien OpenAIP.

La **Carte de la flotte** (barre latérale **Vue d’ensemble → Carte de la flotte**) affiche tous les drones de l’organisation sélectionnée sur une seule carte, mise à jour en direct à mesure que la télémétrie arrive. Elle est conçue pour une salle de contrôle : laissez-la ouverte et vous voyez d’un coup d’œil quels aéronefs sont en l’air, vers où ils se dirigent et lesquels demandent votre attention.

![Carte de la flotte avec de nombreux marqueurs de drones colorés, lignes de cap et traces de vol sur une région](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Carte de la flotte en style Sombre au-dessus du port de Rotterdam : chaque drone dans sa couleur avec sa ligne de cap et sa trace, et marqueurs gris hors ligne étiquetés avec le temps écoulé depuis leur dernière activité.*

## Lire un marqueur

Chaque drone est dessiné dans sa propre couleur, avec une icône selon son type de véhicule : quadrirotor, hexarotor, avion, VTOL, rover, bateau ou sous-marin. Des anneaux et des badges autour du marqueur signalent les problèmes :

| Sur le marqueur | Signification |
| --- | --- |
| Couleur propre du drone, sans anneau | En ligne et en bon état. |
| Marqueur gris, anneau gris en pointillés et badge horloge | **Hors ligne** : aucune donnée reçue depuis 20 secondes. |
| Anneau orange avec badge **!** | **PAS DE MAVLINK** : UAVcast-Pro est en ligne, mais n’a reçu aucune télémétrie du contrôleur de vol depuis 10 secondes. Vérifiez la connexion au contrôleur de vol. |
| Anneau rouge en pointillés | **GPS perdu** : aucun satellite ou aucune fixation. |
| Anneau jaune en pointillés | **GPS faible** : moins de 6 satellites ou une fixation 2D seulement. |
| Marqueur **D** | La position de départ du drone, définie à l’armement. Survolez-le pour voir son altitude (AMSL). |

L’état armé ou désarmé n’est pas indiqué par le marqueur lui-même. Ouvrez la fenêtre, ou utilisez le [panneau de contrôle](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-control/), pour voir **Armé**.

L’étiquette à côté du marqueur affiche `Name • FLIGHTMODE`, avec **PAS DE MAVLINK**, **PAS DE GPS** ou **GPS FAIBLE** ajouté lorsqu’ils s’appliquent, ou `Name • OFFLINE • 5 mins ago` pour un drone hors ligne.

### Ligne de cap et trace

- La **ligne de cap** est un trait en pointillés de la couleur du drone, qui indique où pointe le nez. Elle est masquée lorsque le drone est hors ligne.
- La **trace de vol** montre les **5 dernières minutes** du parcours, sous forme de trait en pointillés de la couleur du drone (gris lorsqu’il est hors ligne). Un nouveau point est ajouté environ tous les 11 m de déplacement.

## Fenêtre du drone

Sélectionnez un marqueur pour ouvrir sa fenêtre : nom, organisation et état, puis **Batterie**, **Altitude**, **Mode**, **Armé**, **GPS** (satellites et type de fixation : No Fix, 2D, 3D, DGPS ou RTK), **Signal** et, hors ligne, **Dernière activité**. Le dernier message d’état du contrôleur de vol s’affiche aussi, souvent le moyen le plus rapide de lire un échec de pré-armement.

**Signal** correspond au temps aller-retour entre Fleet Manager et le drone, mesuré toutes les 10 secondes : excellent sous 100 ms, bon sous 300 ms, moyen sous 600 ms, mauvais au-delà ou après trois pings sans réponse.

![Fenêtre d’un drone sur la carte avec les lignes Batterie, Altitude, Mode, Armé, GPS et Signal et les boutons Suivre, Historique et Commandes](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Fenêtre d’un drone de relevé armé en AUTO : Batterie 71 %, Altitude 85.5 m, GPS 20 sats (3D), Signal 61 ms (Excellent), avec Suivre, Historique et Commandes.*

Trois boutons :

- **Suivre** garde le drone dans le champ de vue. Voir ci-dessous.
- **Historique** ouvre l’[historique des vols](https://docs.uavmatrix.com/fr/fleet-manager/map/flight-history/) de ce drone.
- **Commandes** ouvre le [Panneau de contrôle du drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-control/).

## Suivre un drone

Sélectionnez **Suivre** dans la fenêtre. La carte zoome (au moins au niveau 14) et se centre sur le drone, puis ne se déplace que lorsque le drone approche du bord de l’écran, pour que la carte ne tremble pas. Une bannière **Suivi de *nom*** apparaît ; sélectionnez son **X**, ou **Ne plus suivre**, pour arrêter. Ouvrir **Historique** arrête aussi le suivi.

![Carte suivant un drone avec la bannière Suivi en haut](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Mode suivi sur un avion à voilure fixe qui cartographie un corridor, avec la bannière Suivi et la trace derrière lui.*

## Drones sans GPS

Les drones en ligne mais sans position encore connue sont listés dans une boîte **drones sans GPS** sur la carte. Sélectionnez-en un pour ouvrir son panneau de contrôle. Le compteur **n drones sur la carte** indique combien sont affichés.

## Paramètres de la carte

Sélectionnez le bouton en forme d’engrenage en haut à droite pour ouvrir **Paramètres de la carte**. Vos choix sont enregistrés dans ce navigateur.

| Section | Option | Par défaut |
| --- | --- | --- |
| **Calques** | **Calques d’espace aérien** : espaces aériens réglementés, aéroports, héliports | Désactivé |
| **Filtre des drones** | **Tous les drones**, **En ligne uniquement** ou **Hors ligne uniquement** | Tous les drones |
| **Options des marqueurs** | **Ligne de cap** | Activé |
|  | **Infobulle du marqueur** : nom affiché sur les marqueurs | Activé |
|  | **Toujours visible** : affiche l’étiquette en permanence au lieu du survol | Activé |
|  | **Trace de vol** : tracé de vol récent (5 dernières min) | Activé |
| **Style de carte** | **Satellite**, **Clair** ou **Sombre** | Sombre |

![Panneau Paramètres de la carte avec calques, filtre des drones, options des marqueurs et style de carte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panneau Paramètres de la carte avec Calques d’espace aérien activé, Filtre des drones sur En ligne uniquement et Style de carte Satellite.*

> **Pour une carte chargée**
>
> Avec 20 drones ou plus dans une même zone, désactivez **Toujours visible** pour que les étiquettes n’apparaissent qu’au survol, et utilisez **En ligne uniquement** pour masquer les aéronefs garés.

## Calques d’espace aérien

**Calques d’espace aérien** affiche les espaces aériens réglementés, les aéroports et les héliports issus d’OpenAIP par-dessus la carte. Le calque apparaît à partir du niveau de zoom 7 ou plus. C’est un calque unique ; vous ne pouvez pas activer ou désactiver les catégories séparément.

> **Ne remplace pas les vérifications officielles de l’espace aérien**
>
> Le calque d’espace aérien sert à la connaissance de la situation. Consultez les NOTAM et votre carte nationale des drones ou votre service UTM avant chaque vol.

Source: https://docs.uavmatrix.com/fr/fleet-manager/map/
