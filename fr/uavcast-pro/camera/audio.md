# Audio

> Ajoutez le son d’un micro USB ou du micro intégré d’une webcam à l’aperçu en direct d’UAVcast-Pro, et envoyez-le aux stations sol en Opus ou AAC par RTP sur le Port vidéo + 2.

UAVcast-Pro peut ajouter le son d’un micro USB ou du micro intégré d’une caméra USB. L’audio est encodé en Opus ou en AAC, ce qui coûte peu de CPU et de bande passante. Il est toujours lu dans l’aperçu en direct, et vous pouvez aussi l’envoyer à vos stations sol sous forme de flux RTP séparé. Vous le trouvez dans la carte **Audio**, sous **Caméra → Réglages de la caméra**.

## Activer l’audio

1. Branchez un micro USB, ou utilisez une webcam avec micro intégré.
2. Dans **Caméra → Réglages de la caméra**, activez **Audio**.
3. Laissez **Périphérique audio** sur **Auto (micro de la caméra s'il est présent)**, ou choisissez un périphérique. Utilisez **Tonalité de test (aucun microphone nécessaire)** pour tester la chaîne sans micro.
4. Surveillez l’indicateur. **Audio en direct** avec un vu-mètre qui bouge signifie que le son est capté.
5. Dans **Aperçu en direct**, activez le son du lecteur. Les navigateurs démarrent l’aperçu en sourdine.

![Carte Audio sur la page Caméra, avec l'interrupteur Audio désactivé et l'état Audio arrêté](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Caméra → Audio, désactivé. Activez-le pour choisir le micro et le débit.*

Un micro défaillant n’interrompt jamais la vidéo. L’indicateur affiche **Erreur audio** avec la raison.

## Envoyer l’audio aux stations sol

Activez **Envoyer l'audio aux stations sol**. UAVcast-Pro envoie alors un flux RTP séparé à chaque station sol qui reçoit la vidéo, sur le **Port vidéo + 2** de cette destination. Avec le port vidéo par défaut, c’est `5602`. Deux destinations sur le même ordinateur ont donc besoin de ports vidéo espacés d’au moins 3, par exemple `5600` et `5603`.

QGroundControl et Mission Planner ignorent l’audio. Lisez-le avec GStreamer :

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Le flux est en Opus à 48 kHz, avec le type de charge utile RTP 97. VLC peut le lire avec un fichier SDP qui décrit ces valeurs.

## Choisir Opus ou AAC

> **remarque**
>
> Le réglage **Format** nécessite UAVcast-Pro v6.6.5 ou une version plus récente.

**Format** définit le mode d’encodage du son. Gardez **Opus**, sauf si le récepteur ne prend pas en charge Opus. Beaucoup de serveurs de streaming ne le prennent pas en charge ; choisissez alors **AAC**. Il ajoute un peu de latence.

Les serveurs de streaming et les enregistreurs reçoivent l’image et le son dans un seul flux quand ils [le récupèrent en RTSP](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Cette commande transmet la vidéo H.264 et le son AAC à un serveur RTMP sans les réencoder :

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Avec **Envoyer l'audio aux stations sol** activé, l’AAC part vers le même port que l’Opus, avec le type de charge utile 98. Lisez-le avec GStreamer :

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

C’est de l’AAC-LC à 48 kHz en stéréo, envoyé en `mpeg4-generic` (RFC 3640). Les lignes [SDP correspondantes](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/vlc-and-rtsp/) se trouvent sur la page VLC.

- MavCraft lit les deux formats. Mettez-le à jour d’abord : les anciennes versions ne reconnaissent pas l’AAC en UDP ni sur la liaison directe.
- **Aperçu en direct** sur la page Caméra a du son dans les deux formats. Les navigateurs ne peuvent pas lire l’AAC en WebRTC : la page du serveur média, sur le port 8889, est donc muette avec l’AAC.

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Audio** | Désactivé | Activé, désactivé | Modifier un réglage audio redémarre le service caméra. |
| **Périphérique audio** | **Auto (micro de la caméra s'il est présent)** | Auto, périphériques de capture détectés, **Tonalité de test (aucun microphone nécessaire)** | Un périphérique enregistré mais débranché s’affiche comme *(non connecté)*. |
| **Format** | **Opus** | Opus, AAC | L’AAC est destiné aux serveurs de streaming et aux lecteurs sans prise en charge d’Opus. Nécessite la v6.6.5 ou une version plus récente. |
| **Débit** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32 à 64 kbps suffisent largement pour la voix et le bruit des moteurs. |
| **Envoyer l'audio aux stations sol** | Désactivé | Activé, désactivé | RTP (Opus ou AAC) vers le Port vidéo + 2 de chaque destination dont la vidéo est activée. |

## Dépannage

- *Aucun périphérique de capture audio trouvé* : branchez un micro USB ou une caméra avec micro intégré. Sur le drone, `arecord -l` liste les périphériques de capture.
- **Pas de signal** : le périphérique est ouvert mais silencieux. Vérifiez l’interrupteur de sourdine du micro, ou essayez **Tonalité de test**.
- Son dans l’aperçu mais pas sur la station sol : vérifiez que **Envoyer l'audio aux stations sol** est activé, que la destination a **Activer la vidéo** activé, et que votre récepteur écoute sur le Port vidéo + 2 et attend le **Format** choisi.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/
