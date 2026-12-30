# Matériel requis

> Raspberry Pi ou PC Linux, contrôleur de vol, caméra et modem 4G/LTE compatibles avec UAVcast-Pro, ainsi que le câblage, l'alimentation et le stockage requis.

UAVcast-Pro fonctionne sur un ordinateur compagnon Linux 64 bits relié à n'importe quel contrôleur de vol MAVLink (ArduPilot ou PX4). Ajoutez une caméra pour la vidéo et un modem 4G/LTE pour les vols hors de portée du Wi-Fi. Un Raspberry Pi 4 ou 5 avec une caméra Pi et un modem USB est la configuration la plus courante.

## Ordinateur compagnon

UAVcast-Pro s'installe sur toute carte ou tout PC Linux **64 bits** doté d'un processeur **arm64** ou **amd64 (x86-64)**, sous Raspberry Pi OS, Debian ou Ubuntu. Les systèmes 32 bits (`armv7l`, `i686`) ne sont pas pris en charge.

| Carte | État | Remarques |
| --- | --- | --- |
| Raspberry Pi 5 | Pris en charge | Pas d'encodeur H.264 matériel. La vidéo est encodée par logiciel : surveillez l'indicateur **Charge système** sur la page Caméra avec de fortes résolutions ou deux flux. |
| Raspberry Pi 4 | Pris en charge, recommandé | Bon équilibre entre processeur, consommation et prix. 2 Go de RAM ou plus. |
| Raspberry Pi 3 / 3B+ | Pris en charge | Convient à la télémétrie et à un flux 720p. L'installation prend environ 30 minutes. |
| Raspberry Pi Zero 2 W | Pris en charge | Le plus petit et le plus léger. L'installation prend environ 30 minutes ; gardez une vidéo modeste. |
| Raspberry Pi Compute Module 3+/4 | Pris en charge | Identique au modèle Pi correspondant. |
| NVIDIA Jetson, Orange Pi, Banana Pi et autres cartes arm64 | Pris en charge | Utilisez l'image 64 bits Ubuntu ou Debian du fabricant. UAVcast-Pro reconnaît ces cartes et propose leurs ports série pour le contrôleur de vol. Utilisez une caméra USB (les caméras CSI du Raspberry Pi nécessitent un Pi). |
| PC x86-64 (Intel NUC, mini PC, portable) | Pris en charge | Utilise la version amd64. Les adaptateurs série USB apparaissent sous `/dev/ttyUSB*` ou `/dev/ttyACM*`. |

Exécutez `uname -m` sur la carte pour vérifier l'architecture. Vous devez obtenir `aarch64` ou `x86_64`.

> **Cartes arm64 autres que Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi et les autres cartes arm64 qui ne sont pas un Raspberry Pi nécessitent UAVcast-Pro 6.5.3 ou une version ultérieure. Les anciens installateurs s'arrêtent sur ces cartes avec *Device is not a Raspberry Pi*.

### Stockage

- **500 Mo libres minimum** sur le disque système, sinon l'installateur s'arrête. Une carte de 8 Go ou plus est le minimum pratique ; prenez-en une de 32 Go ou plus si vous enregistrez la vidéo sur le drone.
- Utilisez une bonne carte microSD classée A1 ou A2, ou démarrez sur un SSD. Les enregistrements peuvent aussi être écrits sur une clé USB ou un SSD (voir [Enregistrements](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/)).

> **La licence est liée au périphérique de stockage**
>
> UAVcast-Pro identifie un appareil par le numéro de série de son processeur et celui du disque de démarrage (carte SD ou SSD). Passer sur une nouvelle carte SD revient à un nouvel appareil. Commencez par désenregistrer l'ancien. Voir [Changer de matériel](https://docs.uavmatrix.com/fr/get-started/license-activation/#move-to-new-hardware).

### Alimentation

Le Raspberry Pi a besoin d'une alimentation stable de **5.1 V** capable de fournir le Pi et tout ce qui est branché sur ses ports USB. Un modem 4G peut consommer bien plus de 500 mA à l'émission, et une caméra USB ajoute encore de la consommation.

- Alimentez le Pi avec un BEC ou un régulateur 5 V dédié, dimensionné pour toute la charge. Le port TELEM ou USB du contrôleur de vol ne peut pas alimenter le Pi.
- Si le modem fait chuter la tension du Pi, alimentez-le avec un hub USB alimenté ou une alimentation 5 V séparée.
- Vérifiez la ligne **Alimentation** sur le [tableau de bord](https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/). *Tension trop basse - utilisez une alimentation plus puissante* signifie que le Pi est sous-alimenté à cet instant. *Ralenti (chaleur ou alimentation)* signifie que le processeur est bridé.

## Contrôleur de vol

UAVcast-Pro fonctionne avec **n'importe quel contrôleur de vol MAVLink** : ArduPilot (Copter, Plane, Rover, Sub) et PX4, sur les familles Pixhawk et Cube, Matek, Holybro, CUAV, mRo et la plupart des autres cartes. MAVLink 2 est recommandé.

