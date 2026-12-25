# Services, fichiers et options de l'installateur

> Les services systemd installés par UAVcast-Pro, l'emplacement de sa base de données, de ses journaux et de ses enregistrements, les options d'installation d'une version précise et les commandes SSH utiles.

Pour les moments où vous travaillez sur l'appareil en SSH : quels services composent UAVcast-Pro, où sont ses fichiers, et comment installer une version précise.

## Services

UAVcast-Pro fonctionne sous forme d'un ensemble de services systemd. Chacun redémarre automatiquement en cas de panne.

| Service | Fonction |
| --- | --- |
| `uavcast-web` | L'interface web (Node.js). Écoute sur le port 80, sauf si vous avez modifié **Port du serveur**. |
| `uavcast-factory` | API en arrière-plan : licence, modem, VPN, réseau, journaux, stockage des enregistrements et connexion à Fleet Manager. |
| `mavlink-manager` | Liaison avec le contrôleur de vol et routeur de télémétrie vers les stations sol. Démarre sans attendre Internet. |
| `uavcast-camera` | Capture de la caméra, encodage H.264 et flux vidéo UDP. Démarre sans attendre Internet. |
| `mediamtx` | Serveur média pour l'aperçu dans le navigateur, RTSP et les enregistrements. |
| `uavcast-ntrip` | Client NTRIP pour les corrections RTK. |
| `uavcast-dns` | Mise à jour du DNS dynamique. |
| `redis-server` | Bus de messages interne dont dépendent les autres services. |
| `zerotier-one`, `tailscaled` | Clients VPN, installés par l'installateur UAVcast-Pro. |

Commandes utiles :

```bash
sudo systemctl status uavcast-web            # est-il lancé ?
sudo systemctl restart uavcast-camera        # redémarrer un seul service
journalctl -u mavlink-manager -f             # suivre le journal d'un service en direct
journalctl -u uavcast-web --since yesterday  # lire l'historique récent
```

## Fichiers et dossiers

Tout se trouve sous `/opt/uavcast-pro`.

| Chemin | Contenu |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Base de données des réglages (SQLite). Sauvegardez-la depuis **Application → Base de données → Sauvegarder la base de données**. |
| `/opt/uavcast-pro/logs/` | Journaux des services, avec rotation automatique. Téléchargez-les depuis **Application → Journalisation**. |
| `/opt/uavcast-pro/recordings/` | Enregistrements caméra et journaux de télémétrie sur le stockage interne (sauf si **Emplacement de stockage** pointe vers une clé USB ou un autre dossier). |
| `/opt/uavcast-pro/missions/` | Missions enregistrées. |
| `/opt/uavcast-pro/installer.log` | Journal de la dernière installation. |
| `/etc/systemd/system/uavcast-web.service` | Service de l'interface web, y compris `SERVER_PORT`. |

## Options de l'installateur

L'installateur tient en une seule commande. Relancez-la à tout moment pour réparer ou mettre à jour une installation.

```bash
# Installer ou mettre à jour vers la dernière version
curl -fsSL https://install.uavmatrix.com | sudo bash

# Lister les versions disponibles pour l'architecture de cet appareil
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installer une version précise
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Option | Signification |
| --- | --- |
| `-l` | Lister les versions disponibles pour cette architecture (arm64 ou amd64). |
| `-b <version>` | Installer cette version au lieu de la dernière. |

L'installateur détecte l'architecture et le système, installe les paquets système, ZeroTier, Tailscale et les paquets caméra, configure l'UART du Raspberry Pi, met en place les services et démarre l'interface web. Son journal se trouve dans `/opt/uavcast-pro/installer.log`.

Vous pouvez aussi mettre à jour depuis l'interface web : **Application → Mettre à jour l'application**, choisissez une version dans **Sélectionner la version à installer**, puis **Mettre à jour maintenant**.

## Points d'intégration

UAVcast-Pro n'a pas d'API REST publique. Pour l'intégrer, utilisez :

- **MAVLink en UDP** vers chaque destination de station sol (port 14550 par défaut), pour tout logiciel compatible MAVLink.
- **Vidéo** en RTP/UDP (port 5600) ou RTSP depuis le drone (port 8554). Voir [VLC et RTSP](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injecteurs** pour envoyer vos propres valeurs de capteurs dans le flux MAVLink en HTTP, en UDP ou en série. Voir [Injecteurs](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/fr/reference/services-and-files/
