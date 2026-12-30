# Calques de carte

> Affichez l’espace aérien, les aéroports, le radar de pluie, le vent et le trafic aérien sur la carte de MavCraft GCS, obtenez votre clé openAIP gratuite, et choisissez les étiquettes, les lignes de direction et les valeurs de planification par défaut.

Ces sections de l’onglet **Carte** choisissent ce qui est dessiné par-dessus la carte. Pour la carte elle-même, voir [Carte](https://docs.uavmatrix.com/fr/mavcraft/settings/map/).

## Espace aérien et aéroports

![La section Espace aérien et aéroports : Espace aérien activé, les types Interdit, Restreint, Danger, Contrôlé et Autre, Masquer au-dessus de 1500 m, remplissage, contrôle de mission et un champ pour la clé openAIP](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-airspace.webp)

L’espace aérien nécessite une clé gratuite d’openAIP :

1. Créez un compte sur [openaip.net](https://www.openaip.net/) et connectez-vous.
2. Ouvrez votre profil et allez dans **Clients API**.
3. Créez un client et copiez sa **Clé API**.
4. Collez-la dans **Clé openAIP** et cliquez sur **Enregistrer**.

Ensuite, choisissez les types à afficher, et masquez l’espace aérien qui commence très au-dessus de vous avec **Masquer au-dessus de**. **Contrôle de mission** prévient dans Plan quand la route traverse un espace aérien ou passe près d’un aéroport.

- **Récupérer au déplacement de la carte** charge l’espace aérien des pays visibles, et le garde pour voler hors ligne.
- **Fichiers OpenAir** importe un fichier de votre autorité ou de votre club. Il ne nécessite aucune clé.
- **Aéroports**, **Héliports** et **Anneau autour des aéroports** ne nécessitent aucune clé. Cliquez une fois sur **Mettre à jour** pour télécharger la liste des aéroports.

> **attention**
>
> Ceci ne sert qu’à la planification. Consultez toujours les cartes officielles et les NOTAM avant de voler.

## Météo

![La première partie de la section Météo : radar de pluie avec source, opacité et animation, et vent avec hauteur, style, densité, barre météo et prévision](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-weather-radar.webp)

- **Afficher le radar de pluie :** les deux dernières heures de pluie, en mouvement. **Source du radar** peut aussi être NEXRAD pour les États-Unis, ou votre propre adresse.
- **Afficher le vent :** le vent sous forme de lignes ou de flèches animées. **Hauteur : Auto** suit votre véhicule.
- **Barre météo sur la carte :** des curseurs pour l’heure et la hauteur, directement sur la carte.
- **Prévision :** le vent jusqu’à 12 heures à l’avance.

![La seconde partie de la section Météo : le site pour le briefing du site de lancement, Ouvrir le briefing, Ajouter un gadget météo, et Mes limites pour le vent, les rafales, la pluie, l’orage, la température et l’indice Kp](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-weather-limits.webp)

**Ouvrir le briefing** affiche la météo de votre site de lancement heure par heure, et indique **Go**, **Prudence** ou **No-go** en la comparant à **Mes limites**. Réglez ces limites d’après le manuel de votre drone.

Les cartes de vent sont gratuites pour un usage non commercial. Les utilisateurs professionnels ajoutent leur propre clé [Open-Meteo](https://open-meteo.com/en/pricing) en bas de la section.

## Calques du plugin

Les extensions peuvent ajouter leurs propres calques de carte, comme les NOTAM ou le trafic maritime. Ils sont listés ici avec un interrupteur chacun, dès que vous en avez installé une. Voir [Extensions](https://docs.uavmatrix.com/fr/mavcraft/plugins/).

## Bandeau de télémétrie

![La section Bandeau de télémétrie : Afficher sur la vue Vol activé, taille du texte Normal, et une case à cocher pour chaque valeur](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-tele-strip.webp)

Une petite carte sur la vue Vol avec les chiffres les plus importants. Choisissez la taille du texte et cochez les valeurs que vous voulez.

## Lignes de direction

![La section Lignes de direction : interrupteurs pour les lignes de cap, de navigation, de point de passage, de route et de virage avec leurs couleurs, longueur des lignes, flèche de vent, détails au survol, icône du véhicule et taille de l’icône](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-lines.webp)

Des lignes colorées montrent où pointe le véhicule et où il va. **Afficher la légende** affiche le nom des lignes sur la carte.

Cette section contient aussi la **Flèche de vent**, les obstacles détectés par les capteurs de **proximité**, les détails qui apparaissent quand vous survolez un véhicule, et la taille et l’aspect de l’icône du véhicule.

| Ligne | Couleur | Indique |
| --- | --- | --- |
| Cap | Rouge | Où pointe le nez |
| Navigation | Vert | Le cap que veut l’autopilote |
| Point de passage | Orange | La direction du point de passage actuel |
| Route | Noir | Où le véhicule se déplace réellement |
| Virage | Cyan | La courbe qu’il est en train de suivre |

## Étiquettes des véhicules

![La section Étiquettes des véhicules : Afficher réglé sur Flotte, avec Nom, Mode, Altitude et Batterie % choisis](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-vehicle-label.webp)

Une étiquette au-dessus de chaque véhicule. **Flotte** affiche les étiquettes quand il y a plus d’un véhicule. Cliquez sur les valeurs que vous voulez dans l’étiquette. Les valeurs de vos propres scripts Lua apparaissent aussi ici :

```lua
gcs:send_named_float("TANK", 7.5)
```

## Trafic ADS-B

![La section Trafic ADS-B : Afficher le trafic activé, Afficher le trafic de démo, indicatif et altitude, et source du trafic Véhicule seulement](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-adsb.webp)

Affiche les avions avec équipage à proximité de vous. **Source du trafic** indique d’où ils viennent :

- **Véhicule seulement :** un récepteur ADS-B sur le drone.
- **Récepteur local (SBS) :** dump1090, readsb ou PiAware sur votre réseau. Tapez son adresse et son port, en général `30003`.
- **Internet :** gratuit, mais avec quelques secondes de retard et des trous. Ne l’utilisez jamais pour éviter une collision.

**Afficher le trafic de démo** affiche des avions fictifs, pour voir à quoi ressemble l’affichage.

### Planeurs et alertes de proximité

![Planeurs (OGN) avec Afficher planeurs et parapentes désactivé, et les distances d’alerte de proximité : alerte à moins de 1000 m et 150 m en verticale, information à moins de 3000 m et 300 m en verticale](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-ogn.webp)

- **Afficher planeurs et parapentes :** ajoute les trackers FLARM, FANET et OGN du Open Glider Network, par Internet.
- **Alerte à moins de** et **Information à moins de :** à quelle distance un aéronef doit être, en latéral et en hauteur, avant que vous soyez prévenu. Vous êtes aussi prévenu si sa route l’amène à moins de cette distance dans les 30 secondes.

## Planification

![La section Planification : altitude par défaut 30 m, altitude de décollage 10 m, repère d’altitude Relatif, vérifier la hauteur désactivé, type de waypoint Droit, rester en place, rayon d’acceptation et vitesse de croisière](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-planning.webp)

Les valeurs de départ pour les nouveaux waypoints dans [Plan](https://docs.uavmatrix.com/fr/mavcraft/plan/). Les waypoints que vous avez déjà ne changent pas.

- **Repère d’altitude :** la référence de la hauteur : le départ, le niveau de la mer ou le sol en dessous.
- **Vérifier la hauteur :** garde les nouveaux waypoints à la même hauteur au-dessus du sol, y compris en relief.
- **Type de waypoint :** **Droit** va de point en point. **Spline** suit une courbe lisse (ArduCopter et Rover).
- **Rayon d’acceptation :** 0 utilise le réglage du véhicule lui-même.
- **Vitesse de croisière (pour les durées) :** sert seulement à calculer la durée du vol.

## Infos du curseur

![La section Infos du curseur : encadré d’infos du curseur activé, position Curseur et coordonnées en Décimal](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-cursor-info.webp)

Un petit encadré sur la carte de Plan affiche la position et la hauteur du sol sous la souris, ainsi que la distance depuis le dernier waypoint et depuis le départ. Il peut suivre la souris ou rester dans un coin. **Coordonnées** peut être décimal, degrés-minutes-secondes ou MGRS.

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/map-overlays/
