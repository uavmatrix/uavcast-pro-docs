# Netzwerkkameras (IP)

> RTSP-IP-Kamera oder Gimbal wie SIYI, ViewPro, Hikvision, Dahua oder Axis in UAVcast-Pro einrichten und das H.264- oder H.265-Video ohne Neukodierung an Ihre Bodenstationen senden.

Eine Netzwerkkamera ist eine IP-Kamera oder ein Gimbal, der sein Video per RTSP über Ethernet sendet: SIYI- und ViewPro-Gimbals, Wärmebildkameras sowie Überwachungskameras von Hikvision, Dahua, Axis und anderen. UAVcast-Pro übernimmt dieses Video und sendet es wie jede andere Kamera weiter: an Ihre Bodenstationsliste, über die Direktverbindung, zur Live-Vorschau und zum Rekorder. Sie funktioniert allein, mit [RC-Umschaltung und Doppelstream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/) und neben einer USB- oder CSI-Kamera.

H.264- und H.265-Video wird unverändert weitergeleitet. Die Drohne dekodiert und kodiert es nicht, daher fügt es kaum Verzögerung hinzu und belastet die CPU kaum.

Netzwerkkameras brauchen eine UAVcast-Pro-Version ab v6.6.7.

## Kamera verbinden

Schließen Sie die Kamera an den Ethernet-Port der Drohne an oder an einen Switch, an dem die Drohne ebenfalls hängt. Die Drohne und die Kamera müssen IP-Adressen im selben Netzbereich haben. Eine Kamera mit fester Adresse, etwa ein SIYI-Gimbal auf `192.168.144.25`, braucht für den Ethernet-Port der Drohne eine Adresse in diesem Bereich, zum Beispiel `192.168.144.20`.

Auf einem Board mit NetworkManager (Raspberry Pi OS und den meisten anderen Systemen) setzen Sie das einmal per SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Der erste Befehl listet die Verbindungsnamen. Nehmen Sie den Namen, der zu `eth0` oder `end0` gehört, und tragen Sie ihn in den beiden anderen Befehlen ein.

> **Nur für einen Ethernet-Port, der für die Kamera genutzt wird**
>
> Diese Befehle geben dem Ethernet-Port eine feste Adresse ohne Gateway. Wenn Sie die Drohne oder das Internet heute über diesen Port erreichen, verlieren Sie diese Verbindung. Mit einem 4G-Modem oder WLAN für das Internet ändert sich sonst nichts.

Prüfen Sie mit `ping 192.168.144.25`, ob die Drohne die Kamera erreicht.

## Kamera hinzufügen

1. Gehen Sie zu **Kamera → Kameraeinstellungen**.
2. Klicken Sie auf den Slot **CAM 1** oder für eine zweite Kamera auf **Kamera hinzufügen** und wählen Sie **Netzwerkkamera (RTSP)…**.
3. Wählen Sie Ihre Kamera unter **Kameramodell**. Das trägt die **Kameraadresse** ein. Bei einer IP-Kamera ersetzen Sie `CAMERA-IP` durch die IP-Adresse der Kamera. Steht Ihre Kamera nicht in der Liste, geben Sie die RTSP-Adresse aus ihrer Anleitung ein.
4. Verlangt die Kamera eine Anmeldung, geben Sie **Benutzername** und **Passwort** ein.
5. Wählen Sie **Verbindung testen**. Nach wenigen Sekunden sehen Sie **Die Kamera antwortet** mit Format, Größe und Bildrate oder was nicht stimmt und was Sie prüfen sollten.
6. Wählen Sie **Kamera hinzufügen**.

