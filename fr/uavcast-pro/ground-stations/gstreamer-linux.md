# GStreamer sous Linux

> Installez GStreamer sur Ubuntu, Debian ou Fedora et lisez la vidéo H.264 et l’audio Opus d’UAVcast-Pro avec gst-launch-1.0, y compris une deuxième caméra, la faible latence et ufw.

GStreamer lit le flux vidéo d’UAVcast-Pro dans une fenêtre, avec une seule commande. Utilisez-le pour tester la chaîne vidéo, regarder une seconde caméra ou entendre le son. Fonctionne sur tout Linux de bureau, y compris un Raspberry Pi utilisé comme station au sol.

## Avant de commencer

Sur le drone, ajoutez une destination dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) avec l’adresse IP de cet ordinateur (`ip -4 addr` ; utilisez l’adresse VPN en 4G) et **Activer la vidéo** activé.

## Installer GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` fournit le décodeur H.264 (`avdec_h264`). Sans lui, la commande ci-dessous échoue.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Les dépôts officiels de Fedora n’incluent pas la plupart des codecs H.264, pour des raisons de brevets : `avdec_h264` peut donc encore manquer après cette étape. Si la vérification ci-dessous échoue, activez [RPM Fusion](https://rpmfusion.org/) et suivez son guide multimédia pour obtenir les bibliothèques de codecs complètes.

Vérifiez que le décodeur H.264 est présent :

```bash
gst-inspect-1.0 avdec_h264
```

Il affiche les détails de l’élément. *No such element or plugin* signifie que le décodeur manque.

## Lire la vidéo

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Une fenêtre s’ouvre dès que la première image clé arrive. Appuyez sur **Ctrl+C** pour arrêter.

> **Ce que vous devez voir**
>
> 1. Le terminal affiche `Setting pipeline to PLAYING ...` et attend la vidéo.
> 2. Dès que les premiers paquets arrivent, `-v` affiche des lignes contenant `caps = application/x-rtp`.
> 3. Une fenêtre vidéo s’ouvre avec l’image de la caméra.
>
> Si cela s’arrête après l’étape 1, aucune vidéo n’atteint cet ordinateur : voir le tableau de dépannage ci-dessous.

- **Caméra 2** en [double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/) : relancez la commande avec `port=5601`.
- **Latence plus faible** sur une bonne liaison : remplacez `rtpjitterbuffer` par `rtpjitterbuffer latency=0`. Gardez la valeur par défaut en 4G.

## Écouter l’audio

Avec **Envoyer l'audio aux stations sol** activé, l’audio arrive sur le Port vidéo + 2 :

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Avec le **Format** audio réglé sur [AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac) :

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Pare-feu

La plupart des distributions de bureau ne bloquent pas l’UDP entrant. Si `ufw` est actif :

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Dépannage

| Message ou symptôme | Solution |
| --- | --- |
| *no element "avdec_h264"* | Installez `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Installez `gstreamer1.0-plugins-good`. |
| La commande tourne, mais aucune fenêtre | Rien n’arrive. Vérifiez l’IP de destination sur le drone, **Activer la vidéo** et le pare-feu. `sudo tcpdump -ni any udp port 5600` montre si les paquets atteignent l’ordinateur. |
| Erreur de liaison au démarrage | Un autre programme (QGroundControl, un autre GStreamer) écoute sur ce port. Fermez-le. |
| La fenêtre s’ouvre, mais l’image reste grise et floue | Perte de paquets. Baissez le débit sur le drone et réglez **Vitesse de rétablissement du flux** sur 15 à 30 images. |

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-linux/
