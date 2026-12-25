# Démarrage rapide

> Reliez un contrôleur de vol MAVLink à UAVcast-Pro et recevez télémétrie et vidéo en direct dans Mission Planner ou QGroundControl, d'abord en local, puis en 4G/LTE.

Ce guide mène un drone déjà équipé d'UAVcast-Pro jusqu'à la télémétrie et la vidéo en direct dans Mission Planner ou QGroundControl. Vous commencez sur votre réseau local, où les risques de problème sont moindres, puis vous passez à la 4G/LTE. La partie locale prend environ 10 minutes.

## Avant de commencer

- UAVcast-Pro installé et l'appareil redémarré. Voir [Installation](https://docs.uavmatrix.com/fr/get-started/installation/).
- Votre clé de licence. Voir [Licence et activation](https://docs.uavmatrix.com/fr/get-started/license-activation/).
- Le contrôleur de vol relié à l'ordinateur compagnon par USB ou par un port TELEM, et alimenté.
- Une caméra connectée (facultatif).
- Un ordinateur portable avec Mission Planner ou QGroundControl sur le **même réseau** que le drone. Notez l'adresse IP de l'ordinateur (`ipconfig` sous Windows, `ip a` sous Linux, **Réglages système → Réseau** sous macOS).

## 1. Activer la licence

> Vous avez besoin d’une licence UAVcast-Pro pour activer le drone. Achetez-en une dans la boutique UAVmatrix.
>
> [Acheter UAVcast-Pro](https://uavmatrix.com/fr/checkout) · [Voir les offres et les tarifs](https://uavmatrix.com/fr/products)

1. Ouvrez `http://<drone-ip>` dans un navigateur. Vous arrivez sur **Application**.
2. Collez votre clé dans **Saisir la clé de licence** et sélectionnez **Valider**.

La barre latérale se déverrouille. Allez maintenant dans **Utilisateurs**, sélectionnez **Ajouter un utilisateur** et créez un compte administrateur, afin que l'interface web ne soit pas ouverte à toute personne du réseau.

## 2. Connecter le contrôleur de vol

1. Allez dans **Contrôleur de vol → Connexion**.
2. Sous **Type de liaison**, choisissez **USB** ou **UART / Série** selon votre câblage.
3. Laissez **Port** et **Débit** sur **Automatique**.
4. Si le panneau d'état indique **Liaison arrêtée**, sélectionnez **Connecter**.
5. Attendez que l'état passe à **Connecté**. **Informations MAVLink** se remplit avec le type de véhicule, le mode de vol, le GPS et la batterie, et la barre supérieure affiche **FC connecté**.

![Page Contrôleur de vol → Connexion affichant Connecté par USB, la Vérification de la connexion avec quatre étapes réussies, et l'inspecteur MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Contrôleur de vol → Connexion avec une liaison USB fonctionnelle.*

Bloqué sur **En attente de l'appareil**, **Détection du débit** ou **Pas de heartbeat** ? Sélectionnez **Détection automatique** et lisez le panneau **Vérification de la connexion** : il indique le premier problème. Plus de détails dans [Contrôleur de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/).

## 3. Envoyer la télémétrie et la vidéo à votre ordinateur

1. Allez dans **Stations sol**. Une carte de destination vide existe déjà.
2. Saisissez un **Nom**, par exemple `Laptop`.
3. Dans **IP ou hôte de destination**, saisissez l'adresse IPv4 de votre ordinateur, par exemple `192.168.1.20`, puis appuyez sur Entrée. Une coche verte indique qu'elle est enregistrée.
4. Laissez **Port de télémétrie** sur `14550` et **Port vidéo** sur `5600`.
5. Activez le bouton **Activer la télémétrie**.
6. Activez le bouton **Activer la vidéo** si vous avez une caméra.

Les champs s'enregistrent dès que vous les quittez. Il n'y a pas de bouton **Enregistrer**.

## 4. Démarrer la caméra

Passez cette étape si vous n'avez pas de caméra.

1. Allez dans **Caméra → Réglages de la caméra**.
2. Réglez **Activer la caméra ?** sur **Oui**.
3. Cliquez sur l'emplacement **CAM 1** et choisissez votre caméra, par exemple *Raspberry Pi Camera - imx708 (CSI)* ou votre webcam USB.
4. Sous **Réglages de la caméra**, choisissez une **Résolution**. Commencez par `1280x720` ou la taille la plus proche proposée par votre caméra.
5. Laissez **Choisir la fréquence** sur **Auto** et **Débit** à `0` (auto).
6. Sous **Réglages du flux**, cochez **Activer l'aperçu en direct ?** et sélectionnez **Départ**. **Aperçu en direct** affiche l'image.

## 5. Ouvrir votre station sol

**QGroundControl**

QGroundControl écoute par défaut sur UDP 14550 : le drone apparaît donc tout seul en quelques secondes.

Pour la vidéo : cliquez sur l'icône **Q** → **Application Settings** → **Video** (dans les anciennes versions, la section **Video** de **General**). Réglez **Source** sur **UDP h.264 Video Stream** et gardez le port UDP `5600` par défaut. La vidéo s'affiche dans la vue Fly.

**Mission Planner**

En haut à droite, choisissez **UDP**, sélectionnez **Connect** et acceptez le port `14550`.

![Vue Flight Data de Mission Planner connectée en UDP : la boîte de connexion en haut à droite affiche UDP, la liaison UDP14550-1-QUADRO et le bouton DISCONNECT ; le HUD affiche DISARMED, Unhealthy AHRS et GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner connecté en UDP 14550 : la boîte de connexion (en haut à droite) affiche la liaison et DISCONNECT. Montage d'essai sans GPS, d'où Unhealthy AHRS et GPS: No Fix sur le HUD.*

Pour la vidéo : faites un clic droit sur le HUD → **Video** → **Set GStreamer Source**, puis collez :

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Guides complets avec captures d'écran et solutions : [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/android/), et GStreamer sous [Windows](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-linux/) ou [macOS](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/gstreamer-macos/).

> **Pare-feu Windows**
>
> Windows bloque l'UDP entrant, sauf si l'application a demandé une exception. Si la télémétrie ou la vidéo n'arrive pas, autorisez Mission Planner ou QGroundControl dans le pare-feu pour les réseaux **privés et publics**, ou ouvrez les ports UDP 14550 et 5600.

Vous avez maintenant la télémétrie et la vidéo sur votre réseau local. La ligne **Station sol** du tableau de bord affiche *Envoi · … paquets/s*.

## 6. Voler en 4G/LTE

Sur un réseau mobile, le drone n'a pas d'adresse que votre ordinateur peut atteindre : les deux rejoignent donc le même VPN. Le VPN Fleet Manager est inclus dans votre licence.

1. Branchez le modem. Dans **Modem**, réglez **Type de modem** sur **HiLink** ou **Traditionnel (PPP)**. Laissez **Nom du point d'accès (APN, facultatif)** vide : UAVcast-Pro trouve l'APN. Voir [Modem cellulaire](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/).
2. Connectez-vous à [Fleet Manager](https://fleet-manager.uavmatrix.com/), ouvrez **Réseau** et sélectionnez **Activer le réseau VPN** s'il n'est pas encore activé.
3. Appairez le drone : dans UAVcast-Pro, allez dans **Gestion → Gestion de flotte → Connexion à Fleet Manager**, puis saisissez le code dans Fleet Manager, sous **Flotte → Appairer un appareil**. Gardez cochée l'option **Activer le VPN pour ce drone**.
4. Connectez l'ordinateur au VPN : installez Tailscale et exécutez la **Commande de connexion GCS** depuis la page **Réseau** de Fleet Manager, puis marquez l'ordinateur comme **Station de contrôle au sol (GCS)**.
5. Dans **Réseau → Affectations des flux**, ajoutez une affectation entre le drone et l'ordinateur. Fleet Manager envoie la destination au drone, et la colonne **Ports** indique les ports sur lesquels écouter.
6. Dans **Réseaux**, sélectionnez **Priorité au modem (mode extérieur)** pour que le trafic passe par le modem lorsque le Wi-Fi tombe.

Procédure complète : [Voler hors vue directe en 4G](https://docs.uavmatrix.com/fr/guides/bvlos-4g/). Vous avez déjà votre propre réseau Tailscale ou ZeroTier ? Connectez-y plutôt le drone et l'ordinateur, et utilisez l'adresse VPN de l'ordinateur comme destination : voir [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/).

> **Régler un failsafe GCS avant de voler en 4G/LTE**
>
> Les liaisons cellulaires se coupent. Vérifiez que le contrôleur de vol a un failsafe GCS configuré (`FS_GCS_ENABLE` sur ArduPilot, `NAV_DLL_ACT` sur PX4). La barre supérieure affiche **Failsafe GCS activé** ou **Failsafe GCS désactivé**.

## Étapes suivantes

- [Deux caméras, commutation RC et double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/)
- [Enregistrer chaque vol sur le drone](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/)
- [Corrections RTK en 4G avec NTRIP](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/)
- [Appairer le drone avec Fleet Manager](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/fr/get-started/quick-start/
