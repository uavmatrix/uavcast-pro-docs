# Pas de vidéo dans QGroundControl ou Mission Planner

> La télémétrie fonctionne, mais la vidéo reste noire dans QGroundControl ou Mission Planner ? Vérifiez la caméra, Activer la vidéo, l’IP de destination, l’UDP 5600 et la GCS.

La télémétrie arrive et le drone s’affiche sur la carte, mais la zone vidéo reste noire, ou la fenêtre vidéo de QGroundControl affiche **WAITING FOR VIDEO**. Suivez les vérifications dans l’ordre. La plupart des cas se règlent avec la vérification 2 ou 3.

![Vue Fly de QGroundControl connectée à un véhicule ArduPilot : barre d’outils avec Not Ready et Stabilize, une mission de cinq waypoints sur la carte avec No GPS Lock for Vehicle, et la fenêtre vidéo en bas à gauche affichant WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Le symptôme dans QGroundControl : la télémétrie arrive (Not Ready et Stabilize dans la barre d’outils ; No GPS Lock, car ce banc n’a pas de GPS), mais la fenêtre vidéo en bas à gauche indique WAITING FOR VIDEO.*

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| La vidéo est noire dans la GCS et dans l’aperçu en direct d’UAVcast-Pro | La caméra ne tourne pas sur le drone | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-1) |
| L’aperçu en direct fonctionne, mais la station sol reste noire | Activer la vidéo est désactivé pour cette station sol, ou l’IP est fausse | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-2) |
| Fonctionnait en Wi-Fi à la maison, noir en 4G | La destination utilise une IP locale au lieu de l’IP VPN | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-2) |
| Tout semble correct, mais toujours noir sous Windows | Le pare-feu bloque l’UDP entrant sur le port 5600 | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl affiche la vidéo, pas Mission Planner | Mission Planner n’a pas de source GStreamer définie | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-4) |

## Vérification 1 : confirmer que la caméra diffuse sur le drone

Si le drone ne produit pas de vidéo, aucun réglage de la station sol n’y changera rien.

1. Ouvrez l’interface web d’UAVcast-Pro et allez dans **Caméra → Réglages de la caméra**.
2. Vérifiez que **Activer la caméra ?** est sur **Oui** et qu’une caméra est choisie dans **Choisir la caméra**.
3. Vérifiez que la caméra tourne : la ligne **Vidéo** du tableau de bord doit afficher **En service**. Si elle est arrêtée, appuyez sur **Départ** sur la page Caméra (le bouton affiche **Redémarrer** tant que la caméra tourne).
4. Cochez **Activer l'aperçu en direct ?** et regardez **Aperçu en direct**. Si vous voyez une image, la caméra fonctionne et vous pouvez passer à la vérification 2.
5. Si **Choisir la caméra** indique **Aucune caméra disponible**, allez voir [Caméra non détectée dans UAVcast-Pro (CSI et USB)](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/).

