# Ports et protocoles

> Tous les ports utilisés par UAVcast-Pro et Fleet Manager : MAVLink UDP 14550, vidéo UDP 5600, caméra 2 et audio, web, aperçu, RTSP, NTRIP et MQTT 8883.

Utilisez cette page pour configurer les pare-feu de la station sol, du réseau du drone et des réseaux d'entreprise. Les valeurs par défaut sont indiquées ; lorsqu'un port peut être modifié, le réglage est nommé.

## Station sol : trafic entrant

UAVcast-Pro **envoie** la télémétrie et la vidéo à chaque station sol. La station sol n'a besoin que d'accepter l'UDP entrant ; rien n'a besoin d'écouter sur le drone pour cela.

| Port (par défaut) | Protocole | Contenu | Réglage |
| --- | --- | --- | --- |
| **14550** | UDP | Télémétrie MAVLink, dans les deux sens une fois que la GCS répond | **Stations sol → Port de télémétrie** |
| **5600** | UDP | Vidéo : H.264 en RTP, type de charge utile 96 | **Port vidéo** |
| **Port vidéo + 1** (5601) | UDP | Vidéo de la caméra 2 lorsque **Double flux** est activé | **Port vidéo (caméra 2)** (vide = Port vidéo + 1) |
| **Port vidéo + 2** (5602) | UDP | Audio : Opus (type de charge utile 97) ou AAC (98) en RTP, lorsque **Envoyer l'audio aux stations sol** est activé | Suit le **Port vidéo** |

> **Le TCP 5760 est fermé**
>
> Depuis la v6.5.0, le routeur de télémétrie n'écoute plus sur le TCP 5760. Les stations sol se connectent en UDP aux destinations que vous ajoutez.

**Avec les affectations de flux de Fleet Manager**, le premier drone affecté à une station sol utilise 5600/14550, et chaque drone supplémentaire reçoit son propre bloc de ports : un port vidéo, suivi de la place nécessaire pour la caméra 2 et l'audio, et un port de télémétrie. Lisez les ports indiqués sur chaque affectation.

## Drone : services auxquels vous vous connectez

| Port | Protocole | Contenu | Remarques |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Interface web | Modifiable dans **Application → Paramètres → Port du serveur** (80 ou plus). |
| **8889** | TCP (HTTP) | Aperçu en direct dans le navigateur (WebRTC) | Utilisé par **Caméra → Aperçu en direct** et les fenêtres vidéo de la carte de vol. |
| 8189 | UDP | Média WebRTC pour l'aperçu en direct | Valeur par défaut du serveur média. |
| **9996** | TCP (HTTP) | Lecture des enregistrements | Utilisé par la bibliothèque d'enregistrements et le lecteur d'analyse de vol. |
| **8554** | TCP (RTSP) | Copie RTSP du flux caméra (`/camera`, `/camera2`) | Disponible tant que l'aperçu en direct ou l'enregistrement est actif. |
| 8888 | TCP (HTTP) | Copie HLS du flux caméra | Non utilisé par l'interface web. |
| Injecteur HTTP | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Servi sur le port de l'interface web. Voir [Injecteurs](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/injectors/). |
| Injecteur UDP | UDP | Au choix (14600 est une valeur sûre par défaut) | Réglé pour chaque injecteur dans **Contrôleur de vol → Injecteurs**. |

Sur un VPN, ces ports doivent être joignables à l'adresse VPN du drone. Aucune redirection de port n'est nécessaire côté cellulaire.

## Drone : trafic sortant

Le drone ouvre lui-même ces connexions. Les réseaux qui n'autorisent que le trafic web en bloqueront certaines.

| Destination | Port | Protocole | Contenu |
| --- | --- | --- | --- |
| Stations sol | 14550, 5600 (+1, +2) | UDP | Télémétrie, vidéo, audio |
| `uavmatrix.com` | 443 | HTTPS | Activation de la licence et vérifications périodiques |
| `install.uavmatrix.com` | 443 | HTTPS | Installateur et mises à jour |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Appairage avec Fleet Manager |
| Broker Fleet Manager | **8883** | MQTT sur TLS (certificats client) | État, télémétrie et commandes de Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Serveur de connexion du VPN Fleet Manager |
| Votre caster NTRIP | 2101 (ou selon le réglage) | TCP, TLS facultatif | Corrections RTCM |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (et 443 en secours) | UDP | Tunnels VPN |
| Votre fournisseur DNS | 443 | HTTPS | Mises à jour du DNS dynamique |

## Dans le drone (local uniquement)

Ces ports servent entre les services d'UAVcast-Pro et n'ont pas besoin de règles de pare-feu :

| Port | Contenu |
| --- | --- |
| 6379 | Redis, bus de messages interne |
| 12550, 12551 | Routeur de télémétrie vers l'application UAVcast-Pro et vers le client NTRIP |
| 8090 | Écouteur HTTP de l'injecteur (accessible par `/api/inject/…` sur le port 80) |
| 9997 | API du serveur média |
| 5000 | API du service en arrière-plan d'UAVcast-Pro, utilisée par l'interface web |

## Règles de pare-feu pour la station sol

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Ajoutez d'autres ports si vous utilisez d'autres ports de télémétrie ou vidéo, ou plusieurs drones via les affectations de flux de Fleet Manager.

Source: https://docs.uavmatrix.com/fr/reference/ports-and-protocols/
