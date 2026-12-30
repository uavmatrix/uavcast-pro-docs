# Pipeline GStreamer personnalisé

> Utilisez un pipeline GStreamer personnalisé dans UAVcast-Pro pour diffuser une caméra IP RTSP, une caméra thermique, du H.265 ou une mire de test, avec des exemples et le comportement de l’aperçu et des destinations.

Quand la prise en charge intégrée ne couvre pas votre caméra, donnez à UAVcast-Pro votre propre pipeline GStreamer. Les cas typiques sont une caméra IP RTSP ou une caméra sur nacelle, une caméra thermique, le H.265, ou un envoi vers une adresse fixe. UAVcast-Pro exécute le pipeline comme service caméra, le redémarre s’il échoue, et peut toujours alimenter l’aperçu en direct et l’enregistreur.

> **Une caméra IP RTSP ou une nacelle n’a pas besoin de pipeline**
>
> Ajoutez-la plutôt comme [caméra réseau](https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/). Elle utilise alors votre liste de stations sol, la liaison directe, le double flux et le changement par canal RC comme n’importe quelle autre caméra, et se reconnecte toute seule.

## Configurer un pipeline personnalisé

1. Allez dans **Caméra → Réglages de la caméra**.
2. Cliquez sur l’emplacement **CAM 1** et choisissez **Saisir le pipeline personnalisé**.
3. Saisissez le pipeline dans **Pipeline personnalisé**, sans le préfixe `gst-launch-1.0`. (Si vous le collez avec ce préfixe, UAVcast-Pro le retire.)
4. Sélectionnez **Départ** (ou **Redémarrer**), puis vérifiez les erreurs dans les **Journaux des actions**.

> **Le pipeline personnalisé ignore votre liste de stations sol**
>
> Le pipeline décide où va la vidéo. **Port vidéo** et **Activer la vidéo** sur les [stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) n’ont aucun effet : mettez l’adresse et le port de la station sol dans le `udpsink` du pipeline.

Testez le pipeline en SSH avec `gst-launch-1.0 -v <pipeline>` avant de le coller. Les messages d’erreur y sont plus clairs.

## Exemples

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Remplacez les adresses IP par celles de vos stations sol (adresses VPN sur la 4G).

## Aperçu en direct et enregistrement

Avec **Activer l'aperçu en direct ?** coché, UAVcast-Pro ajoute à votre pipeline une branche qui envoie la vidéo encodée au serveur média intégré. L’aperçu, la fenêtre vidéo de la carte de vol et l’enregistrement continuent donc de fonctionner. Il trouve automatiquement le bon endroit :

- Si votre pipeline contient `tee name=t`, il ajoute une branche à partir de ce tee.
- Sinon, il divise le flux juste avant `rtph264pay` ou `rtph265pay`.
- Pour une source RTSP sans parseur reconnu, il laisse le pipeline tel quel, et il n’y a pas d’aperçu.

Pour un résultat plus prévisible, terminez votre flux encodé par `h264parse` et un `tee name=t`, et placez votre propre `udpsink` sur une branche de ce tee.

## Limites

- Le double flux, le changement de caméra par canal RC et les réglages par caméra ne s’appliquent pas à un pipeline personnalisé. Le pipeline constitue toute la configuration vidéo.
- La résolution, la fréquence d’images, le débit et les réglages de retournement sont masqués, car le pipeline les définit.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/camera/custom-pipeline/
