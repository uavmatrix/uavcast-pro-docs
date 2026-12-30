# Carte

> Choisissez un fournisseur de cartes dans MavCraft GCS, activez le relief 3D et la vision synthétique, téléchargez des cartes pour voler hors ligne, et ajoutez vos clés Mapbox, Esri, MapTiler ou Google.

L’onglet **Carte** sur le bord droit règle la carte que vous voyez. Pour ce qui est dessiné par-dessus, voir [Calques de carte](https://docs.uavmatrix.com/fr/mavcraft/settings/map-overlays/). Tous les réglages s’appliquent à toutes les cartes : Vol, Plan, 3D et les cartes dans leur propre fenêtre.

## Fournisseur de cartes

![La section Carte : fournisseur OpenStreetMap, type Rue, carte sombre désactivée, altitude Terrain Tiles et terrain pour le véhicule activé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-base.webp)

- **Fournisseur :** OpenStreetMap fonctionne tout de suite. Certains autres demandent une clé. Voir [Clés d’API](https://docs.uavmatrix.com/fr/mavcraft/settings/map/#api-keys).
- **Type :** rue, satellite, hybride ou terrain, selon le fournisseur.
- **Carte sombre :** plus agréable pour les yeux la nuit.
- **Altitude du sol :** d’où viennent les hauteurs du sol. Elles servent pour la hauteur sous le curseur, le profil de relief dans Plan et la vue 3D.
- **Terrain pour le véhicule :** envoie les hauteurs du sol au véhicule quand il les demande, si bien que le suivi de terrain fonctionne sans fichiers de relief sur sa carte SD.

| Fournisseur | Zone couverte | Clé requise | Téléchargement pour une utilisation hors ligne |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Monde | Non | Non |
| Kartverket | Norvège | Non | Oui |
| USGS National Map | États-Unis | Non | Oui |
| Esri, Mapbox, MapTiler | Monde | Oui | Non, mais les tuiles déjà vues restent en cache |
| VWorld | Corée du Sud | Oui | Non |
| Serveur de tuiles personnalisé | Au choix | Selon le serveur | Si votre serveur le permet |

## Vue 3D

![La section Vue 3D : terrain depuis AWS Terrain Tiles, exagération, bâtiments Aucun, bâtiments OSM ou Google Photorealistic 3D, et des champs pour un jeton Cesium ion et une clé Google Maps Platform](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-3d.webp)

Passez de la 2D à la 3D avec le bouton de la barre supérieure. La vue 3D est gratuite. Votre carte est posée sur le sol.

- **Terrain :** AWS Terrain Tiles ne demande aucune clé et fonctionne hors ligne pour les zones que vous avez téléchargées.
- **Exagération :** rend les collines plus hautes, pour que le sol soit plus facile à lire. Les chiffres restent exacts.
- **Bâtiments et surface 3D :** les bâtiments simples demandent un jeton Cesium ion gratuit. Google Photorealistic 3D demande votre propre clé Google Maps Platform, et Google vous facture son utilisation.
- **Mon budget mensuel de sessions Google :** MavCraft vous prévient quand vous avez utilisé 80 % de ce budget.

Les clés sont conservées dans le trousseau de cet ordinateur.

Pour obtenir un jeton Cesium ion, créez un compte sur [ion.cesium.com](https://ion.cesium.com/), ouvrez **Access Tokens** et copiez le jeton par défaut.

## Vision synthétique

![La section Vision synthétique : Relief derrière le HUD activé, Afficher la vue du relief, champ de vision Comme le HUD, inclinaison caméra Fixe, trajectoire de mission et autres véhicules activés](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-synth.webp)

Montre le relief devant le véhicule, tel qu’il est vu depuis le véhicule.

- **Relief derrière le HUD :** utilisé quand il n’y a pas de vidéo sous le HUD.
- **Afficher la vue du relief :** ouvre le relief comme s’il s’agissait d’une caméra.
- **Champ de vision** et **Inclinaison caméra :** réglez-les comme votre vraie caméra, pour que les deux images correspondent.
- **Trajectoire de mission** et **Autres véhicules et trafic :** les dessinent dans l’image du relief.

La vision synthétique est une aide, pas un capteur. Elle n’affiche ni les arbres, ni les grues, ni les lignes électriques.

## Cartes hors ligne

![La section Cartes hors ligne : cache de navigation, Hachurer les zones non mises en cache sur Hors ligne, et les boutons Ajouter une zone, Importer et Exporter](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-offline.webp)

Téléchargez une zone chez vous, puis volez sans Internet.

1. Choisissez un fournisseur qui autorise le téléchargement, comme Kartverket, USGS ou votre propre serveur de tuiles.
2. Cliquez sur **Ajouter une zone** et dessinez la zone sur la carte.
3. Réglez les **Niveaux de zoom**. Un nombre plus élevé donne plus de détails et un téléchargement plus lourd. Cliquez sur **Télécharger**.

**Hachurer les zones non mises en cache** dessine un motif sur les parties de la carte qui seront vides sans Internet. **Importer** ouvre un fichier MBTiles ou un paquet de tuiles venant d’un autre ordinateur. **Exporter** en enregistre un.

## Clés d’API

![La section Clés API avec des champs vides pour Mapbox, Esri, MapTiler et VWorld](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-tokens.webp)

Collez la clé du fournisseur que vous voulez utiliser, puis choisissez-le sous **Fournisseur**. Les clés restent sur cet ordinateur.

- **Mapbox :** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Utilisez le jeton public qui commence par `pk.`
- **Esri :** une clé API depuis [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler :** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld :** [vworld.kr](https://www.vworld.kr/).

## Style Mapbox

![La section Style Mapbox avec les champs Compte et Style](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-mapbox.webp)

Utilisez une carte que vous avez créée dans Mapbox Studio. Dans Studio, ouvrez le menu **Share** du style et regardez l’URL du style. Elle contient les deux valeurs :

```text
mapbox://styles/<account>/<style>
```

Puis choisissez Mapbox comme fournisseur et **Personnalisé** comme type.

## Serveur de tuiles personnalisé

![La section Serveur de tuiles personnalisé avec un champ URL, un champ d’attribution et un bouton Utiliser les tuiles personnalisées](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-custom.webp)

Tapez l’adresse de votre propre serveur de tuiles et cliquez sur **Utiliser les tuiles personnalisées**.

- `{z}`, `{x}` et `{y}` sont le niveau de zoom, la colonne et la ligne.
- `{-y}` sert aux serveurs qui comptent les lignes depuis le bas (TMS).
- `{s}` sert aux serveurs avec les sous-domaines a, b et c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Cache de tuiles

![La section Cache de tuiles : Taille max du cache disque 1024 Mo et Taille max du cache mémoire 128 Mo](https://docs.uavmatrix.com/fr/img/mavcraft/settings/map-cache.webp)

La place que peuvent occuper les tuiles de carte pendant que vous naviguez. Les zones hors ligne que vous avez téléchargées ne comptent pas, et ne sont jamais supprimées par cette limite.

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/map/
