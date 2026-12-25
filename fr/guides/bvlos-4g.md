# Voler hors vue en 4G

> Faites voler un drone en 4G/LTE avec UAVcast-Pro, un modem cellulaire et le VPN de Fleet Manager, avec télémétrie et vidéo en direct dans QGroundControl ou Mission Planner.

Ce guide vous mène de l’établi au vol sur le réseau cellulaire : télémétrie et vidéo en direct dans QGroundControl ou Mission Planner, partout où les deux extrémités ont une couverture mobile. Il utilise le VPN fourni avec [Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/), inclus dans votre licence UAVcast-Pro. Ainsi, aucun des deux côtés n’a besoin d’adresse IP publique ni de redirection de port.

**Durée :** environ une heure. **Il vous faut :**

- Un ordinateur compagnon (Raspberry Pi 4 ou 5, ou une autre [carte prise en charge](https://docs.uavmatrix.com/fr/reference/supported-hardware/)) avec UAVcast-Pro [installé](https://docs.uavmatrix.com/fr/get-started/installation/) et la [licence activée](https://docs.uavmatrix.com/fr/get-started/license-activation/).
- Un contrôleur de vol MAVLink (ArduPilot ou PX4), un câble de données USB ou un câblage sur le port TELEM.
- Un modem USB 4G/LTE et une carte SIM de données. Désactivez d’abord le code PIN de la carte SIM dans un téléphone : cela évite bien des ennuis.
- Une caméra, si vous voulez de la vidéo.
- Un ordinateur portable avec QGroundControl ou Mission Planner, et le [client Tailscale](https://tailscale.com/download).
- Une [organisation Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/set-up-organization/) dont vous êtes Propriétaire ou Administrateur.

> **Règles pour le vol hors vue (BVLOS)**
>
> Le vol hors vue (BVLOS) nécessite une autorisation dans la plupart des pays. UAVcast-Pro vous fournit la liaison ; l’autorisation d’exploitation, l’évaluation des risques et les failsafes restent de votre responsabilité.

## Principe de fonctionnement

```text
Contrôleur de vol ──USB/UART── UAVcast-Pro ──4G──► internet ──► ordinateur portable
                                    │                               │
                                    └──── VPN Fleet Manager ────────┘
                  télémétrie et vidéo sur les ports de l’affectation de flux
```

Le drone envoie le MAVLink et la vidéo H.264 à l’adresse VPN de votre ordinateur portable. Le VPN rend l’ordinateur portable joignable en 4G, comme si les deux appareils étaient sur le même réseau local.

> **Vous préférez votre propre VPN ?**
>
> Vous pouvez utiliser votre propre réseau ZeroTier ou votre tailnet Tailscale à la place de Fleet Manager : voir [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/) et [Accès à distance avec Tailscale](https://docs.uavmatrix.com/fr/guides/remote-access-tailscale/). Les étapes 1, 2 et 7 à 9 ci-dessous restent les mêmes.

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

## 3. Activer le VPN dans Fleet Manager

Dans Fleet Manager, ouvrez **Réseau**. Si le bouton **Activer le réseau VPN** apparaît, sélectionnez-le. Il crée le réseau privé de votre organisation. Voir [Réseau et VPN](https://docs.uavmatrix.com/fr/fleet-manager/network/).

## 4. Appairer le drone et le placer sur le VPN

1. Dans UAVcast-Pro, allez dans **Gestion → Gestion de flotte** et sélectionnez **Connecter à Fleet Manager**. Notez le code à 8 chiffres.
2. Dans Fleet Manager, allez dans **Flotte → Appairer un appareil**, saisissez le code et confirmez l’appareil.
3. À l’étape **Connexion VPN**, laissez **Activer le VPN pour ce drone** coché et sélectionnez **Terminer l’appairage**.
4. Le drone apparaît sous **Réseau → Appareils connectés** avec le type **UAV** et une adresse `100.x.y.z`.

Procédure complète : [Appairer votre premier UAV](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/).

## 5. Placer l’ordinateur portable sur le VPN

1. Installez Tailscale sur l’ordinateur portable. Vous n’avez pas besoin de compte Tailscale : Fleet Manager exploite son propre serveur VPN.
2. Dans Fleet Manager, sur **Réseau → Appareils**, copiez la **Commande de connexion GCS** sous **Connecter un appareil** et exécutez-la sur l’ordinateur portable en tant qu’administrateur (`sudo` sous macOS et Linux).
3. L’ordinateur portable apparaît dans **Appareils connectés**. Dans la colonne **Type**, sélectionnez **Configurer**, choisissez **Station de contrôle au sol (GCS)** et sélectionnez **Terminer la configuration**.
4. Test : `ping <drone VPN IP>` depuis l’ordinateur portable. Vous pouvez maintenant ouvrir l’interface web du drone à l’adresse `http://<drone VPN IP>/`.

Détails et captures d’écran : [Connecter une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).

## 6. Envoyer la télémétrie et la vidéo à l’ordinateur portable

1. Dans Fleet Manager, allez dans **Réseau → Affectations des flux** et sélectionnez **Ajouter une affectation**.
2. Choisissez le drone et l’ordinateur portable, puis sélectionnez **Créer l’affectation**. Fleet Manager envoie la destination au drone ; elle apparaît sur la page **Stations sol** du drone, avec une icône en forme de nuage.
3. Lisez les ports vidéo et télémétrie dans la colonne **Ports**. Pour le premier drone d’un ordinateur portable, ce sont les valeurs par défaut, `5600` et `14550`.
4. Sur l’ordinateur portable, autorisez l’UDP entrant sur ces ports dans le pare-feu (commandes dans [Pas de vidéo, contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Démarrer la caméra

1. Ouvrez **Caméra → Réglages de la caméra**, réglez **Activer la caméra ?** sur **Oui** et choisissez la caméra dans **Choisir la caméra**.
2. Pour la 4G/LTE, commencez avec **Résolution** sur 1280×720, **Choisir la fréquence** sur 15–20 et **Débit :** autour de 1000–1500 kbps.
3. Les réglages s’enregistrent au fur et à mesure. Appuyez sur **Départ** si la caméra ne tourne pas encore.

## 8. Ouvrir la station au sol

- **QGroundControl** se connecte à l’UDP 14550 tout seul. Pour la vidéo, réglez **Source** sur **UDP h.264 Video Stream** sur le port vidéo de l’affectation, dans les réglages vidéo.
- **Mission Planner** : choisissez **UDP**, appuyez sur **Connect**, saisissez le port de télémétrie de l’affectation. Pour la vidéo, réglez la source GStreamer comme décrit sur la page [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/).

## 9. Tester la 4G avant de voler

1. Désactivez le Wi-Fi de l’ordinateur compagnon, ou éloignez le drone de celui-ci, pour que la seule voie passe par le modem.
2. Vérifiez le tableau de bord : **Réseau mobile** connecté, **VPN** connecté, **Station sol** *Envoi*, **Vidéo** en cours.
3. Surveillez la liaison pendant 10 minutes au sol, idéalement sur le site de décollage. Repérez les figements de la vidéo et les coupures de télémétrie.
4. Dans **Contrôleur de vol → Connexion**, vérifiez **Informations sur le failsafe GCS**. Si elle affiche **Attention - Failsafe désactivé**, activez le failsafe GCS sur le contrôleur de vol (ArduPilot : `FS_GCS_ENABL` sur Plane, `FS_GCS_ENABLE` sur Copter ; PX4 : `NAV_DLL_ACT`) et choisissez son action, pour que le drone agisse seul quand la liaison tombe.

> **Enregistrez chaque vol**
>
> Activez **Enregistrer automatiquement à l’armement** sous **Caméra → Enregistrements → Paramètres**. Vous obtenez la vidéo et un journal de télémétrie de chaque vol, pour une analyse ultérieure : [Enregistrer les vols et les analyser](https://docs.uavmatrix.com/fr/guides/recording-flight-review/).

> **UAVnet est en fin de vie**
>
> UAVnet, contrôleur ZeroTier hébergé par UAVmatrix, est abandonné au profit de Fleet Manager. Si vos drones utilisent aujourd’hui un réseau UAVnet, basculez-les sur le VPN Fleet Manager comme décrit ci-dessus.

## Pour aller plus loin

- [Diffuser MAVLink et vidéo vers plusieurs stations au sol](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/)
- [Ajouter des corrections RTK depuis un serveur NTRIP](https://docs.uavmatrix.com/fr/guides/rtk-ntrip-caster/)
- Vous gérez plusieurs drones ? [Intégrer une flotte de drones avec Fleet Manager](https://docs.uavmatrix.com/fr/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/fr/guides/bvlos-4g/
