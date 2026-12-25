# Vidéo

> Configurez la vidéo du drone dans MavCraft GCS : trouvez une caméra ou tapez une adresse RTSP, UDP ou MJPEG, placez le HUD sur la vidéo, choisissez le décodeur et enregistrez sur disque.

L’onglet **Vidéo** sur le bord droit règle d’où vient la vidéo, comment elle s’affiche et comment elle s’enregistre. Pour l’envoyer à des spectateurs, voir [Diffuser en direct](https://docs.uavmatrix.com/fr/mavcraft/settings/go-live/) et [Sortie HUD](https://docs.uavmatrix.com/fr/mavcraft/settings/hud-output/).

## Source

![La section Source : un champ d’adresse avec udp://0.0.0.0:5600, un bouton Afficher et un bouton Arrêter, et État : Vidéo désactivée](https://docs.uavmatrix.com/fr/img/mavcraft/settings/video-source.webp)

Tapez ou collez l’adresse de votre flux, puis cliquez sur **Afficher**. **État** indique ce qui se passe.

Si vous ne connaissez pas l’adresse, utilisez **Trouver des sources vidéo** dans la section suivante.

```text
udp://0.0.0.0:5600                        H.264 ou H.265 sur RTP, envoyé au port 5600 de cet ordinateur
udp://239.255.0.1:5600                    la même chose, depuis un groupe de multidiffusion
rtsp://192.168.1.20:8554/main             une caméra ou un serveur RTSP
rtsp://user:password@192.168.1.20/stream  une caméra RTSP avec identifiants de connexion
http://192.168.1.20:8080/video            du MJPEG dans une page web
```

Un drone avec UAVcast-Pro, connecté par une [liaison directe](https://docs.uavmatrix.com/fr/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g), n’a pas besoin d’adresse. Sa vidéo démarre toute seule.

## Sources

![La section Sources : Aucune vidéo trouvée pour l’instant, un bouton Trouver des sources vidéo, un bouton Périphériques de capture USB, et Démarrer la vidéo automatiquement activé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/video-sources.webp)

- **Trouver des sources vidéo** cherche les flux sur le réseau et les liste. Cliquez sur l’un d’eux pour l’afficher, ou ajoutez-le comme un autre flux.
- **Périphériques de capture USB** liste les webcams et les clés de capture HDMI de cet ordinateur, par exemple un récepteur pour lunettes analogiques ou numériques.
- **Démarrer la vidéo automatiquement** affiche le premier flux trouvé : sur UDP 5600 à 5602, en RTSP sur le véhicule, ou annoncé par la caméra du véhicule.

## Affichage

![La section Affichage : superposition HUD Complet, Suivre le véhicule actif activé, Flux simultanés au maximum 6, Vue principale Carte, Format d’image Auto et le volume du son vidéo](https://docs.uavmatrix.com/fr/img/mavcraft/settings/video-display.webp)

- **Superposition HUD :** les instruments sur la vidéo. Choisissez **Complet**, **Minimal** ou **Arrêt**.
- **Suivre le véhicule actif :** quand vous passez à un autre véhicule, la vidéo passe à sa caméra.
- **Flux simultanés au maximum :** combien de cartes vidéo peuvent jouer ensemble. Baissez ce nombre sur un ordinateur lent.
- **Vue principale :** la carte ou la vidéo qui remplit la fenêtre. Double-cliquez sur la petite pour les échanger.
- **Format d’image :** laissez sur **Auto**, sauf si l’image semble étirée.
- **Volume du son vidéo :** activez le son d’une vidéo avec le bouton haut-parleur de cette vidéo.

## Décodage

![La section Décodage : Décodeur vidéo Automatique, et Mode faible latence activé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/video-decoding.webp)

- **Décodeur vidéo :** **Automatique** utilise la carte graphique quand il le peut, et le logiciel sinon. Choisissez-en un autre seulement si l’image est déformée ou se fige.
- **Mode faible latence :** saute les images en retard pour obtenir le délai le plus court. Désactivez-le pour une image plus fluide avec un peu plus de délai, par exemple quand vous ne faites que regarder ou enregistrer.

## Stockage vidéo local

![La section Stockage vidéo local : format d’enregistrement MP4, Supprimer automatiquement les enregistrements désactivé, et Espace de stockage max 20 Go](https://docs.uavmatrix.com/fr/img/mavcraft/settings/video-storage.webp)

- **Format du fichier d’enregistrement :** MP4 se lit partout et peut être relu avec les journaux de vol. MKV conserve ce qui a été enregistré si l’application ou l’ordinateur s’arrête au milieu. Les flux H.265 sont toujours enregistrés en MKV.
- **Supprimer automatiquement les enregistrements :** quand ce réglage est activé, un nouvel enregistrement supprime les plus anciens dès que le dossier dépasse **Espace de stockage max**.

Démarrez un enregistrement depuis le menu du clic droit de la vidéo.

La vidéo est désactivée tant que vous ne la démarrez pas. La [démo](https://docs.uavmatrix.com/fr/mavcraft/connections/#demo) affiche une caméra simulée.

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/video/
