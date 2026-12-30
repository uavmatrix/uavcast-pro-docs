# Réglages de la caméra

> Configurez une caméra Raspberry Pi CSI ou une webcam USB dans UAVcast-Pro et diffusez en H.264 à faible latence, par UDP, vers QGroundControl ou Mission Planner. Résolution, fréquence d’images et débit.

UAVcast-Pro capture la vidéo d’une caméra CSI Raspberry Pi ou d’une webcam USB, l’encode en H.264 et l’envoie en RTP sur UDP à chaque station sol qui a **Activer la vidéo** activé. Mission Planner et QGroundControl la lisent directement sur le port 5600. Une copie du flux alimente l’aperçu en direct de l’interface web et l’enregistreur embarqué. Ouvrez **Caméra → Réglages de la caméra**.

![Panneau de contrôle de la caméra avec CAM 1 réglé sur une caméra Raspberry Pi, réglages de résolution, de fréquence, de débit et de vitesse de rétablissement du flux, et le panneau Aperçu en direct](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Caméra → Réglages de la caméra avec une caméra Raspberry Pi en CAM 1, en 1536×864 et 30 FPS, débit Auto. L’aperçu en direct est désactivé ici.*

## Configurer la caméra

1. Branchez la caméra et allez dans **Caméra → Réglages de la caméra**.
2. Réglez **Activer la caméra ?** sur **Oui**.
3. Cliquez sur l’emplacement **CAM 1** et choisissez la caméra. Les caméras CSI s’affichent sous un nom du type *Raspberry Pi Camera - imx708 (CSI)* ou similaire ; les caméras USB, sous leur propre nom.
4. Dans **Réglages de la caméra**, choisissez une **Résolution** que votre caméra accepte. Les tailles non acceptées sont signalées.
5. Pour commencer, laissez **Choisir la fréquence** sur **Auto** et **Débit** à `0` (auto).
6. Dans **Réglages du flux**, cochez **Activer l'aperçu en direct ?** et sélectionnez **Départ**.
7. Dans les [stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/), activez **Activer la vidéo** pour chaque station qui doit recevoir la vidéo.

Si aucune caméra n’apparaît dans la liste, consultez les **Journaux des actions** en bas de la page : ils montrent chaque périphérique vérifié par le détecteur de caméra et la raison pour laquelle il a été ignoré.

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Activer la caméra ?** | **Oui** | **Oui**, **Non** | **Non** arrête complètement la vidéo. |
| **CAM 1** | Caméra Raspberry Pi | Caméras détectées, **Caméra réseau (RTSP)…**, **Saisir le pipeline personnalisé** | Choisissez **Caméra réseau (RTSP)…** pour une caméra IP ou un gimbal. Voir [Caméras réseau (IP)](https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/). Choisissez **Saisir le pipeline personnalisé** pour écrire votre propre pipeline GStreamer. Voir [Pipeline personnalisé](https://docs.uavmatrix.com/fr/uavcast-pro/camera/custom-pipeline/). |
| **Résolution** | `640x480` | Tailles annoncées par la caméra | Si la caméra ne peut pas fournir la taille, UAVcast-Pro passe à la plus grande taille acceptée et indique dans le journal celle qu’il a utilisée. |
| **Choisir la fréquence** | **Auto** | **Auto** ou les fréquences que la caméra accepte à cette résolution | **Auto** laisse la caméra choisir. |
| **Débit** | `0` (**Auto**) | 0–10000 kbps, par pas de 100 | Choisissez une valeur fixe pour les liaisons 4G. |
| **Vitesse de rétablissement du flux** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 images | Intervalle des images clés. Des valeurs basses rétablissent plus vite après une perte de paquets et réduisent les zones grises qui bavent sur le VPN, au prix de la bande passante. |
| **Réglages de retournement** | Désactivé | **Retournement vertical**, **Retournement horizontal** | Caméras CSI. |
| **Rotation** | `0°` | 0°, 90°, 180°, 270° | Caméras USB et autres caméras non CSI. |
| **Activer l'aperçu en direct ?** | Activé | Activé, désactivé | Aperçu sur cette page et sur la carte de vol. L’enregistrement utilise aussi cette copie du flux. |

Les réglages s’enregistrent au fur et à mesure. Si un flux en cours ne prend pas un changement en compte, sélectionnez **Redémarrer** sous **Réglages du flux**.

## Choisir les réglages selon votre liaison

Il n’existe pas de réglage unique : le débit doit tenir dans la partie la plus lente de la liaison, avec de la marge pour la télémétrie. Points de départ pour une caméra :

| Liaison | Résolution | Fréquence | Débit | Vitesse de rétablissement du flux |
| --- | --- | --- | --- | --- |
| Wi-Fi local ou Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Bonne 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 images |
| 4G faible ou longue portée | 1280x720 ou 854x480 | 15–20 | 800–1200 kbps | 15 images |

Si l’image se fige ou se couvre de gris après une perte de paquets, baissez d’abord le débit, puis baissez la **Vitesse de rétablissement du flux** pour que les images clés arrivent plus souvent.

### Charge CPU

L’indicateur **Charge système** montre à quel point l’encodeur travaille. Sur un Raspberry Pi 5, chaque flux est encodé par logiciel (le Pi 5 n’a pas d’encodeur H.264 matériel) : des résolutions élevées ou deux flux peuvent donc saturer le CPU. Quand il affiche *Le CPU approche de sa limite. Réduisez la résolution ou le débit.*, faites-le avant de voler.

## Aperçu en direct

**Aperçu en direct** lit le flux dans le navigateur, via le serveur média intégré (WebRTC sur le port **8889**). Il a quelques centaines de millisecondes de retard sur le flux UDP que reçoit votre station sol, selon le réseau. Utilisez le bouton d’ouverture dans un nouvel onglet pour le regarder en plein écran. Les navigateurs démarrent l’aperçu en sourdine ; réactivez le son dans le lecteur si vous utilisez l’[audio](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/).

L’aperçu nécessite que le navigateur atteigne directement le port 8889 du drone. Il fonctionne sur le réseau local et sur un VPN, mais pas via **Ouvrir via proxy** de Fleet Manager, qui ne transporte que l’interface web. Sur Internet, joignez le drone par son adresse VPN (Tailscale ou ZeroTier) pour voir l’aperçu.

## Envoi du flux

| Flux | Transport | Port sur la station sol |
| --- | --- | --- |
| Vidéo de la caméra 1 | H.264, RTP sur UDP | **Port vidéo** (par défaut `5600`) |
| Vidéo de la caméra 2 (double flux) | H.264, RTP sur UDP | **Port vidéo (caméra 2)**, par défaut Port vidéo + 1 (`5601`) |
| Audio (facultatif) | Opus ou [AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac), RTP sur UDP | Port vidéo + 2 (`5602`) |
| Aperçu | WebRTC | Du navigateur au drone, port 8889 |

Le drone pousse le flux vers la station sol. La station sol n’a pas besoin de le demander, et rien sur le drone n’écoute les connexions vidéo entrantes.

## Voir aussi

- [Caméras réseau (IP)](https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/)
- [Deux caméras : changement par canal RC et double flux](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/)
- [Audio](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/)
- [Enregistrements et revue de vol](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/)
- [Pipeline GStreamer personnalisé](https://docs.uavmatrix.com/fr/uavcast-pro/camera/custom-pipeline/)
- [Dépannage : caméra non détectée](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/)
- [Dépannage : vidéo saccadée ou retardée](https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/fr/uavcast-pro/camera/
