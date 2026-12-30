# Mission Planner

> Connectez Mission Planner à un drone UAVcast-Pro : MAVLink en UDP 14550, vidéo H.264 en direct dans le HUD avec la source GStreamer exacte, pare-feu Windows, deuxième caméra et erreurs courantes.

Mission Planner reçoit la télémétrie d’UAVcast-Pro sur le port UDP 14550 et affiche la vidéo en direct dans son HUD grâce à une source GStreamer sur le port 5600. La télémétrie demande un seul clic ; la vidéo demande un pipeline collé une seule fois, que Mission Planner retient.

## Avant de commencer

- Sur le drone, une destination dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) avec l’adresse IP de ce PC (l’adresse VPN en 4G), **Activer la télémétrie** activé, et **Activer la vidéo** activé pour la vidéo.
- La caméra diffuse dans **Caméra → Réglages caméra**.
- Une version récente de Mission Planner sous Windows. Trouvez l’IP de ce PC avec `ipconfig` dans une invite de commandes.

## Connecter la télémétrie

1. Dans le coin supérieur droit de Mission Planner, choisissez **UDP** dans la liste de connexion. Le débit en bauds est ignoré.
2. Sélectionnez **Connect**.
3. Quand on vous demande le port d’écoute, gardez `14550` (ou le **Port de télémétrie** réglé sur le drone) et sélectionnez **OK**.
4. Mission Planner télécharge les paramètres, et le drone apparaît sur la carte.

![Vue Flight Data de Mission Planner connectée en UDP : la boîte de connexion en haut à droite affiche UDP, la liaison UDP14550-1-QUADRO et le bouton DISCONNECT ; le HUD affiche DISARMED, Unhealthy AHRS et GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Connecté. La boîte en haut à droite affiche UDP et la liaison UDP14550-1-QUADRO, et le bouton indique maintenant DISCONNECT. Il s’agit d’un montage sur banc sans GPS : le HUD affiche donc DISARMED, Unhealthy AHRS et GPS: No Fix.*

## Afficher la vidéo dans le HUD

1. Faites un clic droit sur le HUD (l’horizon artificiel) et choisissez **Video → Set GStreamer Source**.

2. Collez ce pipeline et sélectionnez **OK** :

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. La vidéo remplace le fond du HUD en quelques secondes. Les données de vol restent au-dessus d’elle.

*Illustration de Mission Planner : menu contextuel sur le HUD avec Video en surbrillance et son sous-menu Set GStreamer Source.*

*Illustration Mission Planner, simplifié. (1) Clic droit sur le HUD, (2) Video, (3) Set GStreamer Source, puis collez le pipeline.*

Mission Planner utilise sa propre copie de GStreamer pour le HUD : vous n’avez donc pas besoin de l’installation séparée décrite dans [GStreamer sous Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/). Si Mission Planner propose de télécharger GStreamer, acceptez.

Gardez la fin du pipeline exactement comme indiquée : Mission Planner a besoin de `video/x-raw,format=BGRA ! appsink name=outsink` pour dessiner l’image. Ne changez que le port.

### Latence réduite

`rtpjitterbuffer` lisse les paquets qui arrivent en retard, au prix d’un délai d’environ 200 ms. Sur une bonne liaison, vous pouvez le réduire :

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Sur une liaison 4G faible, gardez le tampon de gigue par défaut : l’image se fragmente moins.

## Autoriser Mission Planner dans le pare-feu Windows

Windows demande la première fois que Mission Planner écoute sur le réseau. Autorisez-le sur les réseaux **Privé** et **Public**. Un adaptateur ZeroTier ou Tailscale est souvent classé **Public** : cocher seulement Privé bloquerait donc le VPN.

Si vous avez refusé l’invite, ouvrez les ports dans un PowerShell administrateur :

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Deuxième caméra (double flux)

Avec le [double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/) activé, la caméra 2 part vers le **Port vidéo (caméra 2)**, par défaut `5601`. Le HUD de Mission Planner n’affiche qu’une seule source. Soit vous changez la source du HUD pour le port 5601 quand vous avez besoin de la caméra 2, soit vous la regardez dans une fenêtre GStreamer séparée : voir [GStreamer sous Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/).

Mission Planner ignore l’audio (Port vidéo + 2). Lisez-le avec GStreamer.

## Problèmes courants

| Symptôme | Cause et solution |
| --- | --- |
| Connecté en Wi-Fi, rien en 4G | La destination utilise l’IP du réseau local. Utilisez l’IP VPN de ce PC. |
| *No heartbeat packets received* | Le drone n’envoie pas vers ce PC : mauvaise IP, **Activer la télémétrie** désactivé, ou pare-feu qui bloque l’UDP 14550. |
| La télémétrie fonctionne, le HUD reste noir | **Activer la vidéo** est désactivé pour cette destination, la caméra ne tourne pas, ou l’UDP 5600 est bloqué. Testez avec [GStreamer sous Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/). |
| La vidéo se fige ou devient grise | Perte de paquets. Baissez le débit sur le drone et réglez **Vitesse de rétablissement du flux** sur 15 à 30 images. |
| La vidéo s’arrête quand un autre programme s’ouvre | Un seul programme peut écouter un port UDP à la fois. Fermez la fenêtre GStreamer ou QGroundControl qui utilise aussi le 5600. |

Plus de vérifications : [Aucune vidéo dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/) et [Aucune télémétrie dans la station au sol](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/