![Netzwerkkamera-Dialog mit der Kameraadresse, dem Benutzernamen, einem gespeicherten Passwort und einem bestandenen Verbindungstest, der H.264, 1280×720 und 30 fps zeigt](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Ein bestandener Test zeigt, was die Kamera sendet. Das H.264-Video dieser Kamera wird unverändert weitergeleitet.*

Der Stream startet von selbst. Jede Netzwerkkamera hat eine eigene Zeile unter den Kamera-Slots mit ihrer Adresse, ihrem Status und dem, was sie sendet. **Bearbeiten** öffnet die Einstellungen wieder.

![Zwei Netzwerkkameras, Gimbal und Thermal, beide Live, mit Adresse, Format, Größe und Bildrate](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Zwei Netzwerkkameras im Doppelstream. Der grüne Punkt und Live zeigen, dass die Kamera sendet.*

### Kameraadressen

**Kameramodell** kennt diese Adressen. Viele Kameras haben einen Hauptstream in voller Größe und einen kleineren Substream. Über 4G ist der Substream oft die bessere Wahl.

| Kamera | Adresse |
| --- | --- |
| SIYI A8 mini, ZR10 und andere | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (Wärmebildkamera), `/video2` (Tageslichtkamera) |
| ViewPro (T-Serie) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (Substream: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (Substream: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (Substream: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Dies sind die Standardadressen der Hersteller. Eine Kamera mit geänderten Einstellungen oder anderer Firmware kann eine andere nutzen: Die Anleitung der Kamera oder ihre eigene Einstellungsseite nennt sie.

## Unverändert weiterleiten oder neu kodieren

Unter **Video** wählen Sie, was die Drohne mit dem Video der Kamera macht:

| Auswahl | Was passiert | Verwenden, wenn |
| --- | --- | --- |
| **Unverändert weiterleiten** (Standard) | Das Video geht so an die Bodenstationen, wie die Kamera es sendet. Geringste Verzögerung und kaum CPU-Last. | Fast immer. Stellen Sie Größe, Bildrate und Bitrate direkt in der Kamera ein. |
| **Auf der Drohne neu kodieren** | Die Drohne dekodiert das Video und kodiert es als H.264 neu, mit der **Auflösung**, **Bildrate** und **Bitrate** von der Kameraseite. Sie können das Bild auch spiegeln oder drehen. Braucht CPU und fügt etwas Verzögerung hinzu. | Die Bitrate der Kamera ist zu hoch für Ihre Verbindung, und Sie können sie in der Kamera nicht senken, oder die Bodenstation kann kein H.265 abspielen. |

Während eine Kamera unverändert weitergeleitet wird, sind auf der Seite Kamera ihre **Auflösung**, **Bildrate** und **Bitrate** sowie die Einstellungen zum Spiegeln und Drehen ausgeblendet, weil die Drohne das Bild nicht verändert. Sie erscheinen wieder, wenn Sie **Auf der Drohne neu kodieren** wählen.

Das Video wird in zwei Fällen immer neu kodiert:

- Die Kamera sendet MJPEG. Die Drohne kodiert es dann zu H.264. Kann die Kamera H.264 oder H.265 senden, wählen Sie das in der Kamera, um CPU zu sparen.
- Zwei Kameras mit [RC-Umschaltung](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/). Die Umschaltung braucht ein gemeinsames Bildformat. Im Doppelstream wird jede Kamera unverändert weitergeleitet.

### H.265-Kameras

H.265 wird als H.265 weitergeleitet, also muss der Empfänger es erwarten:

- **MavCraft GCS** spielt H.264 und H.265 am selben Port ab. Nichts zu ändern.
- **QGroundControl**: Stellen Sie **Source** auf **UDP h.265 Video Stream** statt auf **UDP h.264 Video Stream**. Siehe [QGroundControl](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: Klicken Sie mit der rechten Maustaste auf das HUD, wählen Sie **Video → Set GStreamer Source** und geben Sie diese Pipeline ein. Siehe [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Manche Browser können H.265 nicht abspielen. Die Live-Vorschau bleibt dann schwarz, und die Kameraseite meldet das. Ihre Bodenstationen erhalten das Video trotzdem. Aufnahmen einer H.265-Kamera sind H.265-Dateien: Spielen Sie sie in VLC ab, wenn Ihr Browser das nicht kann.

## Weitere Einstellungen

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **Name** | Leer | Freier Text | Wird auf dem Kamera-Slot und in der Vorschau angezeigt, zum Beispiel *Gimbal*. |
| **Verbindung** | **Automatisch (UDP, dann TCP)** | Automatisch, **UDP (geringste Verzögerung)**, **TCP (keine verlorenen Pakete)** | Wie die Drohne das Video von der Kamera bekommt. Wählen Sie TCP, wenn das Bild zwischen Kamera und Drohne stockt. |
| **Puffer** | **Kein (geringste Verzögerung)** | Kein, 100 ms, 300 ms, 1000 ms | Glättet eine ruckelnde Kamera. Das kostet genau so viel Verzögerung. |

## Wenn die Kamera nicht antwortet

Die Drohne wartet auf eine Netzwerkkamera, statt aufzuhören. Beim Start beginnt sie mit dem Stream, sobald die Kamera antwortet. Stellt eine Kamera im Flug das Senden ein, verbindet sie sich von selbst neu. Im Doppelstream und bei der RC-Umschaltung streamt die andere Kamera in der Zwischenzeit weiter. Die Zeile der Kamera zeigt den Grund:

| Meldung | Was prüfen |
| --- | --- |
| **Keine Antwort von** der Kameraadresse | Das Kabel, die Stromversorgung der Kamera und ob die Drohne eine IP-Adresse im selben Netzbereich wie die Kamera hat. Siehe [Kamera verbinden](https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Die Kamera hat die Anmeldung abgelehnt** | Der Benutzername und das Passwort. |
| **Die Kamera antwortet, hat unter dieser Adresse aber kein Video** | Der Teil der Adresse nach der IP-Adresse. Er unterscheidet sich je nach Kameramodell. |
| **Die Kamera hat geantwortet, aber rechtzeitig kam kein Video an** | Versuchen Sie es erneut. Tritt es weiter auf, stellen Sie **Verbindung** auf TCP. |
| **Die Kamera sendet ein Videoformat, das nicht verwendet werden kann** | Stellen Sie die Kamera in ihren eigenen Einstellungen auf H.264 oder H.265. |
| **Die Kamera hat das Senden beendet** | Das Kabel und die Stromversorgung der Kamera. |

## Das Passwort

Das Passwort der Kamera wird nur auf der Drohne gespeichert. Es wird nie an den Browser zurückgeschickt und nie in die Protokolle geschrieben, daher lässt es sich danach nicht in der Weboberfläche auslesen. Zum Ändern öffnen Sie **Bearbeiten** und geben das neue ein. Ein leeres Feld behält das gespeicherte Passwort, und **Entfernen** löscht es.

## Einschränkungen

- Ton von einer Netzwerkkamera wird nicht weitergeleitet. Für Ton fügen Sie ein Mikrofon an der Drohne hinzu: siehe [Audio](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/).
- Kameras werden nicht automatisch gefunden. Sie geben die Adresse ein oder wählen das Kameramodell.
- Nur RTSP-Kameras. Für eine Kamera, die etwas anderes sendet, nutzen Sie eine [eigene Pipeline](https://docs.uavmatrix.com/de/uavcast-pro/camera/custom-pipeline/).

## Verwandt

- [Kameraeinstellungen](https://docs.uavmatrix.com/de/uavcast-pro/camera/)
- [Zwei Kameras: RC-Umschaltung und Doppelstream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/)
- [Aufnahmen und Flugrückschau](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/)
- [Fehlerbehebung: kein Video in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/