Les noms des modes de vol et les boutons de mode (dans la carte de vol et dans Fleet Manager) reprennent les modes d'ArduPilot pour Copter, Plane, Rover et Sub. Avec un contrôleur de vol PX4, la télémétrie, la vidéo, le routage vers les stations sol, la carte et le HUD fonctionnent de la même façon ; changez les modes de vol PX4 depuis votre station sol.

Connectez-le de l'une des deux façons suivantes :

| Liaison | Câblage | Quand l'utiliser |
| --- | --- | --- |
| **USB** | Câble USB reliant le port USB du contrôleur de vol à l'ordinateur compagnon. | Le plus simple. Aucun débit en bauds à régler. Utilisez un câble de données court et de bonne qualité. |
| **UART / Série** | Port TELEM TX → RX de l'ordinateur, RX → TX de l'ordinateur, GND → GND. Ou un câble USB-série (FTDI). | Quand le port USB sert à autre chose, ou pour une installation plus propre. Activez MAVLink sur ce port : `SERIALx_PROTOCOL = 2` (MAVLink2) sur ArduPilot, `MAV_x_CONFIG` sur PX4. |

**Raspberry Pi uniquement :** l'UART GPIO est `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). L'installateur le libère pour le contrôleur de vol : il désactive la console de connexion série et, sur Pi 3, 4 et Zero 2 W, il déplace le Bluetooth hors de l'UART. Ne reliez jamais la broche 5 V du contrôleur de vol au Pi lorsque les deux ont leur propre alimentation.

Sur les autres cartes, utilisez l'UART de la carte (par exemple `ttyTHS*` sur Jetson, `ttyS*` sur Orange Pi) ou un adaptateur USB-série.

| Port TELEM du contrôleur de vol | Connecteur GPIO du Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), broche 10 |
| RX | GPIO 14 (TXD), broche 8 |
| GND | GND, par exemple broche 6 |

Le TX va toujours sur le RX. Laissez la broche 5 V du port TELEM non connectée.

UAVcast-Pro détecte automatiquement le port et le débit. Voir [Connecter le contrôleur de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/).

## Caméras

| Caméra | Remarques |
| --- | --- |
| Modules caméra Raspberry Pi (v1, v2, v3, HQ, Global Shutter) et autres caméras CSI libcamera | La latence la plus faible. Les Raspberry Pi 5 et les Compute Modules peuvent faire tourner deux caméras CSI. |
| Webcams USB (UVC) comme la Logitech C920 ou la C615 | Branchez et utilisez. Détectées comme `/dev/video*`. |
| Sources HDMI (GoPro, nacelles de caméra) | Via un pont HDMI vers CSI (détecté comme caméra CSI) ou une clé de capture HDMI USB (détectée comme caméra USB). |
| Caméras IP et nacelles en RTSP | Ajoutées comme [caméra réseau](https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/). |
| Toute autre source que GStreamer peut lire | Via un [pipeline personnalisé](https://docs.uavmatrix.com/fr/uavcast-pro/camera/custom-pipeline/). |

Deux caméras peuvent fonctionner en même temps, soit commutées depuis un canal RC, soit diffusées ensemble. Voir [Deux caméras et commutation RC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/). Pour le son, tout microphone USB ou webcam avec micro intégré convient. Voir [Audio](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/).

## Modems 4G/LTE

UAVcast-Pro prend en charge deux types de modems USB :

| Type | Fonctionnement | Exemples |
| --- | --- | --- |
| **HiLink** | Le modem est un petit routeur. Il apparaît comme une carte réseau (en général `eth1` ou `usb0`) et se connecte tout seul. Rien à configurer dans UAVcast-Pro. | Huawei E3372**h** (firmware HiLink), E8372, la plupart des clés « LTE USB avec interface web » |
| **Traditionnel (PPP)** | Géré par ModemManager et NetworkManager. UAVcast-Pro le connecte, trouve l'APN et se reconnecte après les coupures. | Huawei E3372**s** (firmware stick), Quectel EC25 / EG25 / EM06 et modules Sierra Wireless dans un adaptateur USB |

Tout modem présent dans la [liste des appareils pris en charge par ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) devrait fonctionner en mode Traditionnel (PPP). Utilisez une carte SIM avec un forfait de données mobiles adapté à votre région, et vérifiez si votre opérateur bloque le trafic entrant (un VPN contourne ce blocage). Voir [Modem cellulaire](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/).

## Ordinateur de la station sol

Tout ordinateur qui fait tourner Mission Planner, QGroundControl ou une autre station sol MAVLink. Par défaut, il reçoit la télémétrie sur UDP 14550 et la vidéo sur UDP 5600. Pour la vidéo dans Mission Planner, il faut installer GStreamer ; QGroundControl l'intègre déjà.

Source: https://docs.uavmatrix.com/fr/get-started/hardware-requirements/
