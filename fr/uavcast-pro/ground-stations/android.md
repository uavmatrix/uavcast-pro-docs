# Android et tablettes

> Recevez la télémétrie et la vidéo en direct d’UAVcast-Pro sur un téléphone ou une tablette Android avec QGroundControl, en Wi-Fi ou en 4G via un VPN, avec l’option navigateur pour iPad.

QGroundControl pour Android reçoit la télémétrie de UAVcast-Pro sur l’UDP 14550 et la vidéo sur l’UDP 5600, exactement comme la version bureau. En 4G, installez l’application Tailscale ou ZeroTier sur la tablette pour que le drone puisse la joindre.

## Configurer QGroundControl sur Android

1. Installez **QGroundControl** depuis [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Connectez la tablette au réseau vers lequel le drone envoie :

   - **Même Wi-Fi** : trouvez l’adresse IP de la tablette dans **Paramètres → Wi-Fi → (votre réseau) → Avancé** ou équivalent.
   - **En 4G** : installez l’application [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) ou [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), rejoignez le même réseau que le drone (voir [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/)) et notez l’adresse VPN de la tablette.

3. Sur le drone, ajoutez une destination dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) avec l’IP de la tablette, et **Activer la télémétrie** et **Activer la vidéo** activés.

4. Ouvrez QGroundControl. Le véhicule apparaît dès que la télémétrie arrive.

5. Pour la vidéo : icône **Q** → **Application Settings** → **Video** (sur les anciennes versions, la section **Video** de **General**), réglez **Source** sur **UDP h.264 Video Stream** et vérifiez que l’adresse UDP utilise le port `5600`.

Une fois que tout fonctionne, la vue **Fly** affiche le drone sur la carte, avec son mode de vol et sa batterie dans la barre d’outils, et l’image de la caméra dans la petite fenêtre vidéo en coin d’écran. Touchez la fenêtre pour permuter la vidéo et la carte.

> **Gardez l’application VPN connectée**
>
> Android peut arrêter les applications VPN en arrière-plan pour économiser la batterie. Excluez ZeroTier ou Tailscale de l’optimisation de la batterie, et gardez le VPN activé pendant le vol.

Les détails sur les réglages vidéo, le mode faible latence et les problèmes courants se trouvent sur la [page QGroundControl](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone et autres appareils : utilisez le navigateur

L’interface web d’UAVcast-Pro fonctionne dans tout navigateur récent. Sur un iPad ou un téléphone, ouvrez `http://<drone-ip>` (l’adresse VPN en 4G) et utilisez la [carte de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/) : carte en direct, HUD de cockpit, vidéo caméra, armement et désarmement, et RTL. La vidéo affichée est l’aperçu en direct (WebRTC), donc le navigateur doit pouvoir joindre le port 8889 du drone.

## Problèmes courants

| Symptôme | Solution |
| --- | --- |
| Le véhicule n’apparaît jamais en 4G | L’application VPN de la tablette est désactivée, ou la destination utilise l’IP du Wi-Fi. Utilisez l’adresse VPN de la tablette. |
| Ça fonctionne jusqu’à ce que l’écran s’éteigne | Android a mis en pause l’application VPN. Désactivez l’optimisation de la batterie pour elle. |
| La télémétrie fonctionne, mais pas de vidéo | Vérifiez **Activer la vidéo**, la caméra et les réglages de source vidéo dans QGroundControl. |

Source: https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/android/
