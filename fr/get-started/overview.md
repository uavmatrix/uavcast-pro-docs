# Qu'est-ce qu'UAVcast-Pro ?

> UAVcast-Pro transforme un Raspberry Pi ou un ordinateur Linux embarqué en liaison 4G/LTE pour la télémétrie MAVLink et la vidéo H.264. Découvrez son fonctionnement avec Fleet Manager.

UAVcast-Pro est un logiciel pour l'ordinateur compagnon de votre drone, en général un Raspberry Pi. Il lit le MAVLink de n'importe quel contrôleur de vol MAVLink (ArduPilot ou PX4), diffuse la vidéo H.264 d'une ou deux caméras, et envoie les deux à votre station de contrôle au sol par Wi-Fi, Ethernet ou modem 4G/LTE. Vous le configurez et le surveillez depuis une interface web qui fonctionne sur le drone.

UAVmatrix Fleet Manager est le tableau de bord cloud qui l'accompagne. Appairez un drone exécutant UAVcast-Pro avec Fleet Manager et vous pouvez voir toute la flotte sur une seule carte, ouvrir un terminal distant, planifier des missions et router la vidéo et la télémétrie vers les stations sol sans redirection de ports. Fleet Manager est inclus dans chaque licence UAVcast-Pro.

## Comment les éléments se connectent

```text
 Contrôleur de vol ──USB/UART──►  Ordinateur compagnon avec UAVcast-Pro
 (ArduPilot, PX4)                  │  routeur MAVLink, serveur caméra, modem,
 Caméra(s) ──CSI/USB────────────►  │  VPN, client NTRIP, enregistreur, interface web
                                   │
                                   ├── UDP 14550 (télémétrie) ─┐
                                   ├── UDP 5600  (vidéo)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   sur LAN, VPN ou 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optionnel)
```

- **Sur le drone** : UAVcast-Pro gère le port série du contrôleur de vol et transmet le MAVLink à chaque station sol que vous ajoutez. Le serveur caméra encode le H.264 et envoie du RTP en UDP vers ces mêmes stations sol. Rien n'écoute les connexions de télémétrie entrantes, sauf si vous l'ajoutez.
- **Entre le drone et le sol** : sur un réseau local, l'adresse IP de la station sol suffit. En 4G, le drone n'a pas d'adresse publique : vous mettez donc les deux extrémités sur un VPN. Le [VPN Fleet Manager](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/), inclus dans chaque licence, s'en charge pour vous ; UAVcast-Pro peut aussi rejoindre votre propre réseau Tailscale ou ZeroTier.
- **Dans le cloud** : une fois appairé, le drone maintient une connexion MQTT sortante, authentifiée par certificat, vers Fleet Manager. Voir [Appairer un drone avec Fleet Manager](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/).

## Ce que vous pouvez faire

| Domaine | Fonction | Page |
| --- | --- | --- |
| Télémétrie | Détecte automatiquement le port et le débit du contrôleur de vol, route le MAVLink vers autant de stations sol que souhaité, destinations en lecture seule facultatives | [Contrôleur de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/), [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) |
| Vidéo | Caméras CSI du Raspberry Pi et caméras USB, deux caméras avec commutation RC ou double flux, audio, pipelines GStreamer personnalisés | [Caméra et vidéo](https://docs.uavmatrix.com/fr/uavcast-pro/camera/) |
| Enregistrement | Enregistre la vidéo et la télémétrie de chaque vol sur le drone, avec un lecteur d'analyse de vol | [Enregistrements](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/) |
| Carte de vol | Carte en direct, HUD de pilotage, armement et désarmement, RTL et Loiter, planificateur de mission, inspecteur MAVLink, analyse des journaux | [Carte de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/) |
| Connectivité | Modems 4G/LTE avec APN automatique, VPN Fleet Manager ou votre propre réseau Tailscale ou ZeroTier, DNS dynamique, priorité Wi-Fi ou modem | [Connectivité](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/) |
| RTK | Client NTRIP qui envoie les corrections RTCM3 au contrôleur de vol | [NTRIP / RTK](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/) |
| Données personnalisées | Relie des capteurs et des scripts au MAVLink et les trace sous forme de graphiques | [Injecteurs](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/injectors/), [Flux de données](https://docs.uavmatrix.com/fr/uavcast-pro/data-streams/) |

## Ce qu'il vous faut

- Un ordinateur compagnon Linux 64 bits (arm64 ou amd64). Les Raspberry Pi 3, 4, 5 et Zero 2 W sont le choix le plus courant ; les mini PC x86 conviennent aussi, ainsi que les NVIDIA Jetson, Orange Pi et autres cartes arm64 à partir d'UAVcast-Pro 6.5.3. Voir [Matériel requis](https://docs.uavmatrix.com/fr/get-started/hardware-requirements/).
- Un contrôleur de vol MAVLink : ArduPilot ou PX4. Les boutons de mode de vol reprennent les noms de modes d'ArduPilot.
- Une licence UAVcast-Pro de la [boutique UAVmatrix](https://uavmatrix.com/products/). Voir [Licence et activation](https://docs.uavmatrix.com/fr/get-started/license-activation/).
- Pour les vols hors de portée du Wi-Fi : un modem 4G/LTE et une carte SIM avec données mobiles.

## Étapes suivantes

[Démarrage rapideD'un Raspberry Pi neuf à la télémétrie et à la vidéo dans Mission Planner ou QGroundControl.](https://docs.uavmatrix.com/fr/get-started/quick-start/)[Installer UAVcast-ProUne seule commande sur Raspberry Pi OS, Debian ou Ubuntu (arm64 et amd64).](https://docs.uavmatrix.com/fr/get-started/installation/)[Activer votre licenceActiver sur un appareil, vérifier les emplacements d'appareils et transférer la licence vers un nouveau matériel.](https://docs.uavmatrix.com/fr/get-started/license-activation/)

Source: https://docs.uavmatrix.com/fr/get-started/overview/
