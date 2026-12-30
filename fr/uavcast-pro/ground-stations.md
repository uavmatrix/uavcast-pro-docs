# Stations sol

> Ajoutez des destinations de station au sol dans UAVcast-Pro pour envoyer la télémétrie MAVLink (UDP 14550) et la vidéo H.264 (UDP 5600) vers Mission Planner, QGroundControl ou plusieurs PC.

Une destination indique à UAVcast-Pro où envoyer la télémétrie et la vidéo. Chacune se compose d’une adresse IP, d’un port de télémétrie et d’un port vidéo. UAVcast-Pro envoie vers toutes les destinations activées en même temps, en UDP : Mission Planner sur un ordinateur portable et QGroundControl sur une tablette peuvent donc recevoir le drone en même temps. Ouvrez **Stations sol** dans la barre latérale.

![Page Stations sol avec deux cartes de destination et le bouton Ajouter une destination](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Deux cartes de destination : une désactivée et vide, et une destination activée avec la télémétrie et la vidéo activées.*

## Ajouter une destination

1. Sélectionnez **Ajouter une destination**. Une nouvelle carte apparaît. (Une installation neuve contient déjà une carte vide.)
2. Saisissez un **Nom**, par exemple `Pilot laptop`.
3. Saisissez l’adresse IPv4 de l’ordinateur de la station au sol dans **IP ou hôte de destination**, puis appuyez sur Entrée. Une coche verte indique que c’est enregistré.
4. Vérifiez le **Port de télémétrie** (par défaut `14550`) et le **Port vidéo** (par défaut `5600`). Utilisez les ports sur lesquels votre station au sol écoute.
5. Activez **Activer la télémétrie** et, si vous voulez la vidéo, **Activer la vidéo**.

Chaque champ s’enregistre quand vous appuyez sur Entrée ou quand vous le quittez. Il n’y a pas de bouton Enregistrer. Le routage de la télémétrie prend la modification en compte en quelques secondes.

> **Utilisez une adresse IPv4, pas un nom d’hôte**
>
> Malgré le libellé **IP ou hôte de destination**, UAVcast-Pro n’accepte qu’une adresse IPv4, comme `192.168.1.20`, ou une adresse VPN, comme `10.147.17.5`. Les noms d’hôte sont refusés avec *Enter a valid IPv4 address, for example 192.168.1.10.*

## Quelle adresse IP utiliser

| Emplacement de la station au sol | À utiliser |
| --- | --- |
| Même réseau Wi-Fi ou Ethernet que le drone | L’adresse LAN de la station au sol, par exemple `192.168.1.20`. |
| N’importe où, en 4G/LTE | L’adresse **VPN** de la station au sol (votre propre réseau ZeroTier ou Tailscale). Voir [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/). |
| Plusieurs ordinateurs | Une destination par ordinateur. |

## Réglages de destination

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Activer le point de terminaison** | Activé | Activé, désactivé | Interrupteur général. Désactivé, il arrête la télémétrie, la vidéo et l’audio vers cette destination, mais conserve ses réglages. |
| **Nom** | vide | jusqu’à 49 caractères | Affiché sur la carte et dans le tableau de bord. |
| **IP ou hôte de destination** | vide | Adresse IPv4 | Obligatoire avant d’activer la télémétrie ou la vidéo. |
| **Port de télémétrie** | `14550` | 1–65535 | Port UDP sur lequel la station au sol écoute le MAVLink. |
| **Port vidéo** | `5600` | 1–65535 | Port UDP pour la vidéo H.264 RTP (caméra 1). |
| **Port vidéo (caméra 2)** | vide = Port vidéo + 1 | 1–65535 | Affiché uniquement lorsque le [double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/) est activé. |
| **Activer la vidéo** | Désactivé | Activé, désactivé | Envoie le flux caméra vers cette destination. |
| **Activer la télémétrie** | Désactivé | Activé, désactivé | Envoie le MAVLink vers cette destination et accepte en retour ses commandes. |
| **Lecture seule** | Désactivé | Activé, désactivé | Nécessite **Activer la télémétrie**. La station au sol reçoit la télémétrie, mais ne peut rien modifier sur le véhicule : les commandes, l’armement, les changements de mode, les écritures de paramètres, les écritures de missions, la surcharge RC et le pilotage manuel depuis elle sont bloqués. Cela s’applique à partir d’UAVcast-Pro 6.5.3 ; sur les versions antérieures, Lecture seule ne bloque pas les écritures de paramètres. |

L’audio, lorsque vous activez **Envoyer l'audio aux stations sol** sur la page Caméra, est envoyé à chaque destination qui reçoit la vidéo, sur le **Port vidéo + 2** (par exemple `5602`). Voir [Audio](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/).

Chaque destination occupe donc trois ports côté vidéo : le **Port vidéo**, + 1 (caméra 2) et + 2 (audio). Si deux destinations pointent vers le même ordinateur, espacez leurs ports vidéo de 3, par exemple `5600` et `5603`. Voir [Deux stations sur un même ordinateur](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Configurer le côté récepteur

Choisissez le programme que vous utilisez au sol. Chaque page donne les réglages exacts, l’étape du pare-feu et les solutions aux erreurs courantes.

| Station au sol | Télémétrie | Vidéo | Page |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | Source GStreamer sur 5600 | [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, se connecte seul | UDP h.264 sur 5600 | [QGroundControl](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/qgroundcontrol/) |
| Tablette ou téléphone Android | QGroundControl, UDP 14550 | UDP h.264 sur 5600 | [Android](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/android/) |
| GStreamer sous Windows | – | `gst-launch-1.0` sur 5600 | [GStreamer sous Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer sous Linux | – | `gst-launch-1.0` sur 5600 | [GStreamer sous Linux](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer sous macOS | – | `gst-launch-1.0` sur 5600 | [GStreamer sous macOS](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, ou récupération du RTSP depuis le drone | – | Fichier SDP, ou RTSP sur 8554 | [VLC et RTSP](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Ce qu’envoie le drone

| Flux | Format | Port sur la station au sol |
| --- | --- | --- |
| Télémétrie | MAVLink en UDP | **Port de télémétrie** (par défaut `14550`) |
| Vidéo caméra 1 | H.264 en RTP, type de charge utile 96, en UDP | **Port vidéo** (par défaut `5600`) |
| Vidéo caméra 2 (double flux) | H.264 en RTP, type de charge utile 96, en UDP | **Port vidéo (caméra 2)** (par défaut Port vidéo + 1, `5601`) |
| Audio (facultatif) | Opus en RTP, type de charge utile 97, 48 kHz, en UDP. Avec [AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac) : type de charge utile 98 | Port vidéo + 2 (`5602`) |

Le drone envoie chaque flux vers la destination. Rien n’a besoin de se connecter au drone, mais le pare-feu de la station au sol doit laisser entrer les paquets UDP.

## Plusieurs stations au sol

Ajoutez une destination par ordinateur. Si deux stations au sol tournent sur le **même** ordinateur (par exemple QGroundControl et un outil de journalisation), donnez-leur des ports de télémétrie différents, comme `14550` et `14551`, et réglez chaque application sur son port.

Utilisez **Lecture seule** pour les observateurs, les opérateurs de charge utile ou un second écran : ils voient tout, mais ne peuvent pas commander le véhicule.

## Approuver une liaison directe depuis Fleet Manager

Lorsque le drone est associé à Fleet Manager, vous pouvez laisser une station sol MavCraft l’atteindre par la liaison directe du drone. Une demande en attente apparaît sur cette page sous **Liaison directe** : sélectionnez **Autoriser** et confirmez le code à 6 chiffres pour l’approuver. Voir [Connecter une station sol à Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).

## Vérifier que les données circulent

- La ligne **Station sol** du [tableau de bord](https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/) affiche *Sending · 16 packets/s* ou *Sending to 2 · … packets/s*.
- **Contrôleur de vol → Connexion → Vérification de la connexion** liste chaque destination avec son débit de paquets.
- *1 configurée · en attente du contrôleur de vol* signifie que la destination est correcte, mais qu’aucune télémétrie n’arrive encore du contrôleur de vol.

Les utilisateurs en lecture seule voient cette page mais ne peuvent pas la modifier.

## Dépannage

- [Aucune télémétrie dans la station au sol](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/)
- [Aucune vidéo dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/
