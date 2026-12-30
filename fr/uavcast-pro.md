# UAVcast-Pro

> Référence de l’interface web d’UAVcast-Pro : tableau de bord, contrôleur de vol, carte de vol, stations sol, caméra, modem, VPN, appairage Fleet Manager, utilisateurs et réglages.

Cette section explique chaque page de l’interface web d’UAVcast-Pro, dans l’ordre de la barre latérale de l’application. Chaque page indique à quoi sert l’écran, comment le configurer, et liste chaque réglage avec sa valeur par défaut. Vous découvrez UAVcast-Pro ? Commencez par le [démarrage rapide](https://docs.uavmatrix.com/fr/get-started/quick-start/).

## Opérations

[Tableau de bordÉtat du contrôleur de vol, du GPS, des liaisons, de la vidéo et de l’alimentation d’un seul coup d’œil.](https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/)[Flux de donnéesTableaux de bord en direct personnalisés pour toute valeur MAVLink ou de capteur.](https://docs.uavmatrix.com/fr/uavcast-pro/data-streams/)[Contrôleur de volLiaison USB ou UART avec détection automatique du port et du débit, NTRIP/RTK et injecteurs.](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/)[Carte de volCarte en direct, HUD de cockpit, armement et désarmement, modes de vol, missions, radio, inspecteur et analyse des journaux.](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/)[Stations sol et vidéoDestinations, et configuration pas à pas de Mission Planner, QGroundControl, GStreamer, Android et VLC.](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/)

## Connectivité

[ModemModems 4G/LTE HiLink et classiques, avec APN automatique.](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/)[Réseau privé virtuelVotre propre réseau Tailscale ou ZeroTier, pour que la télémétrie et la vidéo passent en 4G.](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/)[DNS dynamiqueGarder un nom d’hôte pointé vers l’adresse IP publique du drone.](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/dynamic-dns/)[RéseauxInterfaces et priorité entre Wi-Fi et modem.](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/networks/)

## Médias

[Réglages de la caméraCaméras CSI et USB, résolution, débit, H.264 à faible latence en UDP.](https://docs.uavmatrix.com/fr/uavcast-pro/camera/)[Deux camérasChangement par canal RC ou double flux.](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/)[AudioSon du micro dans l’aperçu et vers les stations sol.](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/)[EnregistrementsEnregistrement vidéo et télémétrie sur le drone, avec revue de vol.](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/)

## Gestion

[Gestion de flotteAppairer le drone avec UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/)[UtilisateursConnexion administrateur et utilisateurs en lecture seule.](https://docs.uavmatrix.com/fr/uavcast-pro/users/)[ApplicationPort, langue, journaux pour le support, sauvegarde et restauration de la base.](https://docs.uavmatrix.com/fr/uavcast-pro/application-settings/)

## Ports en un coup d’œil

| Port | Sens | Usage |
| --- | --- | --- |
| TCP 80 | Navigateur → drone | Interface web (configurable) et injecteurs HTTP |
| UDP 14550 | Drone → station sol | Télémétrie MAVLink (par destination, configurable) |
| UDP 5600 | Drone → station sol | Vidéo, caméra 1 (par destination, configurable) |
| UDP 5601 | Drone → station sol | Vidéo, caméra 2 avec double flux (Port vidéo + 1 par défaut) |
| UDP 5602 | Drone → station sol | Audio (Port vidéo + 2) |
| TCP 8889, UDP 8189 | Navigateur → drone | Aperçu en direct (signalisation et média WebRTC) |
| TCP 8883 | Drone → Fleet Manager | Connexion à Fleet Manager (MQTT sur TLS) |
| TCP 2101 | Drone → serveur NTRIP | Corrections RTK (port du serveur) |
| UDP 14600 | Capteur → drone | Injecteur UDP (par défaut, configurable) |

Source: https://docs.uavmatrix.com/fr/uavcast-pro/
