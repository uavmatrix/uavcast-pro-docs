# Flux de données

> Créez des tableaux de bord Flux de données dans UAVcast-Pro avec courbes, jauges et tuiles pour tout champ MAVLink ou toute valeur de capteur NAMED_VALUE_FLOAT, avec seuils, historique et import ou export JSON.

Flux de données vous permet de créer vos propres tableaux de bord de télémétrie en direct. Ajoutez des tuiles numériques, des courbes, des jauges, des barres et des voyants d’état, et liez chacun à n’importe quelle valeur MAVLink envoyée par le contrôleur de vol, ou à tout signal `NAMED_VALUE_FLOAT` d’un capteur ou d’un [injecteur](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/injectors/). Les tableaux de bord sont stockés sur le drone : tous ceux qui ouvrent l’interface web voient donc les mêmes. Ouvrez **Flux de données** dans la barre latérale.

Usages typiques : un écran pour l’opérateur de charge utile avec les relevés des capteurs, un panneau de liaison LTE avec RSRP et SINR, ou un tableau batterie et alimentation pour les longs vols.

![Page Flux de données avec Aucun tableau de bord pour l’instant et le bouton Créer un tableau de bord](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Flux de données avant le premier tableau de bord : Créer un tableau de bord permet d’en créer un.*

## Créer un tableau de bord

1. Sélectionnez **Créer un tableau de bord** (ou **Nouveau tableau de bord** si vous en avez déjà un), donnez-lui un **Nom** et sélectionnez **Créer**.
2. Sélectionnez **Modifier** pour passer en mode édition, puis **Ajouter un widget** et choisissez un type.
3. Dans l’onglet **Source**, recherchez un signal et sélectionnez-le. Un point vert signifie que des échantillons arrivent.
4. Réglez le titre, les unités et les décimales dans **Affichage**, les limites et les seuils de couleur dans **Plage**, et les options de graphique dans **Graphique**. Sélectionnez **Enregistrer**.
5. Déplacez et redimensionnez les widgets, puis sélectionnez **Terminé**.

Seuls les administrateurs peuvent créer et modifier les tableaux de bord. Les utilisateurs en lecture seule peuvent les consulter.

## Types de widgets

| Type | Affiche |
| --- | --- |
| **Tuile numérique** | La valeur actuelle, en gros, avec préfixe et suffixe facultatifs. |
| **Sparkline** | Une petite courbe de tendance sous la valeur. |
| **Graphique linéaire** | Un ou plusieurs signaux sur une fenêtre de temps. |
| **Jauge** | La valeur sur une échelle ronde, avec des seuils colorés. |
| **Indicateur à barre** | La valeur sous forme de barre entre le minimum et le maximum. |
| **État** | Un état coloré selon les seuils, par exemple OK / avertissement / alarme. |
| **Tableau de valeurs nommées** | Chaque signal `NAMED_VALUE_FLOAT` avec **Valeur**, **Âge** et **Src**. **Filtrer** accepte une sous-chaîne ou un `*.glob`. |

Un widget affiche **Obsolète** quand aucun échantillon n’est arrivé depuis 5 secondes, et *Aucun échantillon pour le moment* quand le signal n’a encore jamais été reçu.

## Signaux

- **Champs MAVLink** : chaque champ numérique envoyé par le contrôleur de vol (attitude, VFR HUD, batterie, GPS, position de départ, RTK, failsafe, heartbeat et valeurs d’état) apparaît automatiquement, avec des noms conviviaux et les unités lorsqu’elles sont connues.
- **Valeurs nommées** : signaux `NAMED_VALUE_FLOAT`, affichés sous la forme `NAME@sysid:compid`, par exemple `LTE_RSRP@1:194`.

Vous pouvez saisir un signal qui n’envoie pas encore de données, puis appuyer sur Entrée pour l’ajouter, afin de construire le tableau avant de câbler le capteur. Utilisez l’icône en forme de crayon sur une source sélectionnée pour lui donner un nom d’affichage.

## Options de graphique

| Option | Valeurs |
| --- | --- |
| **Fenêtre** | **1 min**, **5 min**, **15 min**, **1 heure** ou **Personnalisée (secondes)** |
| **Courbe** | **Linéaire**, **Lissée (monotone)**, **Par paliers**, **Palier avant**, **Palier après** ou **Spline de base** |
| Autre | **Afficher la légende**, **Afficher la grille**, **Épaisseur de ligne**, **Remplissage de la zone**, **Afficher les points de données**, **Lignes de référence des seuils**, **Libellé de l'axe Y** |

## Historique

UAVcast-Pro garde un court historique de chaque signal sur le drone (jusqu’à 3600 échantillons par signal, soit environ une heure à 1 Hz). Les graphiques sont donc remplis dès que vous ouvrez un tableau de bord, même après un rafraîchissement de la page.

## Partager les tableaux de bord

- **Exporter en JSON** copie le tableau de bord dans le presse-papiers.
- **Importer en JSON** crée un tableau de bord à partir du JSON collé. Utilisez-le pour copier un tableau sur un autre drone.
- **Dupliquer** et **Renommer** se trouvent dans la barre d’outils ; **Supprimer** supprime un tableau de bord et ses widgets.
- **Plein écran** masque le reste de l’interface, pour un écran dédié.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/data-streams/
