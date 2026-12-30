# Deux caméras : changement par RC ou double flux

> Branchez deux caméras à UAVcast-Pro et changez de caméra depuis votre émetteur RC, ou diffusez les deux en même temps avec le double flux. Réglages, ports et processeur.

UAVcast-Pro gère deux caméras, par exemple une caméra avant et une caméra orientée vers le bas ou à zoom. Vous choisissez entre deux modes :

|  | **Changement** (par défaut) | **Double flux** |
| --- | --- | --- |
| Ce que reçoit la station au sol | Un seul flux vidéo, montrant la caméra 1 ou la caméra 2 | Deux flux vidéo en même temps |
| Comment choisir | Les badges de caméra dans l’interface web, ou un canal RC | Les deux en direct |
| Ports | **Port vidéo** | Caméra 1 sur **Port vidéo**, caméra 2 sur **Port vidéo (caméra 2)** (par défaut : port vidéo + 1) |
| Processeur et bande passante | Un seul encodage | Deux encodages, soit environ le double de la liaison montante |

## 1. Ajouter la seconde caméra

1. Branchez les deux caméras. Deux caméras CSI sur un Pi 5, une caméra CSI et une caméra USB, ou deux caméras USB fonctionnent toutes.
2. Ouvrez **Caméra → Réglages de la caméra**. Les emplacements de caméra affichent **CAM 1** et **CAM 2**.
3. Cliquez sur **Ajouter une caméra** dans le second emplacement et choisissez la caméra.
4. **La résolution et la fréquence de la caméra 1 seront utilisées** en mode changement. Si la caméra 2 prend en charge la résolution de la caméra 1, activez **Aligner sur la résolution de la caméra 1** ; sinon, la caméra 2 garde sa propre résolution et est redimensionnée pour correspondre.

Si une caméra n’apparaît pas dans la liste, consultez [Caméra non détectée](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/).

## 2a. Changer de caméra depuis votre émetteur

1. Sous **Changement de caméra par canal RC**, activez **Activer le changement de caméra par canal RC**.
2. Choisissez un canal libre dans **Canal RC**. Par défaut, c’est le canal 7.
3. Affectez un interrupteur à deux positions de votre émetteur à ce canal.
4. Actionnez l’interrupteur et surveillez **PWM actuel** : en dessous de 1500 µs, la caméra 1 est sélectionnée ; au-dessus de 1500 µs, c’est la caméra 2.

![Panneau de commande de la caméra avec Activer la caméra réglé sur Oui, CAM 1 rempli et un emplacement vide Ajouter une caméra](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Panneau de commande de la caméra avec une seule caméra. Le panneau Changement de caméra par canal RC n’apparaît sous celui-ci qu’une fois CAM 2 ajoutée et le double flux désactivé.*

Tant que le changement par RC est activé, les badges de caméra dans l’interface web ne changent pas de caméra. Désactivez le changement par RC pour sélectionner à nouveau les caméras à la main.

## 2b. Diffuser les deux caméras en même temps

1. Activez **Double flux**. Le badge affiche **Les deux en direct**.
2. Chaque caméra a désormais sa propre résolution, fréquence et débit sous **Réglages par caméra**.
3. Ouvrez **Stations sol**. Chaque destination affiche désormais **Port vidéo (caméra 2)**. Laissez-le vide pour utiliser **Port vidéo** + 1 (5601), ou saisissez un port.
4. Sur la station au sol, recevez le second flux sur ce port, par exemple avec une seconde source vidéo dans QGroundControl ou une fenêtre GStreamer : voir [Stations sol et vidéo](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/#set-up-the-receiving-side) pour QGroundControl, Mission Planner et GStreamer sur chaque système d’exploitation.

> **Surveillez le processeur**
>
> UAVcast-Pro encode la vidéo en logiciel. Avec deux flux, surveillez la **Charge système**. Lorsqu’elle indique **Le processeur approche de sa limite**, réduisez la résolution ou le débit d’un flux, ou désactivez le second flux. Un Raspberry Pi 4 ou 5 est recommandé pour le double flux.

La **Carte de vol** affiche une fenêtre vidéo par flux actif. Vous pouvez les masquer sous forme d’onglets en bas de la carte.

## Planification des ports

Avec le double flux activé, chaque destination utilise deux ports vidéo, et l’audio (si **Envoyer l’audio aux stations sol** est activé) utilise le port vidéo + 2. Si vous ajoutez d’autres destinations sur le même ordinateur, espacez leurs ports vidéo d’au moins trois, par exemple 5600 et 5610.

## Enregistrer les deux caméras

Sous **Caméra → Enregistrements → Paramètres**, **Enregistrer la caméra 2** ne fonctionne que lorsque le double flux est activé. Voir [Enregistrer les vols et les analyser](https://docs.uavmatrix.com/fr/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/fr/guides/dual-camera-rc-switching/
