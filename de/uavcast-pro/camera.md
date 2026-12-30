# Kameraeinstellungen

> Eine Raspberry-Pi-Kamera oder USB-Webcam in UAVcast-Pro einrichten und latenzarmes H.264-Video per UDP an QGroundControl oder Mission Planner streamen. Auflösung, FPS und Bitrate.

UAVcast-Pro erfasst Video von einer Raspberry-Pi-CSI-Kamera oder einer USB-Webcam, kodiert es als H.264 und sendet es als RTP über UDP an jede Bodenstation, bei der **Video aktivieren** eingeschaltet ist. Mission Planner und QGroundControl spielen es direkt auf Port 5600 ab. Eine Kopie des Streams speist die Livevorschau in der Weboberfläche und den Rekorder auf der Drohne. Öffnen Sie **Kamera → Kameraeinstellungen**.

![Kamera-Bedienfeld mit CAM 1 als Raspberry-Pi-Kamera, Kameraeinstellungen für Auflösung, FPS, Bitrate und Wiederherstellung des Streams sowie das Feld Livevorschau](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameraeinstellungen mit einer Raspberry-Pi-Kamera als CAM 1 mit 1536×864 und 30 FPS, Bitrate Auto. Die Livevorschau ist hier aus.*

## Kamera einrichten

1. Schließen Sie die Kamera an und gehen Sie zu **Kamera → Kameraeinstellungen**.
2. Stellen Sie **Kamera aktivieren?** auf **Ja**.
3. Klicken Sie auf den Slot **CAM 1** und wählen Sie die Kamera. CSI-Kameras erscheinen als *Raspberry Pi Camera - imx708 (CSI)* oder ähnlich, USB-Kameras unter ihrem Namen.
4. Wählen Sie unter **Kameraeinstellungen** eine **Auflösung**, die Ihre Kamera unterstützt. Nicht unterstützte Größen sind markiert.
5. Lassen Sie **FPS auswählen** auf **Auto** und die **Bitrate** auf `0` (auto), um zu starten.
6. Unter **Stream-Einstellungen** schalten Sie **Live-Vorschau aktivieren?** ein und wählen **Starten**.
7. Schalten Sie bei den [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) **Video aktivieren** für jede Bodenstation ein, die Video erhalten soll.

Wenn keine Kamera in der Liste erscheint, lesen Sie die **Aktionsprotokolle** unten auf der Seite. Sie zeigen jedes Gerät, das die Kamera-Erkennung geprüft hat, und warum es übersprungen wurde.

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **Kamera aktivieren?** | **Ja** | **Ja**, **Nein** | **Nein** beendet das Video vollständig. |
| **CAM 1** | Raspberry-Pi-Kamera | Erkannte Kameras, **Netzwerkkamera (RTSP)…**, **Eigene Pipeline eingeben** | Wählen Sie **Netzwerkkamera (RTSP)…** für eine IP-Kamera oder Gimbal-Kamera. Siehe [Netzwerkkameras (IP)](https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/). Wählen Sie **Eigene Pipeline eingeben**, um eine eigene GStreamer-Pipeline zu schreiben. Siehe [Eigene Pipeline](https://docs.uavmatrix.com/de/uavcast-pro/camera/custom-pipeline/). |
| **Auflösung** | `640x480` | Größen, die die Kamera meldet | Kann die Kamera die Größe nicht liefern, wählt UAVcast-Pro die größte unterstützte Größe und protokolliert, welche es verwendet hat. |
| **FPS auswählen** | **Auto** | **Auto** oder die Raten, die die Kamera bei dieser Auflösung unterstützt | **Auto** lässt die Kamera wählen. |
| **Bitrate** | `0` (**Auto**) | 0–10000 kbps, in Schritten von 100 | Setzen Sie einen festen Wert für Mobilfunkverbindungen. |
| **Wiederherstellungsrate des Streams** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 Frames | Abstand der Keyframes. Niedrige Werte erholen sich nach Paketverlust schneller und beheben graue Schlieren über VPN, kosten aber Bandbreite. |
| **Spiegelung** | Aus | **Vertikal spiegeln**, **Horizontal spiegeln** | CSI-Kameras. |
| **Drehung** | `0°` | 0°, 90°, 180°, 270° | USB- und andere Nicht-CSI-Kameras. |
| **Live-Vorschau aktivieren?** | Ein | Ein, Aus | Vorschau auf dieser Seite und in der Flugkarte. Auch die Aufnahme nutzt diese Kopie des Streams. |

Einstellungen werden beim Ändern sofort gespeichert. Übernimmt ein laufender Stream eine Änderung nicht, wählen Sie unter **Stream-Einstellungen** **Neu starten**.

## Einstellungen für Ihre Verbindung wählen

Es gibt keine einzige richtige Einstellung. Die Bitrate muss in den langsamsten Teil der Verbindung passen, mit Reserve für die Telemetrie. Startwerte für eine Kamera:

| Verbindung | Auflösung | FPS | Bitrate | Wiederherstellungsrate des Streams |
| --- | --- | --- | --- | --- |
| Lokales WLAN oder Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Gutes 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 Frames |
| Schwaches 4G oder große Reichweite | 1280x720 oder 854x480 | 15–20 | 800–1200 kbps | 15 Frames |

Wenn das Bild nach Paketverlust einfriert oder grau verschmiert, senken Sie zuerst die Bitrate. Senken Sie danach die **Wiederherstellungsrate des Streams**, damit Keyframes häufiger kommen.

### CPU-Last

Die Anzeige **Systemlast** zeigt, wie stark der Encoder arbeitet. Auf einem Raspberry Pi 5 wird jeder Stream per Software kodiert, denn der Pi 5 hat keinen H.264-Encoder. Hohe Auflösungen oder zwei Streams können die CPU deshalb voll auslasten. Wenn sie warnt *CPU ist nahe am Limit. Verringern Sie Auflösung oder Bitrate.*, tun Sie das, bevor Sie fliegen.

## Livevorschau

Die **Live-Vorschau** spielt den Stream im Browser über den eingebauten Medienserver ab (WebRTC auf Port **8889**). Sie liegt je nach Netzwerk einige hundert Millisekunden hinter dem UDP-Stream, den Ihre Bodenstation erhält. Nutzen Sie die Schaltfläche zum Öffnen in einem neuen Tab, um das Video im Vollbild zu sehen. Browser starten die Vorschau stummgeschaltet. Heben Sie die Stummschaltung im Player auf, wenn Sie [Audio](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/) nutzen.

Die Vorschau braucht, dass der Browser Port 8889 der Drohne direkt erreicht. Sie funktioniert im LAN und über ein VPN, aber nicht über **Open via Proxy** im Fleet Manager, das nur die Weboberfläche weiterleitet. Über das Internet erreichen Sie die Drohne für die Vorschau über ihre eigene VPN-Adresse (Tailscale oder ZeroTier).

## So wird der Stream gesendet

| Stream | Übertragung | Port auf der Bodenstation |
| --- | --- | --- |
| Kamera 1 Video | H.264, RTP über UDP | **Videoport** (Standard `5600`) |
| Kamera 2 Video (Doppelstream) | H.264, RTP über UDP | **Videoport (Kamera 2)**, Standard Videoport + 1 (`5601`) |
| Audio (optional) | Opus oder [AAC](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac), RTP über UDP | Videoport + 2 (`5602`) |
| Vorschau | WebRTC | Browser zur Drohne, Port 8889 |

Die Drohne schiebt den Stream zur Bodenstation. Die Bodenstation muss ihn nicht anfordern, und auf der Drohne lauscht nichts auf eingehende Videoverbindungen.

## Verwandt

- [Netzwerkkameras (IP)](https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/)
- [Zwei Kameras: RC-Umschaltung und Doppelstream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/)
- [Audio](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/)
- [Aufnahmen und Flugrückschau](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/)
- [Eigene GStreamer-Pipeline](https://docs.uavmatrix.com/de/uavcast-pro/camera/custom-pipeline/)
- [Fehlerbehebung: Kamera nicht erkannt](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/)
- [Fehlerbehebung: ruckelndes oder verzögertes Video](https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/de/uavcast-pro/camera/
