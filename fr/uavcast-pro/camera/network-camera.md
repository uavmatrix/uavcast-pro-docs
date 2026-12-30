# Caméras réseau (IP)

> Ajoutez une caméra IP RTSP ou une nacelle SIYI, ViewPro, Hikvision, Dahua ou Axis à UAVcast-Pro et envoyez sa vidéo H.264 ou H.265 vers vos stations sol, sans réencodage.

Une caméra réseau est une caméra IP ou une nacelle qui envoie sa vidéo par Ethernet en RTSP : les nacelles SIYI et ViewPro, les caméras thermiques, et les caméras de surveillance de Hikvision, Dahua, Axis et d’autres. UAVcast-Pro reprend cette vidéo et la transmet comme toute autre caméra : vers votre liste de stations sol, par la liaison directe, vers l’aperçu en direct et vers l’enregistreur. Elle peut fonctionner seule, avec [changement par canal RC et double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/), et à côté d’une caméra USB ou CSI.

La vidéo H.264 et H.265 est transmise telle quelle. Le drone ne la décode pas et ne la réencode pas, donc elle ajoute presque aucun délai et presque aucune charge CPU.

Les caméras réseau nécessitent une version d’UAVcast-Pro v6.6.7 ou plus récente.

## Connecter la caméra

Branchez la caméra sur le port Ethernet du drone, ou sur un switch auquel le drone est aussi relié. Le drone et la caméra doivent avoir des adresses IP du même sous-réseau. Une caméra qui a une adresse IP fixe, comme une nacelle SIYI sur `192.168.144.25`, demande que le port Ethernet du drone ait une adresse de ce sous-réseau, par exemple `192.168.144.20`.

Sur une carte avec NetworkManager (Raspberry Pi OS et la plupart des autres systèmes), réglez-la une fois en SSH :

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

La première commande liste les noms de connexion. Utilisez, dans les deux autres commandes, le nom qui correspond à `eth0` ou `end0`.

> **Seulement pour un port Ethernet utilisé par la caméra**
>
> Ces commandes donnent au port Ethernet une adresse fixe, sans passerelle. Si vous joignez aujourd’hui le drone ou Internet par ce port, vous perdez cette connexion. Avec un modem 4G ou du Wi-Fi pour Internet, rien d’autre ne change.

Vérifiez que le drone joint la caméra avec `ping 192.168.144.25`.

## Ajouter la caméra

1. Allez dans **Caméra → Réglages caméra**.
2. Cliquez sur l’emplacement **CAM 1**, ou sur **Ajouter une caméra** pour une seconde caméra, puis choisissez **Caméra réseau (RTSP)…**.
3. Choisissez votre caméra dans **Modèle de caméra**. Cela remplit **Adresse de la caméra**. Pour une caméra IP, remplacez `CAMERA-IP` par l’adresse IP de la caméra. Si votre caméra n’est pas dans la liste, saisissez l’adresse RTSP du manuel.
4. Si la caméra demande un identifiant, saisissez **Nom d'utilisateur** et **Mot de passe**.
5. Sélectionnez **Tester la connexion**. Au bout de quelques secondes, vous voyez **La caméra répond** avec le format, la taille et la fréquence d’images, ou ce qui ne va pas et ce qu’il faut vérifier.
6. Sélectionnez **Ajouter la caméra**.

