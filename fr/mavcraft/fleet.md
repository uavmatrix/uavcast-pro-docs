# Flotte

> Utilisez le panneau Flotte de la vue Vol de MavCraft GCS pour sélectionner, commander et faire voler plusieurs drones, diriger une formation et envoyer un même plan à une flotte.

MavCraft GCS est en alpha. Attendez-vous à des bugs, et testez soigneusement tout nouveau flux de travail avant de vous y fier.

Le panneau **Flotte** liste chaque véhicule que vous avez appairé avec MavCraft GCS. Sélectionnez un ou plusieurs véhicules, puis envoyez-leur des commandes, faites-les voler en formation ou donnez-leur le même plan.

## Le panneau Flotte

![Le panneau Flotte dans la vue Vol avec quatre véhicules : Copter 1 est actif et armé à 42 m avec 76 % de batterie ; Copter 2 est aussi armé et sélectionné ; Copter 3 est désarmé en Loiter avec un avertissement de batterie ; Copter 4 est armé avec une liaison périmée. La barre de commandes se trouve en bas du panneau](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Chaque ligne affiche un véhicule :

- Son nom, avec **Actif** et une couronne sur le véhicule actif.
- Son mode de vol, son altitude au-dessus du départ et sa distance au départ, ou un avertissement comme *Batterie à 31 %*.
- **ARMÉ** ou **Désarmé**, son niveau de batterie, et un point pour la liaison : vert lorsque les données sont à jour, orange lorsqu’elles sont périmées, rouge lorsque la liaison est perdue.

L’en-tête du panneau indique combien de véhicules sont sélectionnés, sur le total.

## Sélectionner et rendre un véhicule actif

- Cliquez sur une ligne pour sélectionner ce véhicule. Maj+clic ou Ctrl+clic ajoute un véhicule à la sélection.
- Double-cliquez sur une ligne, ou appuyez sur Entrée sur celle-ci, pour rendre ce véhicule **actif**. Le HUD, Configuration et Paramètres suivent le véhicule actif, sauf si vous gardez le HUD sur un véhicule avec **Garder l'affichage tête haute sur ce véhicule**.
- **Tout sélectionner** prend tous les véhicules. **Effacer** vide la sélection.
- Avec deux véhicules ou plus sélectionnés, **Enregistrer comme groupe** donne un nom à la sélection. Les groupes enregistrés apparaissent sous forme de puces au-dessus des lignes : cliquez sur une puce pour sélectionner ses membres, et utilisez son bouton de suppression pour retirer le groupe.
- Faites un clic droit sur une ligne pour ouvrir son menu.

![Le menu clic droit de Copter 2 dans le panneau Flotte : Afficher sur la carte, Rendre actif, Garder l'affichage tête haute sur ce véhicule, Suivez-moi, Mener une formation, Configuration, Paramètres, Vidéo, Nom et couleur, Icône du véhicule, Étiquettes des véhicules, Groupes, Mode, Retour au point de départ, Atterrir, Arrêter et maintenir, Déconnecter et Désappairer](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Le menu propose ces actions pour un seul véhicule :

- **Afficher sur la carte** centre la carte sur lui et le suit.
- **Rendre actif**, **Garder l'affichage tête haute sur ce véhicule**, **Configuration**, **Paramètres** et **Vidéo**.
- **Suivez-moi…** et **Mener une formation**.
- **Nom et couleur**, **Icône du véhicule**, **Étiquettes des véhicules** et **Groupes**.
- **Mode**, **Retour au point de départ**, **Atterrir** et **Arrêter et maintenir**, qui n’agissent que sur ce véhicule.
- **Déconnecter** arrête l’écoute du véhicule mais le garde appairé. **Désappairer** le retire de la flotte.

## Commander la sélection

La barre de commandes en bas du panneau envoie des commandes aux véhicules sélectionnés. Si rien n’est sélectionné, elle envoie à toute la flotte, et l’étiquette l’indique (*Commande, tous les 4 véhicules*).

![La barre de commandes de la flotte pour deux véhicules sélectionnés : boutons Armer, Décollage, Mission, Mode, RTL, Atterrir et Désarmer sur une ligne ; en dessous, un bouton Formation et une barre rouge Maintenir pour tout arrêter](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Les boutons sont **Armer**, **Décollage**, **Mission**, **Mode**, **RTL**, **Atterrir** et **Désarmer**. **Mode** liste les modes de vol que partagent toutes les cibles, puis ceux que seules certaines d’entre elles ont.

Chaque commande ouvre un aperçu avant que rien ne soit envoyé. L’aperçu indique ce qui arrive à chaque véhicule, par exemple *Atterrit ici depuis 40 m*, et il liste tout véhicule ignoré avec la raison, comme *Déjà désarmé*. Vous pouvez échelonner les altitudes, pour que chaque véhicule monte d’un palier de plus que le précédent, et régler un intervalle de départ en secondes, pour que les véhicules démarrent les uns après les autres. Glissez pour envoyer.

**Maintenir pour tout arrêter** arrête sur place tous les véhicules armés. Maintenez-le enfoncé pendant une seconde.

## Vol en formation

Une formation a un leader et des ailiers. Le leader vole comme d’habitude, et les ailiers gardent leurs places autour de lui.

![La boîte de dialogue de vol en formation avec Copter 1 comme leader, la forme En V sélectionnée, espacement 15 m et couches d’altitude 5 m. Copter 2 est coché comme ailier sur la couche 1 et 5 m plus haut ; Copter 3 est coché mais ne vole pas ; Copter 4 n’est pas coché. Un curseur en bas indique Glisser pour démarrer avec 1 ailier](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Pour démarrer une formation :

1. Sélectionnez les véhicules, deux ou plus, et choisissez **Formation** dans la barre de commandes. Ou faites un clic droit sur un véhicule et choisissez **Mener une formation**.
2. Choisissez le **Leader**. Le véhicule actif est choisi en premier.
3. Choisissez une forme : En V, Ligne de front, Colonne, Échelon à droite, Échelon à gauche, Losange, Carré ou Cercle.
4. Réglez l’**Espacement**, de 5 à 200 m entre les places voisines, et les **Couches d'altitude**, de 0 à 20 m, pour qu’aucun ailier ne vole à la même altitude.
5. Cochez les ailiers. Un ailier doit être armé et en vol, avec une position, pour rejoindre la formation. Un véhicule qui n’est pas prêt indique la raison, comme *Pas en vol*.
6. Glissez pour démarrer.

Ensuite, les ailiers passent en Guided et suivent la position et le cap du leader. Aller vers, Mission, Maintien, l’altitude et la vitesse envoyées au groupe vont au leader, et les ailiers le suivent. Retour au point de départ, Atterrir et les changements de mode vont à chaque véhicule. Un ailier quitte la formation lorsque son mode change ou lorsque vous lui envoyez une commande personnelle. Les avions volent à un point situé devant leur place, et accélèrent ou ralentissent pour le garder.

**Arrêter** dans la barre de formation, dans le panneau Flotte, met fin à la formation, et les ailiers maintiennent leur position jusqu’à ce que vous leur envoyiez une commande. Si le leader est perdu ou se désarme, chaque ailier maintient sa position.

## Envoyer un plan à une flotte

Dans la vue Plan, le bouton **À la flotte** de la barre d’outils envoie un plan à plusieurs véhicules, chacun sur son propre trajet. Il faut deux véhicules ou plus dans la flotte.

![La barre d’outils de la vue Plan avec les onglets Mission, Géofence et Ralliement, les boutons Lire et Écrire, le bouton À la flotte avec une icône de groupe, et le bouton Vol en partie visible](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Chaque véhicule reçoit sa propre copie du plan. Vous choisissez comment les trajets sont répartis :

- **Côte à côte** donne à chaque véhicule le plan entier, décalé latéralement par rapport au suivant, avec un écart entre les trajets.
- **Répartir les lignes** répartit les points de passage, pour que chaque véhicule vole sa propre série de lignes de relevé.

Vous pouvez aussi régler le palier de hauteur entre les véhicules, l’intervalle de départ en secondes et la distance que les trajets doivent garder entre eux. Avant tout envoi, MavCraft vérifie les trajets les uns par rapport aux autres dans le temps, et avertit si deux véhicules se rapprochent en dessous de la distance de séparation.

## Ajouter un drone

![L’en-tête du panneau Flotte : le titre Flotte, un compteur 2 sur 4 sélectionnés, les liens Effacer et Tout sélectionner, un bouton + Ajouter, et les icônes Réduire et Ouvrir la flotte dans sa propre fenêtre](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Cliquez sur **+ Ajouter** dans l’en-tête du panneau Flotte pour connecter un véhicule de plus, à côté de ceux qui sont déjà connectés. Saisissez son ID de connexion, son port UDP, son adresse TCP ou son port USB. Le même formulaire s’ouvre avec **Ajouter un véhicule** dans le panneau Connexions.

Les véhicules que MavCraft entend sur une liaison, mais qui ne font pas partie de la flotte, apparaissent sous **Nouveau véhicule détecté**. Seuls les véhicules que vous ajoutez reçoivent des commandes. Un véhicule qui partage un ID système avec un autre véhicule vous demande de lui donner un nouvel ID.

## Réduire et détacher

L’en-tête du panneau Flotte a aussi deux boutons :

- **Réduire** déplace la flotte dans la navigation.
- **Ouvrir la flotte dans sa propre fenêtre** affiche le panneau dans une fenêtre séparée. La sélection et les réglages de suivi restent synchronisés entre la fenêtre principale et la fenêtre Flotte.

Pour les commandes en vol qui agissent sur les véhicules sélectionnés, voir [Commandes de vol](https://docs.uavmatrix.com/fr/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/fr/mavcraft/fleet/
