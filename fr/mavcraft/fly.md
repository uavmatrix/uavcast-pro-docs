# Vue Vol

> Utilisez la vue Vol de MavCraft GCS : le HUD et ses options, l’éditeur de disposition du HUD, les menus clic droit sur la carte et sur un véhicule, et les lignes de direction, étiquettes et espace aérien de la carte.

La vue Vol sert à suivre et à commander un véhicule. La carte occupe tout l’écran. Le HUD se trouve dans un panneau en haut à gauche, et le bandeau des messages longe le bas. La barre supérieure affiche le nom du véhicule, son firmware, son état d’armement, son mode de vol, son fix GPS, sa batterie et la liaison.

![La vue Vol avec un multirotor connecté : HUD en haut à gauche, carte, bandeau de télémétrie en bas à gauche et onglets des panneaux à droite](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Barre de gauche :** passez entre Vol, Plan, Configuration, Paramètres et Outils. Journaux, Application et Aide se trouvent en bas.
- **Barre de droite :** ouvre les panneaux de réglages du véhicule. Voir [Panneaux de réglages](https://docs.uavmatrix.com/fr/mavcraft/settings/).
- **Bandeau de télémétrie :** altitude, vitesse sol, vitesse de montée, cap, distance au départ, point de passage, gaz et intensité. Désactivez-le dans **Carte › Bandeau de télémétrie** si vous voulez une carte plus lisible.
- **Commandes de vol** et **Gadget** (en haut à droite) ajoutent vos propres instruments. Voir [Gadgets](https://docs.uavmatrix.com/fr/mavcraft/gadgets/).
- **Carte ou vidéo dans la vue principale :** double-cliquez sur le HUD ou sur le panneau vidéo pour l’échanger avec la vue principale.

## HUD

Le HUD est l’afficheur de cockpit : horizon artificiel, échelle de tangage, bande de cap, bandes de vitesse et d’altitude, et éléments d’état. Faites-le glisser pour le déplacer, et faites glisser un coin pour le redimensionner. Faites un clic droit dessus pour ouvrir son menu.

Épinglez le HUD à un véhicule avec **Garder l'affichage tête haute sur ce véhicule** (dans le menu clic droit du véhicule), pour que le choix d’un autre véhicule ne le déplace pas.

### Options du HUD

Faites un clic droit sur le HUD (ou sur la vidéo) pour ouvrir son menu :

| Option | Effet |
| --- | --- |
| **Superposition HUD : Complète, Minimale, Désactivée** | Quelle part du HUD est dessinée sur la vidéo. |
| **Vue principale : Carte ou Vidéo** | Quelle vue occupe l’écran. |
| **Modifier la disposition du HUD…** | Déplacer, redimensionner, masquer ou styliser chaque élément. Voir ci-dessous. |
| **Éléments utilisateur** | Ajoute des valeurs de télémétrie supplémentaires au HUD. |
| **Couleur du ciel et du sol** | Change les deux couleurs de l’horizon, ou les rétablit. |
| **Tension par cellule de batterie** | Affiche les volts par cellule : désactivé, automatique d’après la tension, ou un nombre de cellules défini. |
| **Vision synthétique** | Affiche le relief derrière le HUD, avec la carte posée dessus. |
| **Afficher les icônes** | Affiche ou masque les barres de liaison et les repères de départ et de point de passage. |
| **Bandes de vitesse et d’altitude** | Vitesse sol ou vitesse air, et altitude au-dessus du départ ou au-dessus du niveau de la mer. |
| **Éléments du HUD** | Affiche ou masque chaque élément : cap, vitesse, altitude, connexion, erreur transversale par rapport à la route, roulis et tangage, GPS, batterie, batterie 2, EKF, vibrations, état PreArm, incidence, vent, horloge et messages de l’autopilote. |
| **Inverser la carte et la vidéo** | Échange les vues (appuyez sur **V**). |
| **Plein écran** | Remplit la fenêtre avec le HUD ou la vidéo. |

Le menu comprend aussi **Vidéo** (choisir un flux, l’enregistrer ou l’ouvrir dans sa propre fenêtre), **Statistiques du flux** et **Viser la nacelle au toucher**. Ils sont expliqués dans l’onglet Vidéo des [Panneaux de réglages](https://docs.uavmatrix.com/fr/mavcraft/settings/#video).

### Éditeur de disposition du HUD

Choisissez **Modifier la disposition du HUD…** pour changer le HUD. Chaque type de véhicule a sa propre disposition : multirotor, hélicoptère, avion, avion VTOL, rover, bateau, sous-marin et autre. Votre première modification donne à ce type sa propre disposition. Sans véhicule connecté, l’éditeur affiche des valeurs d’exemple.

- **Déplacez** un élément en le faisant glisser. **Redimensionnez-le** depuis un coin. Maintenez **Alt** pour le placer sans l’aligner sur la grille.
- **Masquez** un élément avec **Suppr** ou avec l’icône en forme d’œil dans la liste **Éléments**.
- **Annulez** et **rétablissez** avec **Ctrl+Z** et **Ctrl+Maj+Z**.
- Pour chaque élément, vous réglez sa couleur, son opacité, son fond, sa taille, l’épaisseur de ses traits, son contour, la taille et l’épaisseur de son texte. L’échelle de tangage a des réglages d’espacement, de plage, d’arc de roulis et de graduations.
- **Copier vers…** donne cette disposition aux autres types de véhicules. **Exporter** enregistre la disposition dans un fichier, et **Importer** en charge une.
- **Rétablir par défaut** remet chaque élément à sa place pour ce type de véhicule.
- **Ajouter une valeur** place n’importe quelle valeur de télémétrie sur le HUD.

Appuyez sur **Terminé** pour quitter l’éditeur.

![L’éditeur de disposition du HUD pour un multirotor, avec la liste Éléments à droite](https://docs.uavmatrix.com/fr/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Le menu clic droit du HUD](https://docs.uavmatrix.com/fr/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Clic droit sur la carte

Faites un clic droit n’importe où sur la carte. Le haut du menu affiche les coordonnées, ainsi que la hauteur et le relèvement depuis le véhicule. Les éléments qui demandent un véhicule en vol sont grisés tant qu’aucun n’est connecté.

| Option | Effet |
| --- | --- |
| **Aller ici** | Envoie le véhicule à ce point, en gardant son altitude. Affiche d’abord un aperçu. |
| **Aller ici à l’altitude…** | La même chose, à une altitude que vous choisissez. |
| **Aller aux coordonnées…** | Saisissez une position où aller. |
| **Orbiter ici…** | Tourner autour de ce point : rayon, sens, vitesse et altitude. Faites glisser la poignée sur la carte pour changer le rayon. |
| **Décoller…** | Décoller et choisir l’altitude. Affiche d’abord un aperçu. |
| **Pointer la caméra ici** | Oriente le véhicule et la nacelle vers ce point. **Pointer la caméra vers les coordonnées…** fait de même pour une position saisie. |
| **Prendre une photo maintenant** et **Cardan** | Déclenche la caméra, ou regarde droit vers le bas ou vers l’avant. **Arrêter de pointer** efface la cible. |
| **Empreinte de la caméra** | Dessine ce que voit la caméra, et une empreinte par photo pour vérifier le recouvrement. |
| **Définir le départ** | Définit le départ ici, ou définit l’origine EKF pour voler sans GPS. |
| **Aller à un élément de mission** | Reprend la mission à partir de l’un de ses éléments. |
| **Points d’intérêt** | Ajoute un point ici, supprime des points, ou les enregistre et les charge dans un fichier. |
| **Mesurer la distance depuis ici** | Cliquez pour placer le point d’arrivée. Cliquez à nouveau ou appuyez sur **Esc** pour effacer. |
| **Copier les coordonnées** | Copie la position en degrés décimaux, ou en degrés, minutes et secondes. |
| **Distance à la géofence** | Trace un anneau au rayon de la géofence autour du départ. |
| **Simuler ici** | Lance un simulateur ArduPilot avec le départ à cet endroit. |

![Le menu clic droit de la carte sans véhicule connecté](https://docs.uavmatrix.com/fr/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Clic droit sur un véhicule

Faites un clic droit sur un véhicule dans la liste de la flotte pour ouvrir son menu. Ses éléments comprennent **Afficher sur la carte**, **Rendre actif**, **Épingler le HUD**, **Configuration**, **Paramètres**, **Vidéo**, **Nom et couleur**, le style et la taille de l’icône, **Étiquettes des véhicules** et le regroupement en groupes.

## Superpositions de la carte

L’onglet **Carte** sur le bord droit contrôle ce qui est dessiné sur la carte. Voir [Panneaux de réglages › Carte](https://docs.uavmatrix.com/fr/mavcraft/settings/#map) pour la liste complète. Les superpositions les plus utilisées sont :

- **Lignes de direction :** chaque ligne a sa propre couleur et n’apparaît que lorsqu’elle est utile.

  - **Cap** (rouge) : là où pointe le nez.
  - **Navigation** (vert, lorsque le véhicule est armé) : le cap que veut l’autopilote.
  - **Waypoint** (orange, lorsque le véhicule est armé) : le relèvement vers le point de passage actuel.
  - **Route** (noir, au-dessus de 1 m/s) : la direction dans laquelle le véhicule se déplace réellement.
  - **Virage** (cyan) : l’arc que le véhicule décrit à sa vitesse et à son inclinaison actuelles.

- **Légende :** une petite clé qui nomme la couleur de chaque ligne. La masquer ne masque pas les lignes.

- **Flèche de vent :** la direction et la force du vent à côté du véhicule, d’après sa propre estimation du vent.

- **Autres véhicules :** trace aussi des lignes sur les autres véhicules de la flotte : désactivé, sélectionnés ou tous.

- **Étiquettes des véhicules :** affiche une étiquette au-dessus de chaque véhicule avec son nom, son mode, son altitude, sa vitesse, sa batterie ou sa liaison. Choisissez **Arrêt**, **Flotte** ou **Toujours**.

- **Espace aérien et aéroports :** affiche les aéroports et leurs anneaux, et vérifie les missions par rapport à eux. Les données d’espace aérien demandent une clé openAIP, et la liste des aéroports se télécharge à la première utilisation.

- **Fond de carte :** choisissez le fournisseur, le type plan ou satellite, et un style sombre lorsque le fournisseur en propose un.

> **Tuiles de carte**
>
> Le fond de carte charge ses tuiles depuis le fournisseur que vous choisissez. Si vous n’avez pas de connexion Internet, téléchargez une zone hors ligne sous **Carte › Cartes hors ligne** avant de sortir, ou utilisez un serveur de tuiles qui vous appartient.

Source: https://docs.uavmatrix.com/fr/mavcraft/fly/
