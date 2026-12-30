# VLC und RTSP

> Spielen Sie das H.264-RTP-Video von UAVcast-Pro mit einer SDP-Datei in VLC ab oder holen Sie die Kamera per RTSP auf Port 8554 von der Drohne, für einen Aufnahme-PC, eine Videowand oder Fremdsoftware.

VLC kann den Stream von UAVcast-Pro mit einer kleinen SDP-Datei abspielen, die ihn beschreibt. Wenn Sie das Video lieber von der Drohne abrufen statt es zugestellt zu bekommen, bietet der Medienserver der Drohne jede Kamera außerdem per RTSP an. Beide Wege verursachen mehr Verzögerung als QGroundControl, Mission Planner oder GStreamer. Nutzen Sie sie daher zum Ansehen und Aufnehmen, nicht zum Fliegen.

## UDP-Stream in VLC abspielen

1. Fügen Sie auf der Drohne unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) ein Ziel mit der IP dieses Computers hinzu und schalten Sie **Video aktivieren** ein.

2. Speichern Sie dies als `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Öffnen Sie sie in VLC über **Media → Open File**.

Für Kamera 2 bei Dual-Stream machen Sie eine Kopie mit `m=video 5601`. Um die Tonspur hinzuzufügen, hängen Sie an:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Ist das **Format** des Audios auf [AAC](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac) eingestellt, hängen Sie stattdessen dies an:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Um die Verzögerung zu senken, verringern Sie **Network caching** in VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Rechnen Sie ohnehin mit mehr Verzögerung als bei GStreamer.

## Video per RTSP von der Drohne abrufen

Solange die Kamera läuft, während **Live-Vorschau aktivieren?** angehakt ist oder die Kameraaufnahme aktiv ist, veröffentlicht der Medienserver der Drohne jede Kamera über RTSP (nur TCP) auf Port 8554:

```text
rtsp://<drone-ip>:8554/camera     # Kamera 1
rtsp://<drone-ip>:8554/camera2    # Kamera 2 (Dual-Stream)
```

Ist **Audio** eingeschaltet, steckt der Ton im selben Stream, im [Format, das Sie gewählt haben](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac).

Öffnen Sie ihn in VLC (**Media → Open Network Stream**), in einem Videomanagementsystem oder mit GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Nutzen Sie das im lokalen Netz oder über das VPN. Leiten Sie Port 8554 nicht ins Internet weiter: Der Stream hat kein Passwort.

## Welche Methode sollte ich nutzen?

| Sie möchten | Nutzen |
| --- | --- |
| Mit Video fliegen | [QGroundControl](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/qgroundcontrol/) oder [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/) |
| Einen schnellen Test, ein Fenster für eine zweite Kamera oder Audio | GStreamer unter [Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-linux/) oder [macOS](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, weil es bereits installiert ist | Die SDP-Datei oben |
| Einen PC oder ein System, das das Video selbst abrufen soll | RTSP |

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/vlc-and-rtsp/
