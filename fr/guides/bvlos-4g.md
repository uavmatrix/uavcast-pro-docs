# Voler hors vue en 4G

> Faites voler un drone en 4G/LTE avec UAVcast-Pro, un modem cellulaire et votre propre VPN Tailscale ou ZeroTier, avec télémétrie et vidéo en direct dans QGroundControl ou Mission Planner.

Ce guide vous mène de l’établi au vol sur le réseau cellulaire : télémétrie et vidéo en direct dans QGroundControl ou Mission Planner, partout où les deux extrémités ont une couverture mobile. En 4G, le drone n’a pas d’adresse publique que votre ordinateur portable peut atteindre : les deux rejoignent donc le même VPN (votre propre tailnet Tailscale ou réseau ZeroTier), et aucun des deux côtés n’a besoin d’adresse IP publique ni de redirection de port.

[Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/) affiche et pilote le drone sans aucun VPN ; ce guide sert lorsque vous voulez en plus une station sol à vous.

**Durée :** environ une heure. **Il vous faut :**

- Un ordinateur compagnon (Raspberry Pi 4 ou 5, ou une autre [carte prise en charge](https://docs.uavmatrix.com/fr/reference/supported-hardware/)) avec UAVcast-Pro [installé](https://docs.uavmatrix.com/fr/get-started/installation/) et la [licence activée](https://docs.uavmatrix.com/fr/get-started/license-activation/).
- Un contrôleur de vol MAVLink (ArduPilot ou PX4), un câble de données USB ou un câblage sur le port TELEM.
- Un modem USB 4G/LTE et une carte SIM de données. Désactivez d’abord le code PIN de la carte SIM dans un téléphone : cela évite bien des ennuis.
- Une caméra, si vous voulez de la vidéo.
- Un ordinateur portable avec QGroundControl ou Mission Planner, et le [client Tailscale](https://tailscale.com/download) ou ZeroTier.
- Votre propre tailnet Tailscale ou réseau ZeroTier, avec un compte qui vous permet d’y connecter des appareils.

> **Règles pour le vol hors vue (BVLOS)**
>
> Le vol hors vue (BVLOS) nécessite une autorisation dans la plupart des pays. UAVcast-Pro vous fournit la liaison ; l’autorisation d’exploitation, l’évaluation des risques et les failsafes restent de votre responsabilité.

## Principe de fonctionnement

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Le drone envoie le MAVLink et la vidéo H.264 à l’adresse VPN de votre ordinateur portable. Le VPN rend l’ordinateur portable joignable en 4G, comme si les deux appareils étaient sur le même réseau local.

## 1. Connecter le contrôleur de vol

1. Branchez le contrôleur de vol sur l’ordinateur compagnon en USB, ou câblez un port TELEM (TX→RX, RX→TX, GND→GND) et activez MAVLink sur ce port (`SERIALx_PROTOCOL = 2` sur ArduPilot, `MAV_x_CONFIG` sur PX4).
2. Dans UAVcast-Pro, ouvrez **Contrôleur de vol → Connexion**. Choisissez **USB** ou **UART / Série** sous **Type de liaison**, et laissez **Port** et **Débit** sur **Automatique**.
3. Attendez que le statut soit **Connecté** et qu’un véhicule apparaisse dans **Véhicule**. S’il reste sur **Pas de heartbeat**, consultez [Pas de heartbeat MAVLink](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/).

## 2. Configurer le modem

1. Branchez le modem et ouvrez **Modem**.
2. Réglez **Activer le modem cellulaire ?** sur **Oui** et choisissez le **Type de modem** : **HiLink** pour les modems qui agissent comme un adaptateur réseau USB (par exemple Huawei E3372h), **Traditionnel (PPP)** pour les autres.
3. Pour un modem traditionnel, laissez **Nom du point d’accès (APN, facultatif)** vide. UAVcast-Pro trouve l’APN de votre carte SIM et le mémorise.
4. Sous **Informations sur le modem**, attendez un opérateur et une adresse IPv4.
5. Allez dans **Réseaux** et choisissez **Priorité au modem (mode extérieur)**, pour que le trafic passe par le modem même lorsqu’un Wi-Fi est à proximité.

Détails : [Modem cellulaire](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/). Si le modem se connecte mais que rien ne charge : [Le modem se connecte sans accès à internet](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/).

## 3. Mettre le drone sur un VPN

1. Dans UAVcast-Pro, ouvrez les réglages **VPN** et réglez **Activer le VPN** sur **Oui**.
2. Choisissez **Tailscale** ou **ZeroTier** et connectez le drone : pour Tailscale, utilisez **Connexion web → Générer l’URL de connexion** ou une **Clé d’authentification** ; pour ZeroTier, saisissez votre **ID du réseau** et autorisez le drone dans votre contrôleur ZeroTier.
3. Attendez que **Informations VPN** affiche **Connecté** avec une adresse `100.x.y.z` (Tailscale) ou `10.x` (ZeroTier).

Détails : [Joindre votre drone en 4G avec un VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/) et [Accès à distance avec Tailscale](https://docs.uavmatrix.com/fr/guides/remote-access-tailscale/).

## 4. Mettre l’ordinateur portable sur le même VPN

1. Installez le client Tailscale ou ZeroTier sur l’ordinateur portable et rejoignez le même tailnet ou réseau.
2. Notez l’adresse VPN de l’ordinateur portable : `tailscale ip` (ou l’application Tailscale), ou l’adresse de l’adaptateur ZeroTier.
3. Test : `ping <drone VPN IP>` depuis l’ordinateur portable. Vous pouvez maintenant ouvrir l’interface web du drone à l’adresse `http://<drone VPN IP>/`.

## 5. Envoyer la télémétrie et la vidéo à l’ordinateur portable

1. Dans UAVcast-Pro, ouvrez **Stations sol** et cliquez sur **Ajouter une destination**.
2. Dans **IP ou hôte de destination**, saisissez l’adresse **VPN** de l’ordinateur portable, et non son adresse Wi-Fi.
3. Réglez les ports de télémétrie et de vidéo. Les valeurs par défaut sont `14550` et `5600`. Activez les interrupteurs **Télémétrie** et **Vidéo**.
4. Sur l’ordinateur portable, autorisez l’UDP entrant sur ces ports dans le pare-feu (commandes dans [Pas de vidéo, contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Démarrer la caméra

1. Ouvrez **Caméra → Réglages de la caméra**, réglez **Activer la caméra ?** sur **Oui** et choisissez la caméra dans **Choisir la caméra**.
2. Pour la 4G/LTE, commencez avec **Résolution** sur 1280×720, **Choisir la fréquence** sur 15–20 et **Débit :** autour de 1000–1500 kbps.
3. Les réglages s’enregistrent au fur et à mesure. Appuyez sur **Départ** si la caméra ne tourne pas encore.

## 7. Ouvrir la station au sol

- **QGroundControl** se connecte à l’UDP 14550 tout seul. Pour la vidéo, réglez **Source** sur **UDP h.264 Video Stream** sur le port vidéo de la destination, dans les réglages vidéo.
- **Mission Planner** : choisissez **UDP**, appuyez sur **Connect**, saisissez le port de télémétrie de la destination. Pour la vidéo, réglez la source GStreamer comme décrit sur la page [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/).

## 8. Tester la 4G avant de voler

1. Désactivez le Wi-Fi de l’ordinateur compagnon, ou éloignez le drone de celui-ci, pour que la seule voie passe par le modem.
2. Vérifiez le tableau de bord : **Réseau mobile** connecté, **VPN** connecté, **Station sol** *Envoi*, **Vidéo** en cours.
3. Surveillez la liaison pendant 10 minutes au sol, idéalement sur le site de décollage. Repérez les figements de la vidéo et les coupures de télémétrie.
4. Dans **Contrôleur de vol → Connexion**, vérifiez **Informations sur le failsafe GCS**. Si elle affiche **Attention - Failsafe désactivé**, activez le failsafe GCS sur le contrôleur de vol (ArduPilot : `FS_GCS_ENABL` sur Plane, `FS_GCS_ENABLE` sur Copter ; PX4 : `NAV_DLL_ACT`) et choisissez son action, pour que le drone agisse seul quand la liaison tombe.

> **Enregistrez chaque vol**
>
> Activez **Enregistrer automatiquement à l’armement** sous **Caméra → Enregistrements → Paramètres**. Vous obtenez la vidéo et un journal de télémétrie de chaque vol, pour une analyse ultérieure : [Enregistrer les vols et les analyser](https://docs.uavmatrix.com/fr/guides/recording-flight-review/).

> **UAVnet est en cours d’arrêt**
>
> UAVnet, contrôleur ZeroTier hébergé par UAVmatrix, est en cours d’arrêt. Si vos drones utilisent aujourd’hui un réseau UAVnet, passez-les sur votre propre réseau Tailscale ou ZeroTier comme décrit ci-dessus.

## Pour aller plus loin

- [Diffuser MAVLink et vidéo vers plusieurs stations au sol](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/)
- [Ajouter des corrections RTK depuis un serveur NTRIP](https://docs.uavmatrix.com/fr/guides/rtk-ntrip-caster/)
- Vous gérez plusieurs drones ? [Intégrer une flotte de drones avec Fleet Manager](https://docs.uavmatrix.com/fr/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/fr/guides/bvlos-4g/
