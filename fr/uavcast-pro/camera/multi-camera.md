# Deux caméras : changement par canal RC et double flux

> Connectez deux caméras à UAVcast-Pro et basculez de l’une à l’autre depuis votre émetteur RC, ou diffusez les deux en même temps vers QGroundControl ou Mission Planner, sur des ports UDP séparés.

UAVcast-Pro gère deux caméras, par exemple une caméra FPV vers l’avant et une caméra orientée vers le bas ou sur nacelle. Vous pouvez les utiliser de deux façons :

- **Changement** : un seul flux, et vous choisissez la caméra qui l’alimente, depuis l’interface web ou depuis un canal RC de votre émetteur. Il utilise la bande passante et le CPU d’un seul flux.
- **Double flux** : les deux caméras diffusent en même temps, chacune sur son propre port UDP, avec sa propre résolution, sa fréquence et son débit. Il utilise deux fois plus de bande passante et de CPU.

Combinaisons prises en charge : CSI + USB, deux caméras USB, ou deux caméras CSI sur des cartes dotées de deux connecteurs caméra (Raspberry Pi 5, cartes porteuses Compute Module).

## Ajouter la seconde caméra

1. Allez dans **Caméra → Réglages de la caméra**. Vérifiez que **CAM 1** a une caméra.
2. Sélectionnez **Ajouter une caméra** à côté de CAM 1 et choisissez la seconde caméra. Elle apparaît dans l’emplacement **CAM 2**.
3. Cliquez sur un emplacement pour en faire la caméra active (*Cliquer pour passer à la caméra 2*).

En mode changement, les deux caméras partagent la résolution et la fréquence de la CAM 1 (*La résolution et la fréquence de la caméra 1 seront utilisées*). Si la caméra 2 n’accepte pas cette taille, elle utilise sa résolution native et est redimensionnée, sauf si vous activez **Aligner sur la résolution de la caméra 1** pour une caméra qui le permet.

## Changer de caméra depuis votre émetteur RC

**Changement de caméra par canal RC** apparaît quand deux caméras sont configurées et que le double flux est désactivé.

1. Sur votre émetteur, affectez un interrupteur à deux positions à un canal libre, par exemple le canal 7. Vérifiez dans Mission Planner, ou dans **Carte de vol → Radio**, que le canal passe entre environ 1000 et 2000 µs.
2. Sous **Changement de caméra par canal RC**, activez **Activer le changement de caméra par canal RC**.
3. Choisissez le **Canal RC**.
4. Basculez l’interrupteur et surveillez **PWM actuel**. En dessous de 1500, la caméra 1 est sélectionnée ; au-dessus de 1500, c’est la caméra 2.

![Panneau de contrôle de la caméra avec CAM 1 renseignée et un emplacement Ajouter une caméra vide](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Les emplacements de caméra : CAM 1 utilisée et Ajouter une caméra pour la seconde. Le changement de caméra par canal RC apparaît dès que les deux emplacements sont remplis et que le double flux est désactivé.*

Pendant que le changement RC est activé, cliquer sur un emplacement de caméra ne fait rien : c’est l’émetteur qui commande. Désactivez le changement RC pour choisir les caméras à la main.

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Activer le changement de caméra par canal RC** | Désactivé | Activé, désactivé |  |
| **Canal RC** | Canal 7 | Canal 1–18 | Lu sur l’entrée RC du contrôleur de vol. |
| Point de bascule | 1500 µs | fixe | PWM < 1500 = caméra 1, PWM > 1500 = caméra 2. |

## Diffuser les deux caméras en même temps (double flux)

1. Avec deux caméras configurées, activez **Double flux** sur la page Caméra. Le badge affiche **Les deux en direct**.
2. Sous **Réglages par caméra**, réglez la résolution, la fréquence et le débit de chaque caméra.
3. Sur les [stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/), chaque destination dispose désormais de **Port vidéo (caméra 2)**. Laissez-le vide pour utiliser **Port vidéo** + 1 (`5601`), ou saisissez un autre port. Avec plusieurs destinations sur un même ordinateur, espacez leurs ports vidéo de 3 (`5600`, `5603` …) pour que la caméra 2 et l’audio n’atterrissent pas sur le port d’une autre destination.
4. Configurez un second récepteur vidéo sur la station sol pour ce port.

La caméra 1 part vers le **Port vidéo** de chaque station sol (par défaut `5600`), et la caméra 2 vers **Port vidéo (caméra 2)** (par défaut `5601`).

QGroundControl n’affiche qu’un flux vidéo à la fois. Pour regarder la caméra 2, lancez un second récepteur : par exemple une seconde instance de QGroundControl sur le port 5601, Mission Planner avec une source GStreamer sur 5601, ou GStreamer directement :

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Surveillez le CPU et la liaison**
>
> Deux flux doublent la charge d’encodage et la bande passante. Surveillez la **Charge système** (*Le CPU approche de sa limite. Réduisez la résolution ou le débit d'un flux, ou désactivez le second flux.*) et gardez le débit total bien en dessous de votre liaison 4G. Un partage courant est du 1280x720 à 1500 kbps pour la caméra principale, et du 854x480 à 600 kbps pour la seconde.

La carte de vol affiche une fenêtre vidéo par flux actif. Les enregistrements peuvent inclure les deux caméras : voir **Enregistrer la caméra 2** dans [Enregistrements](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/).

## Dépannage

- **Seconde caméra absente de la liste** : deux caméras CSI nécessitent une carte à deux ports caméra. Sur un Raspberry Pi, redémarrez après l’installation d’UAVcast-Pro : l’installeur agrandit la mémoire caméra (CMA) pour que deux caméras puissent fonctionner ensemble.
- **Image de la caméra 2 étirée** : en mode changement, la caméra 2 est redimensionnée à la résolution de la caméra 1. Utilisez des caméras au même format d’image, ou activez **Aligner sur la résolution de la caméra 1**.
- **Le changement ne fait rien** : vérifiez **PWM actuel**. *Pas de signal* signifie que le contrôleur de vol ne transmet pas d’entrée RC sur ce canal.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/
