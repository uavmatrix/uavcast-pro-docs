# QGroundControl

> Affichez la télémétrie UAVcast-Pro et la vidéo H.264 en direct dans QGroundControl sous Windows, macOS ou Linux : connexion automatique UDP 14550, source vidéo UDP h.264 sur le port 5600, mode faible latence et solutions.

QGroundControl écoute le MAVLink sur le port UDP 14550 par défaut : un drone UAVcast-Pro apparaît dès que sa télémétrie arrive. Pour la vidéo, réglez une fois la source sur **UDP h.264 Video Stream** avec le port 5600. QGroundControl intègre GStreamer : il n’y a rien d’autre à installer. Cela fonctionne de la même façon sous Windows, macOS et Linux ; pour les tablettes, voir [Android](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/android/).

## Avant de commencer

- Sur le drone, une destination dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) avec l’adresse IP de cet ordinateur (l’adresse VPN en 4G), **Activer la télémétrie** activé, et **Activer la vidéo** activé pour la vidéo.
- La caméra diffuse dans **Caméra → Réglages caméra**.
- QGroundControl, à télécharger sur [qgroundcontrol.com](https://qgroundcontrol.com/).

## Télémétrie

Démarrez QGroundControl. Quelques secondes après le premier paquet, le véhicule apparaît et la barre d’outils affiche son mode de vol et sa batterie.

![Vue Fly de QGroundControl connectée à un véhicule ArduPilot : barre d’outils avec Not Ready et Stabilize, une mission de cinq waypoints sur la carte avec No GPS Lock for Vehicle, et la fenêtre vidéo en bas à gauche affichant WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Télémétrie active : la barre d’outils affiche l’état du véhicule et le mode de vol (Not Ready, Stabilize). Il s’agit d’un montage sur banc sans GPS, d’où No GPS Lock for Vehicle. La fenêtre vidéo (en bas à gauche) indique WAITING FOR VIDEO tant que la vidéo n’est pas configurée ci-dessous.*

Rien ne s’affiche ? Vérifiez que la connexion UDP automatique est activée : icône **Q** → **Application Settings**, puis **AutoConnect to the following devices** → **UDP** coché (par défaut). Selon votre version de QGroundControl, la liste AutoConnect se trouve sur la page **Comm Links** ou sur la page **General**. Si vous avez réglé un **Port de télémétrie** autre que 14550 sur le drone, ajoutez plutôt une liaison : **Application Settings** → **Comm Links** → **Add**, choisissez **UDP**, le port choisi, puis **Connect**.

## Vidéo

1. Cliquez sur l’icône **Q** (en haut à gauche) → **Application Settings**.
2. Ouvrez la page **Video**. Dans les anciennes versions, la vidéo est une section **Video** de la page **General**.
3. Réglez **Source** sur **UDP h.264 Video Stream**.
4. Vérifiez l’adresse UDP. La valeur par défaut `0.0.0.0:5600` écoute sur le port 5600, qui correspond au **Port vidéo** par défaut du drone. Si vous avez changé le **Port vidéo** sur le drone, utilisez ce port ici. Les versions actuelles nomment ce champ **UDP URL** ; les plus anciennes affichent un numéro de **UDP Port**.
5. Revenez à la vue **Fly**. La vidéo apparaît dans la petite fenêtre en coin. Cliquez dessus pour permuter la vidéo et la carte.

*Illustration des paramètres d’application de QGroundControl : la page Video avec Source réglé sur UDP h.264 Video Stream, l’adresse UDP 0.0.0.0:5600 et Low Latency Mode.*

*Illustration QGroundControl, simplifié. (1) Icône Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL avec le port 5600.*

### Mode faible latence

Dans les mêmes réglages vidéo, activez **Low Latency Mode**. QGroundControl abandonne alors les images en retard au lieu de les mettre en mémoire tampon, ce qui réduit nettement le délai sur une bonne liaison. Sur une liaison 4G faible, cela peut rendre l’image saccadée ; désactivez-le alors.

## Pare-feu

- **Windows** : autorisez QGroundControl sur les réseaux **Privé** et **Public** quand Windows le demande. Les adaptateurs VPN (ZeroTier, Tailscale) sont souvent classés Public. Pour ouvrir les ports à la main, voir [Mission Planner : pare-feu Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall) ; les mêmes règles s’appliquent.
- **macOS** : autorisez les connexions entrantes pour QGroundControl quand macOS le demande.
- **Linux** : si `ufw` est actif, lancez `sudo ufw allow 14550/udp` et `sudo ufw allow 5600:5602/udp`.

## Deuxième caméra et audio

QGroundControl lit un seul flux vidéo. Avec le [double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/) activé, la caméra 2 part vers le port 5601 : changez le port UDP en `5601` pour la regarder, ou ouvrez la caméra 2 dans une fenêtre GStreamer ([Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-macos/)) à côté de QGroundControl.

QGroundControl ignore l’audio. Lisez-le avec GStreamer sur le Port vidéo + 2 (`5602`).

## Problèmes courants

| Symptôme | Cause et solution |
| --- | --- |
| *Waiting For Vehicle Connection* | Aucune télémétrie n’atteint cet ordinateur. Vérifiez l’IP de destination (IP VPN en 4G), **Activer la télémétrie** et le pare-feu. |
| La télémétrie fonctionne, mais la fenêtre vidéo indique qu’il n’y a pas de vidéo | **Activer la vidéo** est désactivé, la caméra ne tourne pas, la source n’est pas **UDP h.264 Video Stream**, ou l’UDP 5600 est bloqué. |
| La vidéo apparaît, puis se fige en 4G | Perte de paquets. Baissez le débit sur le drone, réglez **Vitesse de rétablissement du flux** sur 15 à 30 images et désactivez **Low Latency Mode**. |
| Le véhicule apparaît deux fois | Deux destinations pointent vers cet ordinateur, ou une seconde liaison double la connexion automatique. Supprimez-en une. |
| La vidéo s’arrête quand vous lancez un test GStreamer | Un seul programme peut écouter un port UDP à la fois. Fermez-en un. |

Plus de vérifications : [Aucune vidéo dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/qgroundcontrol/
