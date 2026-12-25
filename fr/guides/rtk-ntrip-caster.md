# RTK GPS en 4G avec un serveur NTRIP

> Diffusez des corrections RTCM3 depuis un serveur NTRIP par LTE vers votre contrôleur de vol avec UAVcast-Pro, pour le RTK fixed, sans station de base sur place.

UAVcast-Pro peut récupérer des corrections RTCM3 auprès d’un serveur NTRIP via la liaison internet propre au drone, et les transmettre au contrôleur de vol. Vous obtenez un positionnement en RTK float ou en RTK fixed sans transporter de station de base ni de radio séparée. Tout serveur NTRIP standard, en v1 ou v2, fonctionne.

```text
Serveur NTRIP ──RTCM3 sur TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► contrôleur de vol ──► GPS RTK
      ▲                                    │
      └──────── position GGA (VRS) ────────┘
```

**Il vous faut :**

- Un GPS compatible RTK sur le contrôleur de vol, comme un module u-blox F9P, un Here3+ ou un Septentrio Mosaic. Les modules de navigation M8N/M10 standard ne peuvent pas faire de RTK.
- UAVcast-Pro avec le contrôleur de vol **Connecté** et une connexion internet sur le drone.
- Un compte auprès d’un serveur : un réseau CORS national, un service commercial (Trimble, Hexagon, Topcon …) ou le serveur communautaire gratuit rtk2go.com.

## 1. Saisir le serveur NTRIP

1. Ouvrez **Contrôleur de vol → NTRIP / RTK**.
2. Saisissez **Hôte du serveur** et **Port** (en général `2101`).
3. Activez **Utiliser TLS (HTTPS)** seulement si votre fournisseur l’exige. Les serveurs commerciaux le demandent souvent, les serveurs publics rarement.
4. Saisissez **Nom d’utilisateur** et **Mot de passe**. Pour rtk2go.com, utilisez votre adresse e-mail comme nom d’utilisateur et laissez le mot de passe vide.
5. Appuyez sur **Tester la connexion**. Attendez **Le serveur a accepté les identifiants.**

## 2. Choisir un point de montage

1. Appuyez sur **Parcourir les points de montage**. UAVcast-Pro charge la liste du serveur.
2. Choisissez le point de montage le plus proche de votre zone de vol. La liste affiche le **Format**, le **GNSS**, le **Pays**, l’**Emplacement** et si une position est requise (**NMEA** : **Obligatoire**).
3. Appuyez sur **Sélectionner**. Le nom s’inscrit dans **Point de montage**.

![Carte du serveur avec Activer le client NTRIP, hôte du serveur, port 2101, champ de point de montage, bouton Parcourir les points de montage et option Utiliser TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*La carte du serveur. Parcourir les points de montage, à côté du champ Point de montage, ouvre la liste des points de montage.*

## 3. Envoyer votre position (serveurs VRS et au point le plus proche)

Les serveurs VRS et ceux qui utilisent le point le plus proche calculent des corrections pour votre position ; ils ont donc besoin de votre position sous forme de phrase NMEA GGA.

1. Laissez **Envoyer le GGA en amont** activé (par défaut), avec **Intervalle d’envoi (secondes)** à 10.
2. Gardez **Source de position** sur **Position en direct du contrôleur de vol**.
3. Saisissez aussi **Latitude**, **Longitude** et **Altitude (m)** dans la position manuelle. UAVcast-Pro l’utilise jusqu’à ce que le contrôleur de vol obtienne un fix GPS.

Pour une seule base fixe, le GGA ne pose pas de problème, mais vous pouvez le désactiver.

## 4. Démarrer le flux

Activez **Activer le client NTRIP**. En quelques secondes, le panneau d’état doit afficher :

1. **État** : **Diffusion des corrections**, avec **Réponse du serveur** comme `ICY 200 OK`.
2. Le compteur **Messages RTCM transmis** augmente, et **Dernière trame RTCM** affiche *à l’instant*.
3. **Types de messages récents** avec vos constellations, par exemple 1005, 1077, 1087, 1097.
4. Le badge de fix RTK passe de **Fix 3D** à **RTK float**, puis à **RTK fixed** en ciel dégagé.

![Onglet NTRIP / RTK avec le panneau d’état indiquant Désactivé et des compteurs à zéro, et la carte Qualité GPS indiquant Pas de fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Le panneau d’état et la carte Qualité GPS, affichés ici avant la configuration d’un serveur (Désactivé, pas de fix GPS). Une fois les corrections reçues, ce sont les champs à surveiller.*

La carte **Qualité GPS** ajoute la précision annoncée par le récepteur et une **Stabilité de position (1σ)** mesurée, qui ne dépend pas de l’estimation propre du récepteur. Le tableau de bord affiche l’état sous **Corrections RTK** et le type de fix sous **GPS**.

## Préréglages

```text
Hôte du serveur    rtk2go.com
Port               2101
TLS                off
Nom d’utilisateur  you@example.com
Mot de passe       (vide)
Point de montage   le plus proche, dans Parcourir les points de montage
```

```text
Hôte du serveur    nom d’hôte du fournisseur
Port               2101 (parfois 2102 ou 443)
TLS                selon le fournisseur
Nom d’utilisateur  compte du fournisseur
Mot de passe       mot de passe du fournisseur
Point de montage   le point de montage VRS du fournisseur
GGA en amont       activé, 10 s, position en direct du contrôleur de vol
```

## Bon à savoir

- Les corrections passent par la même liaison MAVLink que la télémétrie : la liaison avec le contrôleur de vol doit donc être active.
- Après une coupure brève d’internet, les corrections reprennent en quelques secondes. Si le serveur ne répond plus, UAVcast-Pro se reconnecte tout seul.
- La précision baisse avec la distance à la station de base. Choisissez le point de montage le plus proche, ou utilisez un service VRS.

## Dépannage

Bloqué sur **Connexion en cours**, une réponse `401`, aucune donnée RTCM ou pas de fix RTK : voir [Corrections RTK non reçues](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/). Tous les réglages de cette page sont décrits dans [NTRIP / RTK](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/fr/guides/rtk-ntrip-caster/
