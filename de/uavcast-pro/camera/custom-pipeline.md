# Eigene GStreamer-Pipeline

> Eine eigene GStreamer-Pipeline in UAVcast-Pro nutzen, um eine RTSP-IP-Kamera, eine Wärmebildkamera, H.265 oder ein Testbild zu streamen, mit Beispielen und dem Verhalten von Vorschau und Zielen.

Wenn die eingebaute Kameraunterstützung Ihre Kamera nicht abdeckt, geben Sie UAVcast-Pro Ihre eigene GStreamer-Pipeline. Typische Fälle sind eine RTSP-IP- oder Gimbal-Kamera, eine Wärmebildkamera, H.265 oder das Senden an eine feste Adresse. UAVcast-Pro führt die Pipeline als Kameradienst aus, startet sie neu, wenn sie ausfällt, und kann weiterhin die Livevorschau und den Rekorder versorgen.

> **Eine RTSP-IP-Kamera oder ein Gimbal braucht keine Pipeline**
>
> Fügen Sie sie stattdessen als [Netzwerkkamera](https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/) hinzu. Dann nutzt sie Ihre Bodenstationsliste, die Direktverbindung, Doppelstream und RC-Umschaltung wie jede andere Kamera und verbindet sich von selbst neu.

## Eigene Pipeline einrichten

1. Gehen Sie zu **Kamera → Kameraeinstellungen**.
2. Klicken Sie auf den Slot **CAM 1** und wählen Sie **Eigene Pipeline eingeben**.
3. Geben Sie die Pipeline unter **Eigene Pipeline** ein, ohne das Präfix `gst-launch-1.0`. (Wenn Sie es mit Präfix einfügen, entfernt UAVcast-Pro es.)
4. Wählen Sie **Starten** (oder **Neu starten**) und prüfen Sie die **Aktionsprotokolle** auf Fehler.

> **Eine eigene Pipeline ignoriert Ihre Liste der Bodenstationen**
>
> Die Pipeline legt fest, wohin das Video geht. **Videoport** und **Video aktivieren** bei [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) haben keine Wirkung. Tragen Sie die Adresse und den Port der Bodenstation im `udpsink` der Pipeline ein.

Testen Sie die Pipeline per SSH mit `gst-launch-1.0 -v <pipeline>`, bevor Sie sie einfügen. Dort sind die Fehlermeldungen klarer.

## Beispiele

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

Ersetzen Sie die IP-Adressen durch die Adressen Ihrer Bodenstationen (VPN-Adressen über 4G).

## Livevorschau und Aufnahme

Wenn **Live-Vorschau aktivieren?** angehakt ist, fügt UAVcast-Pro Ihrer Pipeline einen Zweig hinzu. Dieser schickt das kodierte Video an den eingebauten Medienserver. So funktionieren die Vorschau, das Videofenster der Flugkarte und die Aufnahme weiter. Die richtige Stelle findet UAVcast-Pro automatisch:

- Hat Ihre Pipeline `tee name=t`, fügt es einen Zweig an diesem Tee hinzu.
- Sonst teilt es den Stream direkt vor `rtph264pay` oder `rtph265pay`.
- Bei einer RTSP-Quelle ohne erkannten Parser bleibt die Pipeline unverändert, und es gibt keine Vorschau.

Für das vorhersagbarste Ergebnis beenden Sie Ihren kodierten Stream mit `h264parse` und einem `tee name=t`. Legen Sie Ihr eigenes `udpsink` auf einen Zweig dieses Tees.

## Grenzen

- Doppelstream, RC-Umschaltung und Einstellungen pro Kamera gelten nicht für eine eigene Pipeline. Die Pipeline ist der gesamte Videoaufbau.
- Auflösung, FPS, Bitrate und Spiegelungseinstellungen sind ausgeblendet, weil die Pipeline sie festlegt.

Source: https://docs.uavmatrix.com/de/uavcast-pro/camera/custom-pipeline/
