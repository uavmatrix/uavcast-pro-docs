# GStreamer sous macOS

> Installez GStreamer sur Mac avec Homebrew ou le paquet officiel et lisez la vidéo H.264 et l’audio Opus d’UAVcast-Pro avec gst-launch-1.0, ainsi que l’invite du pare-feu macOS.

GStreamer lit le flux vidéo d’UAVcast-Pro dans une fenêtre, depuis le Terminal. Utilisez-le pour tester la chaîne vidéo, regarder une seconde caméra à côté de QGroundControl ou entendre le son. Fonctionne sur les Mac à puce Apple et sur les Mac Intel.

## Avant de commencer

Sur le drone, ajoutez une destination dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) avec l’adresse IP de ce Mac (**Réglages système → Réseau** ; utilisez l’adresse VPN en 4G) et **Activer la vidéo** activé.

## Installer GStreamer

**Homebrew**

```bash
brew install gstreamer
```

La formule Homebrew inclut les jeux de plugins base, good, bad, ugly et libav, donc `avdec_h264` est présent.

**Paquet officiel**

1. Téléchargez le paquet **runtime** pour macOS depuis [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) et installez-le.

2. Ajoutez-le à votre PATH dans le Terminal :

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Vérifiez l’installation avec `gst-launch-1.0 --version`, et le décodeur H.264 avec `gst-inspect-1.0 avdec_h264` (il affiche les détails de l’élément ; *No such element or plugin* signifie qu’il manque).

## Lire la vidéo

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

La première fois, macOS demande si `gst-launch-1.0` peut accepter des connexions réseau entrantes. Sélectionnez **Autoriser**. Une fenêtre s’ouvre dès que la première image clé arrive ; appuyez sur **Ctrl+C** dans le Terminal pour arrêter.

> **Ce que vous devez voir**
>
> 1. Le terminal affiche `Setting pipeline to PLAYING ...` et attend la vidéo.
> 2. Dès que les premiers paquets arrivent, `-v` affiche des lignes contenant `caps = application/x-rtp`.
> 3. Une fenêtre vidéo s’ouvre avec l’image de la caméra.
>
> Si cela s’arrête après l’étape 1, aucune vidéo n’atteint cet ordinateur : voir le tableau de dépannage ci-dessous.

- **Caméra 2** en [double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/) : relancez la commande avec `port=5601`.
- **Latence plus faible** sur une bonne liaison : remplacez `rtpjitterbuffer` par `rtpjitterbuffer latency=0`.
- Si aucune fenêtre n’apparaît alors que des paquets arrivent, remplacez `autovideosink` par `osxvideosink`.

## Écouter l’audio

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Avec le **Format** audio réglé sur [AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac) :

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

L’audio nécessite que **Audio** et **Envoyer l'audio aux stations sol** soient activés sur la page **Caméra** du drone.

## Dépannage

| Message ou symptôme | Solution |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew : lancez `brew doctor`. Paquet officiel : ajoutez le dossier `bin` du framework au PATH comme indiqué plus haut. |
| *no element "avdec_h264"* | Le plugin libav manque. Réinstallez avec Homebrew, ou installez le paquet runtime officiel complet. |
| La commande tourne, mais aucune fenêtre | Rien n’arrive. Vérifiez l’IP de destination, **Activer la vidéo**, et que vous avez autorisé les connexions entrantes (**Réglages système → Réseau → Pare-feu → Options**). |
| Erreur de liaison au démarrage | QGroundControl ou un autre GStreamer utilise déjà le port. Fermez-le. |

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-macos/
