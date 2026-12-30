# VLC et RTSP

> Lisez la vidéo RTP H.264 d’UAVcast-Pro dans VLC avec un fichier SDP, ou récupérez la caméra du drone en RTSP sur le port 8554 pour un PC d’enregistrement, un mur vidéo ou un logiciel tiers.

VLC peut lire le flux d’UAVcast-Pro grâce à un petit fichier SDP qui le décrit. Si vous préférez récupérer la vidéo depuis le drone plutôt que de la recevoir, le serveur multimédia du drone propose aussi chaque caméra en RTSP. Ces deux méthodes ajoutent plus de délai que QGroundControl, Mission Planner ou GStreamer : utilisez-les pour regarder et enregistrer, pas pour piloter.

## Lire le flux UDP dans VLC

1. Sur le drone, ajoutez une destination dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) avec l’IP de cet ordinateur et **Activer la vidéo** activé.

2. Enregistrez ceci sous `uavcast.sdp` :

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Ouvrez-le dans VLC avec **Media → Open File**.

Pour la caméra 2 en double flux, faites une copie avec `m=video 5601`. Pour ajouter la piste audio, ajoutez :

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Avec le **Format** audio réglé sur [AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac), ajoutez plutôt ceci :

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Pour réduire le délai, baissez **Network caching** dans VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Attendez-vous de toute façon à plus de délai qu’avec GStreamer.

## Récupérer la vidéo du drone en RTSP

Lorsque la caméra tourne avec **Activer l'aperçu en direct ?** coché, ou avec l’enregistrement caméra activé, le serveur multimédia du drone publie chaque caméra en RTSP (TCP uniquement) sur le port 8554 :

```text
rtsp://<drone-ip>:8554/camera     # caméra 1
rtsp://<drone-ip>:8554/camera2    # caméra 2 (double flux)
```

Avec **Audio** activé, le son se trouve dans le même flux, dans le [format choisi](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac).

Ouvrez-le dans VLC (**Media → Open Network Stream**), dans un système de gestion vidéo, ou avec GStreamer :

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Utilisez-le sur le réseau local ou via le VPN. Ne configurez pas de redirection du port 8554 vers Internet : le flux n’a pas de mot de passe.

## Quelle méthode utiliser ?

| Vous voulez | Utilisez |
| --- | --- |
| Piloter avec la vidéo | [QGroundControl](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/qgroundcontrol/) ou [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/) |
| Un test rapide, une fenêtre pour une seconde caméra, ou l’audio | GStreamer sous [Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-linux/) ou [macOS](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, parce qu’il est déjà installé | Le fichier SDP ci-dessus |
| Un PC ou un système qui doit récupérer la vidéo lui-même | RTSP |

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/vlc-and-rtsp/
