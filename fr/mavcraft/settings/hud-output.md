# Sortie HUD

> Utilisez la sortie HUD de MavCraft GCS pour partager la vidéo avec le HUD en RTSP ou RTP/UDP, ou l’enregistrer. Exemples à copier-coller pour OBS, VLC, ffplay et QGroundControl.

**Sortie HUD** envoie la vidéo avec le HUD à d’autres programmes de cet ordinateur ou de votre réseau, et peut l’enregistrer. Pour diffuser vers YouTube ou un autre service sur Internet, utilisez plutôt [Diffuser en direct](https://docs.uavmatrix.com/fr/mavcraft/settings/go-live/).

Ouvrez l’onglet **Vidéo** sur le bord droit et ouvrez la section **Sortie HUD**.

## Démarrer

![La section Sortie HUD : Envoyer Vidéo + HUD, serveur RTSP activé, port 8554, Qui peut regarder Cet ordinateur, le lien rtsp://127.0.0.1:8554/hud avec un bouton copier, RTP/UDP désactivé, Enregistrer désactivé, taille, fréquence d’images, débit, style du HUD et le bouton Démarrer la sortie HUD](https://docs.uavmatrix.com/fr/img/mavcraft/settings/video-hud-out.webp)

1. Choisissez quoi **Envoyer** : **Vidéo + HUD**, **HUD seulement** ou **Vidéo seulement**.

2. Activez une ou plusieurs sorties :

   - **Serveur RTSP :** d’autres programmes ouvrent un lien. C’est le plus simple.
   - **RTP/UDP :** MavCraft envoie la vidéo à une adresse et à un port.
   - **Enregistrer :** enregistre un fichier dans votre dossier Vidéos.

3. Cliquez sur **Démarrer la sortie HUD**.

4. Copiez le lien avec le bouton à côté, et collez-le dans l’autre programme.

> **Qui peut regarder**
>
> **Cet ordinateur** garde le lien privé pour les programmes de cet ordinateur. **Autres ordinateurs** affiche aussi des liens avec les adresses réseau de cet ordinateur. Le flux n’a pas de mot de passe : quiconque peut joindre cet ordinateur peut alors le regarder.

## Ouvrir dans un autre programme

**OBS Studio**

1. Dans **Sources**, cliquez sur **+** et choisissez **Media Source**.
2. Décochez **Fichier local**.
3. Collez le lien dans **Entrée**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Choisissez **Media › Open Network Stream** et collez le lien, ou lancez VLC depuis un terminal avec une courte mise en mémoire tampon réseau :

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Activez **RTP/UDP** dans MavCraft et réglez **Envoyer vers** sur l’adresse de l’autre ordinateur et le port 5600, par exemple `192.168.1.30:5600`. Dans QGroundControl, ouvrez **Application Settings › Video**, réglez **Source** sur **UDP h.264 Video Stream** et utilisez le port 5600.

Sur un autre ordinateur, remplacez `127.0.0.1` par l’adresse que MavCraft affiche après avoir démarré la sortie avec **Autres ordinateurs** sélectionné.

## Détails RTP/UDP

Le flux est du H.264 sur RTP, avec le type de charge utile 96. VLC ne peut pas l’ouvrir à partir de la seule adresse. Cliquez sur **Copier le SDP pour VLC** pendant que MavCraft envoie la vidéo, enregistrez le texte sous `hud.sdp` et ouvrez ce fichier dans VLC.

Exemple GStreamer pour le côté récepteur :

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Bon à savoir

- **Vidéo seulement** transmet le flux de la caméra sans le réencoder. Il lui faut un flux RTSP ou RTP/UDP dans la vue principale.
- La sortie HUD et [Diffuser en direct](https://docs.uavmatrix.com/fr/mavcraft/settings/go-live/) peuvent tourner en même temps.
- Un badge **OUT** sur la vidéo principale indique que la sortie est active.
- Les enregistrements utilisent le format et la limite de taille décrits dans [Vidéo › Stockage vidéo local](https://docs.uavmatrix.com/fr/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/hud-output/
