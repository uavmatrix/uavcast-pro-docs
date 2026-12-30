# Matériel pris en charge

> Cartes, systèmes d'exploitation, contrôleurs de vol, caméras, modems LTE et récepteurs RTK compatibles avec UAVcast-Pro v6 : Raspberry Pi, Jetson et autres cartes arm64, PC x86.

UAVcast-Pro v6 fonctionne sur tout ordinateur Linux 64 bits sous Raspberry Pi OS, Debian ou Ubuntu, en **arm64** ou **amd64** (cartes arm64 autres qu'un Raspberry Pi à partir d'UAVcast-Pro 6.5.3). Les tableaux ci-dessous listent ce qui est détecté et testé. Pour les alimentations, le câblage et les conseils d'achat, voir [Matériel requis](https://docs.uavmatrix.com/fr/get-started/hardware-requirements/).

## Ordinateurs compagnons

| Carte | Architecture | Port série pour TELEM | Remarques |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | UART GPIO (`uart0`) | Meilleures performances vidéo. Nécessite un refroidissement actif pour un encodage continu. |
| Raspberry Pi 4 | arm64 | UART GPIO | Choix polyvalent recommandé. |
| Raspberry Pi 3 | arm64 | UART GPIO | Convient à la télémétrie et à une caméra avec des réglages modérés. |
| Raspberry Pi Zero 2 W | arm64 | UART GPIO | Fonctionne, mais l'installation est lente et la vidéo limitée. Une caméra, basse résolution. |
| Raspberry Pi Compute Module | arm64 | Selon la carte porteuse | Prise en charge par l'installateur corrigée en v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` sur le connecteur 40 broches | Caméras USB. Le serveur caméra ne gère pas les caméras CSI Jetson : elles nécessitent un **Pipeline personnalisé** écrit à la main. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, selon le modèle | Caméras USB. L'UART doit parfois être activé dans l'arbre de périphériques (device tree). |
| Banana Pi et autres cartes arm64 | arm64 | Selon le modèle | Caméras USB. |
| Mini PC x86, Intel NUC, portable | amd64 | Adaptateur USB-série | Caméras USB. |

> **Cartes arm64 autres que Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi et les autres cartes arm64 qui ne sont pas un Raspberry Pi nécessitent UAVcast-Pro 6.5.3 ou une version ultérieure. Les anciens installateurs s'arrêtent sur ces cartes avec *Device is not a Raspberry Pi*.

**Raspberry Pi uniquement :** les caméras CSI (rpicam/libcamera) nécessitent un Raspberry Pi, et sur un Pi l'installateur active l'UART, retire la console série et, sur Pi 3/4/Zero 2 W, désactive le Bluetooth afin que l'UART complet soit libre.

## Systèmes d'exploitation

| Système | État |
| --- | --- |
| Raspberry Pi OS (64 bits) | Recommandé sur Raspberry Pi. Requis pour les caméras CSI. |
| Debian (64 bits) | Pris en charge. |
| Ubuntu (64 bits), y compris Ubuntu pour Raspberry Pi | Pris en charge. Les caméras CSI sur un Pi ne fonctionnent pas sous Ubuntu, car la pile caméra du Raspberry Pi n'est pas fournie en paquets ; les caméras USB fonctionnent. |
| Tout système 32 bits | **Non pris en charge.** L'installateur s'arrête avec *No installation candidate*. |

## Contrôleurs de vol

UAVcast-Pro v6 fonctionne avec tout contrôleur de vol MAVLink, par USB ou par un port TELEM : ArduPilot (Copter, Plane, Rover, VTOL et autres types de véhicules) et PX4, sur les cartes des familles Pixhawk et Cube, Matek, Holybro, CUAV et d'autres. Les noms des modes de vol et les boutons de mode de la carte de vol et de Fleet Manager suivent ArduPilot ; avec PX4, changez de mode depuis votre station sol.

## Caméras

| Type | Exemples | Remarques |
| --- | --- | --- |
| CSI Raspberry Pi | Camera Module 2 et 3, HQ Camera, autres capteurs libcamera (imx219, imx708 …) | Raspberry Pi OS ou Debian. Deux caméras CSI sur les cartes à deux connecteurs (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 et la plupart des webcams UVC | Tout système. |
| Caméras réseau | Caméras IP et nacelles en RTSP (H.264, H.265, MJPEG) | Ajoutées comme [caméra réseau](https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/). |
| Autres sources | Capture HDMI | Via un **Pipeline personnalisé**. |

Jusqu'à deux caméras, commutées ou diffusées en même temps. Audio provenant d'un microphone USB ou du microphone intégré d'une caméra.

## Modems LTE / 4G

| Type | Fonctionnement | Exemples |
| --- | --- | --- |
| **HiLink** | Le modem est un petit routeur et apparaît comme une carte réseau (pilotes `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Traditionnel (PPP)** | Géré par ModemManager ; UAVcast-Pro le connecte, choisit l'APN et se reconnecte | Huawei E3372s, modules Quectel et Sierra Wireless sur supports USB |

Les modems Traditionnels doivent être pris en charge par ModemManager : voir la [liste des appareils pris en charge par ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Choisissez un modèle dont les bandes correspondent à votre opérateur.

## Récepteurs GPS RTK

Les corrections NTRIP nécessitent un récepteur compatible RTK (à phase de porteuse) sur le contrôleur de vol, par exemple des modules basés sur le u-blox ZED-F9P, CubePilot Here3+ ou Septentrio Mosaic. Les modules de navigation standard comme M8N, M9N ou M10 ne peuvent pas utiliser les corrections RTK.

Source: https://docs.uavmatrix.com/fr/reference/supported-hardware/
