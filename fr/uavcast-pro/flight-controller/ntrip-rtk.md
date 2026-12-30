# Corrections NTRIP / RTK

> Diffusez des corrections RTCM3 depuis un serveur NTRIP vers votre contrôleur de vol via la 4G/LTE, pour un positionnement RTK Fixed. Serveur, point de montage, VRS et réglages GGA.

UAVcast-Pro intègre un client NTRIP. Il se connecte à un serveur NTRIP v1 ou v2 via la liaison Internet du drone, reçoit les corrections RTCM3 et les transmet au contrôleur de vol sous forme de messages MAVLink `GPS_RTCM_DATA`, comme le fait « Inject GPS » de Mission Planner, mais depuis le drone lui-même. Vous n’avez besoin ni de station sol ni de station de base sur place. Ouvrez-le sous **Contrôleur de vol → NTRIP / RTK**.

## Avant de commencer

- Un GPS compatible RTK sur le contrôleur de vol : un récepteur multifréquence à mesure de phase de porteuse, comme un u-blox F9P, un Holybro H-RTK, un CUAV C-RTK, un Here3+ ou un Septentrio Mosaic. Un GPS M8/M10 standard ignore les corrections.
- Un compte auprès d’un serveur NTRIP : un réseau CORS national, un service commercial (Trimble, Hexagon, Topcon et d’autres) ou [RTK2go](http://rtk2go.com/). Il vous faut l’hôte, le port, le point de montage et, en général, un nom d’utilisateur et un mot de passe.
- Une connexion Internet sur le drone, et un contrôleur de vol connecté.

## Configurer le client NTRIP

1. Allez dans **Contrôleur de vol → NTRIP / RTK**.
2. Sous **Serveur**, saisissez l’**Hôte du serveur** (par exemple `ntrip.example.com`) et le **Port** (`2101` pour la plupart des serveurs).
3. Saisissez le **Nom d'utilisateur** et le **Mot de passe** sous **Authentification**. Sélectionnez **Tester la connexion** pour les vérifier : *Le serveur a accepté les identifiants.*
4. Sélectionnez **Parcourir les points de montage**, choisissez le plus proche dans la liste et sélectionnez **Sélectionner**. Vous pouvez aussi le saisir dans **Point de montage**.
5. Si le point de montage est un flux VRS ou « base la plus proche » (la colonne **NMEA** indique **Obligatoire**), gardez **Envoyer le GGA en amont** activé.
6. Activez **Activer le client NTRIP**.

La carte **État** passe à **Diffusion des corrections** et affiche **Total reçu**, **Débit**, **Dernière trame RTCM** et **Types de messages récents**. Par ciel dégagé, le **Type de fix** du contrôleur de vol passe de **Fix 3D** à **RTK float**, puis à **RTK fixed**, en général en une ou deux minutes.

![Onglet NTRIP / RTK avec le panneau d'état affichant Désactivé et des compteurs à zéro, et la carte de qualité GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Contrôleur de vol → NTRIP / RTK avant de configurer un serveur : état Désactivé, compteurs à zéro et pas de fix GPS.*

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Activer le client NTRIP** | Désactivé | Activé, désactivé |  |
| **Hôte du serveur** | vide | nom d’hôte ou adresse IP | Obligatoire. |
| **Port** | `2101` | 1–65535 | Certains serveurs TLS utilisent 2102 ou 443. |
| **Point de montage** | vide | nom du point de montage du serveur | Obligatoire. Utilisez **Parcourir les points de montage** pour lire la table des sources du serveur. |
| **Utiliser TLS (HTTPS)** | Désactivé | Activé, désactivé | Pour les serveurs qui exigent TLS. La plupart des serveurs publics utilisent du TCP simple. |
| **Nom d'utilisateur** / **Mot de passe** | vide |  | Laissez vide pour les serveurs anonymes. RTK2go veut une adresse e-mail réelle comme nom d’utilisateur, et aucun mot de passe. |
| **Envoyer le GGA en amont** | Activé | Activé, désactivé | Envoie votre position en NMEA `$GPGGA`, pour que les serveurs VRS et « point le plus proche » puissent calculer des corrections pour votre position. |
| **Intervalle d'envoi (secondes)** | `10` | secondes | Fréquence d’envoi du GGA. |
| **Source de position** | **Position en direct du contrôleur de vol** | **Position en direct du contrôleur de vol**, **Position manuelle fixe** |  |
| **Latitude** / **Longitude** / **Altitude (m)** | `0` |  | Position manuelle. Sert aussi de repli tant que le contrôleur de vol n’a pas de fix GPS. |

## Lire la carte Qualité GPS

**Qualité GPS** affiche le fix en direct du contrôleur de vol, ainsi qu’une mesure qui ne repose pas sur l’estimation propre du récepteur :

- **Type de fix** et **Satellites**.
- **Précision horizontale** et **Précision verticale** : l’estimation du récepteur lui-même.
- **Stabilité de position (1σ)** : de combien la position bouge réellement quand le drone reste immobile, mesuré sur une courte fenêtre. Elle affiche **En mouvement** en vol.
- **Dernière correction** : temps écoulé depuis la dernière trame RTCM transmise. Si ce chiffre n’arrête pas d’augmenter, les corrections se sont arrêtées.

Si vous voyez **Aucun statut RTK du récepteur**, le contrôleur de vol n’a jamais signalé de statut RTK. En général, le GPS n’est pas compatible RTK. Les corrections sont tout de même transmises.

## Sur une liaison 4G

Les corrections sont petites (en général de 1 à 5 kbit/s) : elles tiennent facilement à côté de la télémétrie et de la vidéo. Après une courte coupure Internet, le client se reconnecte en quelques secondes. Une connexion au serveur silencieuse est détectée en 15 secondes, puis rouverte.

Le [tableau de bord](https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/) affiche l’état du client dans la ligne **Corrections RTK**.

## Dépannage

| Symptôme | Vérifier |
| --- | --- |
| État **Erreur**, **Réponse du serveur** affiche `401` | Nom d’utilisateur ou mot de passe incorrect, ou compte non autorisé sur ce point de montage. |
| **Connecté**, mais aucune trame RTCM | Le point de montage a besoin du GGA. Activez **Envoyer le GGA en amont** et vérifiez que le contrôleur de vol a un fix 3D, ou définissez une position manuelle. |
| Des trames RTCM arrivent, mais le fix reste à **Fix 3D** | Le GPS n’est pas compatible RTK, ou les systèmes GNSS du point de montage ne correspondent pas à votre récepteur. Vérifiez la colonne **GNSS** de la table des sources. |
| **RTK float**, jamais **RTK fixed** | Base trop éloignée (visez moins de 20 à 30 km), vue du ciel médiocre ou multitrajet. Essayez un point de montage plus proche. |

Le **Journal du service NTRIP** en bas de la page affiche chaque connexion, reconnexion et réponse du serveur.

Autres vérifications : [Corrections RTK non reçues](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/