![Boîte de dialogue caméra réseau avec l’adresse de la caméra, le nom d’utilisateur, un mot de passe enregistré et un test de connexion réussi affichant H.264, 1280×720 et 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Un test réussi montre ce qu’envoie la caméra. La vidéo H.264 de cette caméra est transmise telle quelle.*

La diffusion démarre toute seule. Chaque caméra réseau a sa propre ligne sous les emplacements de caméra, avec son adresse, son état et ce qu’elle envoie. **Modifier** rouvre les réglages.

![Deux caméras réseau, Gimbal et Thermal, toutes deux En direct, avec leur adresse, leur format, leur taille et leur fréquence d’images](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Deux caméras réseau en double flux. Le point vert et En direct signalent que la caméra envoie.*

### Adresses des caméras

**Modèle de caméra** connaît ces adresses. Beaucoup de caméras ont un flux principal en pleine taille et un sous-flux plus petit. Par 4G, le sous-flux est souvent le meilleur choix.

| Caméra | Adresse |
| --- | --- |
| SIYI A8 mini, ZR10 et autres | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (thermique), `/video2` (jour) |
| ViewPro (série T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (sous-flux : `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (sous-flux : `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (sous-flux : `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Ce sont les adresses par défaut des fabricants. Une caméra dont les réglages ont changé, ou qui a un autre micrologiciel, peut en utiliser une autre : le manuel de la caméra ou sa page de réglages la indique.

## Transmettre ou réencoder

Sous **Vidéo**, vous choisissez ce que fait le drone de la vidéo de la caméra :

| Choix | Ce qui se passe | À utiliser quand |
| --- | --- | --- |
| **Transmettre telle quelle** (par défaut) | La vidéo part vers les stations sol exactement comme la caméra l’envoie. Délai le plus court et charge CPU presque nulle. | Presque toujours. Réglez la taille, la fréquence d’images et le débit dans la caméra elle-même. |
| **Réencoder sur le drone** | Le drone décode la vidéo et la réencode en H.264 avec la **Résolution**, la **Fréquence d'images** et le **Débit** que vous choisissez sur la page Caméra. Vous pouvez aussi retourner ou faire pivoter l’image. Consomme du CPU et ajoute un peu de délai. | Le débit de la caméra est trop élevé pour votre liaison et vous ne pouvez pas le baisser dans la caméra, ou la station sol ne sait pas lire le H.265. |

Pendant qu’une caméra est transmise telle quelle, les réglages **Résolution**, **Fréquence d'images** et **Débit**, ainsi que ceux de retournement et de rotation, sont masqués sur la page Caméra, car le drone ne modifie pas l’image. Ils réapparaissent lorsque vous choisissez **Réencoder sur le drone**.

La vidéo est toujours réencodée dans deux cas :

- La caméra envoie du MJPEG. Le drone le réencode alors en H.264. Si la caméra peut envoyer du H.264 ou du H.265, choisissez-le dans la caméra pour économiser du CPU.
- Deux caméras avec [changement par canal RC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/). Le changement a besoin d’une image commune. En double flux, chaque caméra est transmise telle quelle.

### Caméras H.265

Le H.265 est transmis en H.265 : le récepteur doit donc s’y attendre :

- **MavCraft GCS** lit le H.264 et le H.265 sur le même port. Rien à changer.
- **QGroundControl** : réglez **Source** sur **UDP h.265 Video Stream** au lieu de **UDP h.264 Video Stream**. Voir [QGroundControl](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner** : faites un clic droit sur le HUD, choisissez **Video → Set GStreamer Source** et saisissez ce pipeline. Voir [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Certains navigateurs ne savent pas lire le H.265. L’aperçu en direct reste alors noir et la page Caméra le signale. Vos stations sol reçoivent quand même la vidéo. Les enregistrements d’une caméra H.265 sont des fichiers H.265 : lisez-les dans VLC si votre navigateur ne le peut pas.

## Autres réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Nom** | Vide | Texte libre | Affiché sur l’emplacement de caméra et dans l’aperçu, par exemple *Gimbal*. |
| **Connexion** | **Automatique (UDP, puis TCP)** | Automatique, **UDP (délai le plus court)**, **TCP (aucun paquet perdu)** | Comment le drone reçoit la vidéo de la caméra. Choisissez TCP quand l’image se hache entre la caméra et le drone. |
| **Tampon** | **Aucun (délai le plus court)** | Aucun, 100 ms, 300 ms, 1000 ms | Lisse une caméra qui saccade. Ce lissage ajoute autant de délai. |

## Quand la caméra ne répond pas

Le drone attend une caméra réseau au lieu de s’arrêter. Au démarrage, il lance le flux dès que la caméra répond, et si une caméra décroche en vol, il se reconnecte tout seul. En double flux et avec le changement par canal RC, l’autre caméra continue d’émettre pendant ce temps. La ligne de la caméra indique la raison :

| Message | Point à vérifier |
| --- | --- |
| **Pas de réponse de** l’adresse de la caméra | Le câble, l’alimentation de la caméra, et que le drone a une adresse du même sous-réseau que la caméra. Voir [Connecter la caméra](https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **La caméra a refusé l'identification** | Le nom d’utilisateur et le mot de passe. |
| **La caméra répond, mais n'a pas de vidéo à cette adresse** | La partie de l’adresse après l’adresse IP. Elle varie selon le modèle de caméra. |
| **La caméra a répondu, mais aucune vidéo n'est arrivée à temps** | Réessayez. Si cela se reproduit, réglez **Connexion** sur TCP. |
| **La caméra envoie un format vidéo inutilisable** | Réglez la caméra en H.264 ou H.265 dans ses propres réglages. |
| **La caméra a cessé d'envoyer** | Le câble et l’alimentation de la caméra. |

## Le mot de passe

Le mot de passe de la caméra n’est stocké que sur le drone. Il n’est jamais renvoyé au navigateur ni écrit dans les journaux, donc on ne peut pas le lire ensuite dans l’interface web. Pour le changer, ouvrez **Modifier** et saisissez le nouveau. Un champ vide conserve le mot de passe enregistré, et **Supprimer** l’efface.

## Limites

- Le son d’une caméra réseau n’est pas transmis. Pour le son, ajoutez un micro sur le drone : voir [Audio](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/).
- Les caméras ne sont pas trouvées automatiquement. Vous saisissez l’adresse ou choisissez le modèle de caméra.
- Caméras RTSP uniquement. Pour une caméra qui envoie autre chose, utilisez un [pipeline personnalisé](https://docs.uavmatrix.com/fr/uavcast-pro/camera/custom-pipeline/).

## Voir aussi

- [Réglages de la caméra](https://docs.uavmatrix.com/fr/uavcast-pro/camera/)
- [Deux caméras : changement par canal RC et double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/)
- [Enregistrements et revue de vol](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/)
- [Aucune vidéo dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/
