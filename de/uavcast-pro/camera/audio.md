# Audio

> Ton von einem USB-Mikrofon oder dem eingebauten Mikrofon einer Webcam in die UAVcast-Pro-Livevorschau einfügen und als Opus oder AAC über RTP auf Videoport + 2 an Bodenstationen senden.

UAVcast-Pro kann Ton von einem USB-Mikrofon oder dem eingebauten Mikrofon einer USB-Kamera hinzufügen. Der Ton wird als Opus oder AAC kodiert, was wenig Rechenleistung und Bandbreite kostet. Er wird immer in der Livevorschau abgespielt. Sie können ihn außerdem als eigenen RTP-Stream an Ihre Bodenstationen senden. Sie finden ihn in der Karte **Audio** unter **Kamera → Kameraeinstellungen**.

## Audio einschalten

1. Schließen Sie ein USB-Mikrofon an oder nutzen Sie eine Webcam mit eingebautem Mikrofon.
2. Schalten Sie unter **Kamera → Kameraeinstellungen** **Audio** ein.
3. Lassen Sie das **Audiogerät** auf **Auto (Kameramikrofon, falls vorhanden)** stehen oder wählen Sie ein Gerät. Mit **Testton (kein Mikrofon nötig)** prüfen Sie den Weg, ohne ein Mikrofon anzuschließen.
4. Beobachten Sie die Anzeige. **Audio live** mit einer bewegten Pegelanzeige bedeutet, dass Ton erfasst wird.
5. Heben Sie in der **Live-Vorschau** die Stummschaltung des Players auf. Browser starten die Vorschau stummgeschaltet.

![Karte Audio auf der Seite Kamera mit ausgeschaltetem Audio-Schalter und dem Status Audio aus](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Audio, ausgeschaltet. Schalten Sie es ein, um Mikrofon und Bitrate zu wählen.*

Ein ausgefallenes Mikrofon unterbricht nie das Video. Die Anzeige zeigt stattdessen **Audiofehler** mit dem Grund.

## An Bodenstationen senden

Schalten Sie **Audio an Bodenstationen senden** ein. UAVcast-Pro sendet dann einen eigenen RTP-Stream an jede Bodenstation, die Video empfängt, und zwar auf deren **Videoport + 2**. Mit dem Standard-Videoport ist das `5602`. Zwei Ziele auf demselben Computer brauchen deshalb Videoports mit mindestens 3 Abstand, zum Beispiel `5600` und `5603`.

QGroundControl und Mission Planner ignorieren Ton. Spielen Sie ihn mit GStreamer ab:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Der Stream ist Opus mit 48 kHz und dem RTP-Payload-Typ 97. VLC kann ihn mit einer SDP-Datei abspielen, die diese Werte beschreibt.

## Opus oder AAC wählen

> **hinweis**
>
> Die Einstellung **Format** benötigt UAVcast-Pro v6.6.5 oder neuer.

**Format** legt fest, wie der Ton kodiert wird. Behalten Sie **Opus** bei, außer der Empfänger unterstützt Opus nicht. Viele Streaming-Server tun das nicht. Wählen Sie dann **AAC**. Es erhöht die Verzögerung etwas.

Streaming-Server und Rekorder bekommen Bild und Ton in einem Stream, wenn sie ihn [per RTSP abrufen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Dabei werden H.264-Video und AAC-Ton ohne erneutes Kodieren an einen RTMP-Server weitergegeben:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Wenn **Audio an Bodenstationen senden** eingeschaltet ist, geht AAC an denselben Port wie Opus, mit dem Payload-Typ 98. Spielen Sie es mit GStreamer ab:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Es ist AAC-LC mit 48 kHz in Stereo, gesendet als `mpeg4-generic` (RFC 3640). Die passenden [SDP-Zeilen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/vlc-and-rtsp/) stehen auf der VLC-Seite.

- MavCraft spielt beide Formate ab. Aktualisieren Sie es zuerst: Ältere Versionen erkennen AAC über UDP oder die Direktverbindung nicht.
- Die **Live-Vorschau** auf der Kameraseite hat bei beiden Formaten Ton. Browser können AAC nicht über WebRTC abspielen. Daher ist die eigene Seite des Medienservers auf Port 8889 bei AAC stumm.

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **Audio** | Aus | Ein, Aus | Jede Änderung an einer Audio-Einstellung startet den Kameradienst neu. |
| **Audiogerät** | **Auto (Kameramikrofon, falls vorhanden)** | Auto, erkannte Aufnahmegeräte, **Testton (kein Mikrofon nötig)** | Ein gespeichertes Gerät, das nicht angeschlossen ist, erscheint als *(nicht verbunden)*. |
| **Format** | **Opus** | Opus, AAC | AAC ist für Streaming-Server und Player ohne Opus-Unterstützung. Benötigt v6.6.5 oder neuer. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps reichen für Sprache und Motorgeräusche. |
| **Audio an Bodenstationen senden** | Aus | Ein, Aus | RTP (Opus oder AAC) an Videoport + 2 bei jedem Ziel, bei dem Video aktiviert ist. |

## Fehlerbehebung

- *Kein Aufnahmegerät gefunden*: Schließen Sie ein USB-Mikrofon oder eine Kamera mit eingebautem Mikrofon an. Auf der Drohne listet `arecord -l` die Aufnahmegeräte auf.
- **Kein Signal**: Das Gerät ist geöffnet, aber stumm. Prüfen Sie den Stummschalter des Mikrofons oder testen Sie den **Testton**.
- Ton in der Vorschau, aber nicht an der Bodenstation: Prüfen Sie, ob **Audio an Bodenstationen senden** eingeschaltet ist, ob beim Ziel **Video aktivieren** eingeschaltet ist und ob Ihr Empfänger auf Videoport + 2 lauscht und das gewählte **Format** erwartet.

Source: https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/
