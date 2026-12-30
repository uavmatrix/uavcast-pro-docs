# Vue Plan

> Créez une mission dans la vue Plan de MavCraft GCS, écrivez-la dans le véhicule, lancez-la ou reprenez-la, consultez ses statistiques, ajoutez des motifs de relevé et des géofences, et mettez sa carte en cache pour voler hors ligne.

La vue Plan sert à construire une mission : les points de passage, le décollage, l’atterrissage et les éléments de retour que vole un véhicule. Ouvrez-la avec le bouton **Plan** de la barre de gauche.

> **Logiciel en alpha**
>
> MavCraft GCS est en alpha. Vérifiez chaque mission sur la carte et dans la liste avant de l’écrire, et testez-la d’abord dans le simulateur.

## Vue d’ensemble

![La vue Plan : la carte en haut avec une mission de six éléments tracée sur une image satellite de Mestia, en Géorgie, et la liste de mission dans un panneau en dessous, avec le bouton Écrire et les onglets Mission, Géofence et Ralliement dans la barre d’outils](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

La carte occupe le haut de l’écran. La **liste de mission** longe le bas : une ligne par élément, avec la commande, ses paramètres, la position, l’altitude et la référence d’altitude, ainsi que la distance, la pente, le relèvement et la durée estimée depuis l’élément précédent. La première ligne, **Départ**, est toujours là.

Vous pouvez planifier sans véhicule. Ajoutez, déplacez et enregistrez des points de passage sans rien connecter. **Lire** et **Écrire** demandent un véhicule que MavCraft peut voir, et restent grisés tant qu’aucun n’est connecté. Un plan modifié affiche le repère **Non enregistré**.

## Créer une mission

- **Ajouter un point de passage :** cliquez sur la carte. Le point de passage se place à la fin de la mission, à l’altitude et à la référence d’altitude par défaut réglées dans la barre d’outils.
- **Ajouter d’autres éléments :** utilisez **+Décollage**, **+Waypoint**, **+Atterrir** ou **+RTL** dans la barre d’outils, ou utilisez le bouton **+** d’une ligne pour ajouter un élément après elle.
- **Modifier une ligne :** changez sa commande dans la liste, ou saisissez ses valeurs dans la ligne.
- **Réordonner :** faites glisser une ligne par sa poignée jusqu’à sa nouvelle place dans la liste. Vous pouvez aussi sélectionner une ligne et utiliser les flèches **Monter** et **Descendre**.
- **Supprimer :** sélectionnez une ligne et appuyez sur **Suppr**, ou utilisez le bouton de suppression de la ligne.

Le départ reste toujours en premier. Un point de passage à 0° 0° n’a pas de position : MavCraft le signale comme tel, car ArduPilot le volerait comme « là où se trouve le véhicule maintenant ». Cliquez sur le repère de cette ligne, puis faites-le glisser à l’endroit voulu.

## Écrire la mission dans le véhicule

![Gros plan des lignes de la liste de mission, avec la puce Écrite sur le véhicule 1, les boutons Lire et Écrire au-dessus, et les colonnes Commande, P1 à P4, Lat, Lon et Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Appuyez sur **Écrire** dans la barre d’outils pour envoyer la mission au véhicule connecté. **Lire** fait l’inverse : il charge la mission du véhicule sur la carte.

![La barre d’outils Plan avec les onglets Mission, Géofence et Ralliement, une puce verte Écrite sur le véhicule 1, 6 éléments, 19:16, et les boutons Lire et Écrire](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

La puce à côté des boutons indique ce que le véhicule a :

- **Écriture vers le véhicule, avec une barre de progression :** les éléments sont en train d’être envoyés. La puce les compte au fur et à mesure.
- **Écrite sur le véhicule, avec le nombre d’éléments et l’heure :** le véhicule a ce plan.
- **Pas encore sur le véhicule :** le plan à l’écran a changé depuis son écriture ou sa lecture. Appuyez sur **Écrire** pour l’envoyer.
- **Un autre plan est présent :** le plan du véhicule a été remplacé depuis une autre station sol ou par un script. Lisez-le, ou écrivez celui-ci.
- **Non écrite, avec une raison :** le véhicule a refusé un élément. La raison indique ce qui ne va pas, par exemple « élément invalide » ou « sa référence d’altitude n’est pas prise en charge ». Cliquez sur le message pour sélectionner l’élément concerné, modifiez-le, puis écrivez à nouveau.

## Lancer une mission

Lancez la mission écrite depuis la section **Actions** du panneau **Véhicule** dans la vue Vol. **Lancer la mission** demande une confirmation avant de démarrer. **Armer et lancer la mission** arme d’abord le véhicule s’il n’est pas armé.

- **Reprendre la mission :** si le véhicule s’est arrêté en cours de route, par exemple après un RTL ou un atterrissage, l’encart **Reprendre la mission** de la vue Vol propose de continuer depuis un point de passage que vous choisissez. Réglez le point de passage avec les flèches, puis continuez. Si aucun point de passage n’a encore été atteint, l’encart indique que la mission repartira du début.
- **Annuler l'atterrissage :** lorsque le véhicule est armé, en AUTO et en vol sur un élément d’atterrissage, **Annuler l'atterrissage** apparaît. Il fait monter le véhicule jusqu’à l’altitude d’annulation de l’atterrissage, puis recommencer l’atterrissage. Il n’est prévu que pour ArduPlane et QuadPlane.
- **Changer la vitesse :** la vue Vol peut changer la vitesse de croisière en vol. ArduPlane l’accepte en AUTO, GUIDED ou AVOID_ADSB. Copter l’accepte en AUTO, GUIDED, RTL, FOLLOW ou AVOID_ADSB. Une hausse de 5 m/s ou plus demande une confirmation.
- **Orbiter ici :** faites un clic droit sur un point de la carte et choisissez **Orbiter ici…** pour régler son rayon, son sens, sa vitesse et son altitude. Il faut un véhicule en vol capable de tourner autour d’un point.

## Statistiques de mission

Le nombre d’éléments à la fin de la barre d’outils ouvre le panneau des statistiques de mission (son info-bulle indique « Afficher les statistiques de mission »). Il calcule ce que demande la mission avant de voler.

![Le groupe Durée de vol du panneau des statistiques de mission : total 12:23, croisière 11:18, montée 0:12, descente 0:53, maintiens et temporisations 0:00 et retour au départ 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Durée de vol :** le total, et ce qu’il en est en croisière, en montée, en descente, en maintiens et temporisations, ainsi que le retour au départ.
- **Trajet :** la distance, la part parcourue pour rentrer au départ, le point le plus éloigné du départ, et la hauteur au-dessus du départ et au-dessus du sol.
- **Batterie :** la charge consommée et ce qui reste à l’atterrissage. Il faut la capacité de batterie réglée dans **Configuration › Batterie**. Le courant moyen vient des vols de ce véhicule d’une minute ou plus, ou vous pouvez saisir votre propre valeur.
- **Autres :** le nombre d’éléments photo, la façon dont la mission se termine, et les vitesses de montée et de descente.

Les hauteurs au-dessus du sol demandent l’altitude du terrain, à régler sous **Réglages de la carte**. Sans elle, MavCraft compte les hauteurs du terrain comme des hauteurs au-dessus du départ.

## Relevé, géofence et ralliement

- **+Relevé :** ajoute un motif de relevé. **Grille** fait voler des lignes d’aller-retour sur une zone. **Couloir** fait voler des lignes le long d’une route, d’une rivière ou d’une ligne électrique. **Structure** fait voler des anneaux autour d’un bâtiment ou d’un pylône, couche par couche. Un type de véhicule qui ne peut pas voler de missions de relevé affiche ces options comme indisponibles.
- **Géofence :** l’onglet **Géofence** dessine des zones et des cercles d’inclusion et d’exclusion. Les zones d’inclusion sont celles où le véhicule doit rester. Les zones d’exclusion sont celles où il ne doit pas aller. Réglez ce que fait le véhicule au contact de la géofence dans le panneau **Sécurité**. Voir [Panneaux de réglages](https://docs.uavmatrix.com/fr/mavcraft/settings/).
- **Ralliement :** l’onglet **Ralliement** ajoute des points de ralliement. Cliquez sur la carte pour placer chacun d’eux.

![L’onglet Géofence de la barre d’outils Plan, avec les boutons Lire et Écrire, les quatre boutons Zone d’inclusion, Cercle d’inclusion, Zone d’exclusion et Cercle d’exclusion, et le message indiquant qu’aucune zone n’est encore définie](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Les onglets Géofence et Ralliement ont leurs propres boutons **Lire**, **Écrire**, **Charger** et **Enregistrer**.

## Mettre cette mission en cache pour une utilisation hors ligne

**Mettre cette mission en cache** (l’icône nuage de la barre d’outils) télécharge les tuiles de carte et le relief autour de la mission, pour que vous puissiez la voler sans Internet. Un point sur le bouton indique si la zone est en cache (vert) ou partiellement en cache (orange). Le contrôle préalable hors ligne, sous **Plan › Mettre cette mission en cache**, liste ce qui manque.

Source: https://docs.uavmatrix.com/fr/mavcraft/plan/
