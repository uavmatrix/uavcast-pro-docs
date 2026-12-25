# GStreamer sous Windows

> Installez GStreamer sous Windows (MSVC 64-bit, Complete), ajoutez-le au PATH et lisez la vidéo H.264 et l’audio Opus d’UAVcast-Pro avec gst-launch-1.0 dans PowerShell ou cmd. Pare-feu et solutions.

GStreamer lit le flux vidéo d’UAVcast-Pro dans sa propre fenêtre, sans programme de station au sol. Utilisez-le pour vérifier si la vidéo atteint le PC, pour regarder une seconde caméra à côté de Mission Planner ou QGroundControl, ou pour entendre la piste audio. L’installation prend environ cinq minutes.

## Avant de commencer

Sur le drone, ajoutez une destination dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) avec l’adresse IP de ce PC (`ipconfig` l’affiche ; utilisez l’adresse VPN en 4G) et **Activer la vidéo** activé.

## Étape 1 : installer GStreamer

1. Rendez-vous sur [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) et téléchargez le programme d’installation **runtime** Windows pour **MSVC 64-bit** (ni le programme de développement, ni MinGW).
2. Lancez-le et choisissez **Complete** quand il demande le type d’installation.
3. Notez le dossier d’installation. Les installeurs récents utilisent `C:\Program Files\gstreamer\1.0\msvc_x86_64`, les anciens `C:\gstreamer\1.0\msvc_x86_64`.

> **Choisissez Complete, pas Typical**
>
> L’installation **Typical** omet le décodeur H.264 (`avdec_h264`). La commande ci-dessous échoue alors avec *no element "avdec_h264"*. Relancez l’installeur et choisissez **Complete**.

## Étape 2 : ajouter GStreamer au PATH

Pour lancer `gst-launch-1.0` depuis n’importe quel dossier, ajoutez son dossier `bin` au PATH de votre utilisateur. Dans PowerShell (pas besoin de droits administrateur), avec votre dossier d’installation :

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Fermez puis rouvrez le terminal, et vérifiez :

```powershell
gst-launch-1.0 --version
```

Ou passez par les paramètres Windows : recherchez **Modifier les variables d’environnement pour votre compte**, sélectionnez **Path** → **Modifier** → **Nouveau**, puis collez le dossier `bin`.

## Étape 3 : lire la vidéo

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Gardez les apostrophes simples autour de `caps=…` : sans elles, PowerShell coupe la valeur aux virgules.

**Invite de commandes (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Une fenêtre s’ouvre dès que la première image clé arrive. Fermez-la, ou appuyez sur **Ctrl+C** dans le terminal, pour arrêter.

> **Ce que vous devez voir**
>
> 1. Le terminal affiche `Setting pipeline to PLAYING ...` et attend la vidéo.
> 2. Dès que les premiers paquets arrivent, `-v` affiche des lignes contenant `caps = application/x-rtp`.
> 3. Une fenêtre vidéo s’ouvre avec l’image de la caméra.
>
> Si cela s’arrête après l’étape 1, aucune vidéo n’atteint cet ordinateur : voir le tableau de dépannage ci-dessous.

Pour la caméra 2 en [double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/), lancez la même commande dans un second terminal avec `port=5601`.

### Variante à faible latence

Sur une bonne liaison, réduisez le délai du tampon de gigue :

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

En 4G, gardez le tampon de gigue par défaut (la première commande) : il masque les paquets en retard.

### Raccourci à double-clic

Enregistrez ceci sous `uavcast-video.cmd` sur le bureau, puis double-cliquez dessus :

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Si GStreamer n’est pas dans le PATH, ajoutez `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` comme deuxième ligne.

## Écouter l’audio

Activez **Audio** et **Envoyer l'audio aux stations sol** sur la page **Caméra** du drone. L’audio arrive sur le Port vidéo + 2 :

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Avec le **Format** audio réglé sur [AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac) :

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Autoriser le programme dans le pare-feu

La première fois que `gst-launch-1.0` écoute, Windows demande s’il faut l’autoriser. Cochez **Privé** et **Public** (les adaptateurs VPN sont souvent en Public). Pour ouvrir les ports pour n’importe quel programme, dans un PowerShell administrateur :

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Dépannage

| Message ou symptôme | Solution |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer n’est pas dans le PATH. Faites l’étape 2 et ouvrez un nouveau terminal, ou lancez la commande depuis le dossier `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Installation Typical. Réinstallez avec **Complete**. |
| *no element "rtph264depay"* ou *"udpsrc"* | Même cause : les jeux de plugins n’ont pas été installés. Réinstallez avec **Complete**. |
| La commande tourne, mais aucune fenêtre ne s’ouvre | Rien n’arrive. Vérifiez l’IP de destination sur le drone (IP VPN en 4G), **Activer la vidéo**, la caméra et le pare-feu. Avec `-v`, une ligne `caps = application/x-rtp` apparaît dès que les paquets arrivent. |
| *Could not get/set settings from/on resource* ou erreur de liaison | Un autre programme (Mission Planner, QGroundControl, un second GStreamer) écoute déjà sur ce port. Fermez-le. |
| L’image est grise ou se fige | Perte de paquets. Baissez le débit sur le drone et réglez **Vitesse de rétablissement du flux** sur 15 à 30 images. |
| *erroneous pipeline: could not parse caps* dans PowerShell | Les apostrophes autour de `caps=…` manquent, ou ce sont des guillemets doubles avec des espaces. Utilisez la commande PowerShell exactement comme indiqué. |

Linux ou Mac ? Voir [GStreamer sous Linux](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-linux/) ou [GStreamer sous macOS](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/
