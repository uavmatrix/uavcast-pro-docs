# HUD-Ausgabe

> Mit der HUD-Ausgabe in MavCraft GCS das Video mit HUD über RTSP oder RTP/UDP teilen oder aufzeichnen. Kopierfertige Beispiele für OBS, VLC, ffplay und QGroundControl.

Die **HUD-Ausgabe** sendet das Video mit dem HUD an andere Programme auf diesem Computer oder in Ihrem Netzwerk und kann es aufzeichnen. Um zu YouTube oder einem anderen Dienst im Internet zu streamen, verwenden Sie stattdessen [Livestream starten](https://docs.uavmatrix.com/de/mavcraft/settings/go-live/).

Öffnen Sie den Reiter **Video** am rechten Rand und öffnen Sie den Bereich **HUD-Ausgabe**.

## Starten

![Der Bereich HUD-Ausgabe: Video + HUD senden, RTSP-Server an, Port 8554, Wer kann zusehen Dieser Computer, die Verbindung rtsp://127.0.0.1:8554/hud mit einer Kopierschaltfläche, RTP/UDP aus, Aufnehmen aus, Größe, Bildrate, Bitrate, HUD-Stil und der Button HUD-Ausgabe starten](https://docs.uavmatrix.com/de/img/mavcraft/settings/video-hud-out.webp)

1. Wählen Sie bei **Senden**, was gesendet wird: **Video + HUD**, **Nur HUD** oder **Nur Video**.

2. Schalten Sie einen oder mehrere Ausgänge ein:

   - **RTSP-Server:** andere Programme öffnen eine Verbindung. Das ist der einfachste Weg.
   - **RTP/UDP:** MavCraft sendet das Video an eine Adresse und einen Port.
   - **Aufnehmen:** speichert eine Datei in Ihrem Ordner Videos.

3. Klicken Sie auf **HUD-Ausgabe starten**.

4. Kopieren Sie die Verbindung mit der Schaltfläche daneben und fügen Sie sie im anderen Programm ein.

> **Wer kann zusehen**
>
> **Dieser Computer** hält die Verbindung nur für Programme auf diesem Computer privat. **Andere Computer** zeigt zusätzlich Verbindungen mit den Netzwerkadressen dieses Computers. Der Stream hat kein Passwort, daher kann jeder, der diesen Computer erreichen kann, dann zusehen.

## In einem anderen Programm öffnen

**OBS Studio**

1. Klicken Sie bei **Quellen** auf **+** und wählen Sie **Medienquelle**.
2. Entfernen Sie das Häkchen bei **Lokale Datei**.
3. Fügen Sie die Verbindung bei **Eingang** ein.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Wählen Sie **Medien › Netzwerkstream öffnen** und fügen Sie die Verbindung ein, oder starten Sie VLC über ein Terminal mit kurzer Verzögerung:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Schalten Sie in MavCraft **RTP/UDP** ein und stellen Sie **Senden an** auf die Adresse des anderen Computers und den Port 5600, zum Beispiel `192.168.1.30:5600`. Öffnen Sie in QGroundControl **Application Settings › Video**, stellen Sie **Source** auf **UDP h.264 Video Stream** und verwenden Sie Port 5600.

Ersetzen Sie auf einem anderen Computer `127.0.0.1` durch die Adresse, die MavCraft anzeigt, nachdem Sie die Ausgabe mit **Andere Computer** gewählt gestartet haben.

## RTP/UDP-Details

Der Stream ist H.264 über RTP mit Payload-Typ 96. VLC kann ihn nicht allein über die Adresse öffnen. Klicken Sie während MavCraft sendet auf **SDP für VLC kopieren**, speichern Sie den Text als `hud.sdp` und öffnen Sie diese Datei in VLC.

Beispiel für GStreamer auf der Empfangsseite:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Gut zu wissen

- **Nur Video** gibt den Stream der Kamera weiter, ohne ihn erneut zu kodieren. Es braucht einen RTSP- oder RTP/UDP-Stream in der Hauptansicht.
- HUD-Ausgabe und [Livestream starten](https://docs.uavmatrix.com/de/mavcraft/settings/go-live/) können gleichzeitig laufen.
- Ein Kennzeichen **AUS** auf dem Hauptvideo zeigt an, dass die Ausgabe läuft.
- Aufnahmen nutzen das Format und die Größenbegrenzung unter [Video › Lokaler Videospeicher](https://docs.uavmatrix.com/de/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/de/mavcraft/settings/hud-output/