![Page Réglages de la caméra d’UAVcast-Pro avec CAM 1 activée et le panneau Aperçu en direct affichant Aucune vidéo disponible](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Caméra → Réglages de la caméra avec CAM 1 activée. L’aperçu en direct affiche Aucune vidéo disponible tant que Activer l'aperçu en direct ? n’est pas coché.*

> **L’aperçu n’est pas le flux de la station sol**
>
> L’aperçu du navigateur passe par le serveur média intégré (WebRTC sur le port 8889). La station sol reçoit un flux H.264 séparé, en UDP. Un aperçu qui fonctionne prouve que la caméra marche, mais pas que le flux UDP arrive à votre ordinateur.

Si les **Journaux des actions** de la page Caméra indiquent qu’une caméra *does not support* une résolution, choisissez une autre valeur dans **Résolution**. UAVcast-Pro revient à la plus grande taille prise en charge et journalise celle qu’il a utilisée.

## Vérification 2 : vérifier la destination vers la station sol

UAVcast-Pro n’envoie la vidéo qu’aux destinations où la vidéo est activée. La télémétrie et la vidéo ont des interrupteurs séparés, et **les deux sont désactivés sur une nouvelle destination**.

1. Allez dans **Stations sol** et repérez la carte de l’ordinateur qui fait tourner votre station sol.
2. Vérifiez que **Activer le point de terminaison** et **Activer la vidéo** sont tous deux activés.
3. Vérifiez **IP ou hôte de destination**. Il doit s’agir de l’adresse IPv4 de l’ordinateur de la station sol, telle que vue depuis le drone. Les noms d’hôte ne sont pas acceptés.
4. Vérifiez que **Port vidéo** vaut `5600`, ou le port sur lequel votre station sol écoute.
5. Les champs s’enregistrent quand vous quittez le champ ou appuyez sur Entrée. Une coche verte confirme l’enregistrement.

![Port vidéo 5600 et l’interrupteur Activer la vidéo activé](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Stations sol : une destination avec Activer la vidéo activé et Port vidéo 5600.*

> **Vol en 4G ? Utilisez l’IP du VPN**
>
> En liaison cellulaire, le drone ne peut pas joindre l’adresse locale de votre ordinateur (comme `192.168.1.20`). Utilisez l’adresse que votre ordinateur a sur le VPN (VPN Fleet Manager, Tailscale ou ZeroTier). Sous Windows, exécutez `ipconfig` et cherchez l’adaptateur Tailscale ou ZeroTier.

Vous utilisez Fleet Manager ? Les destinations sont créées pour vous quand vous ajoutez une liaison de flux, et chaque drone supplémentaire sur la même station sol reçoit ses propres ports. Vérifiez le port vidéo indiqué sur la liaison, pas le 5600. Voir [Liaisons de flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/).

## Vérification 3 : autoriser l’UDP 5600 dans le pare-feu

La vidéo arrive sous forme de trafic UDP entrant. Sous Windows, ce trafic est bloqué par défaut, même quand la télémétrie passe, car la station sol a demandé une exception.

**Windows**

Ouvrez **PowerShell as Administrator** et exécutez :

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Les adaptateurs ZeroTier et Tailscale sont souvent classés en réseau *Public*. Une règle créée ainsi s’applique à tous les profils.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Le pare-feu macOS autorise l’UDP entrant pour les applications que vous approuvez. Si vous avez cliqué sur *Refuser* au premier lancement de QGroundControl, autorisez-le à nouveau dans **System Settings → Network → Firewall → Options**.

## Vérification 4 : configurer la vidéo dans votre station sol

**QGroundControl**

1. Cliquez sur l’icône **Q**, puis sur **Application Settings**.
2. Ouvrez les réglages vidéo (**Video**, ou **General → Video** dans les anciennes versions).
3. Réglez **Source** sur **UDP h.264 Video Stream**, et vérifiez que l’adresse UDP utilise le port `5600` (**UDP URL** `0.0.0.0:5600` dans les versions actuelles, **UDP Port** `5600` dans les anciennes).
4. Revenez à la vue Fly. La vignette vidéo doit afficher une image en quelques secondes.

**Mission Planner**

Mission Planner affiche la vidéo dans le HUD. Si elle reste noire, réglez la source à la main :

1. Faites un clic droit sur le HUD et choisissez **Video → Set GStreamer Source**.
2. Collez ce pipeline et confirmez :

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Vérification 5 : tester le flux sans station sol

Cela retire le logiciel de station sol du problème. Si une fenêtre vidéo s’ouvre, le drone, le réseau et le pare-feu fonctionnent, et le problème vient des réglages de la GCS.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows : choisissez l’installation Complete**
>
> Lors de l’installation de GStreamer (runtime MSVC 64 bits), choisissez **Complete**. L’installation **Typical** omet le décodeur H.264, et la commande échoue avec `no element "avdec_h264"`.

Fermez le test avant de rouvrir votre station sol : un seul programme peut écouter le port 5600 à la fois. Pour la configuration pas à pas du récepteur : [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/qgroundcontrol/), et GStreamer sous [Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-linux/) ou [macOS](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-macos/).

> **Vidéo présente, mais saccadée en 4G ?**
>
> Voir [Vidéo saccadée, décalée ou grise en 4G](https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/).

## Toujours pas de vidéo ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Serveur caméra** sélectionné dans la liste des journaux, et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec la version de votre UAVcast-Pro, le modèle de caméra et la station sol que vous utilisez.

Voir aussi : [Réglages de la caméra](https://docs.uavmatrix.com/fr/uavcast-pro/camera/) · [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/
