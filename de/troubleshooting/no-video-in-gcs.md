# Kein Video in QGroundControl oder Mission Planner

> Telemetrie funktioniert, aber das Video bleibt in QGroundControl oder Mission Planner schwarz? Prüfen Sie die Kamera, Video aktivieren, die Ziel-IP, UDP 5600 und die Firewall.

Die Telemetrie kommt an, und die Drohne erscheint auf der Karte, aber der Videobereich bleibt schwarz, oder das Videofenster von QGroundControl zeigt **WAITING FOR VIDEO**. Arbeiten Sie die Prüfungen der Reihe nach durch. Meist hilft Prüfung 2 oder 3.

![QGroundControl-Flugansicht mit einem ArduPilot-Fahrzeug verbunden: Werkzeugleiste mit Not Ready und Stabilize, eine Fünf-Wegpunkte-Mission auf der Karte mit No GPS Lock for Vehicle und das Videofenster unten links mit WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Das Symptom in QGroundControl: Die Telemetrie kommt an (Not Ready und Stabilize in der Werkzeugleiste; No GPS Lock, weil dieser Testaufbau kein GPS hat), aber das Videofenster unten links zeigt WAITING FOR VIDEO.*

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Video ist in der Bodenstation und in der Live-Vorschau von UAVcast-Pro schwarz | Die Kamera läuft auf der Drohne nicht | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-1) |
| Live-Vorschau funktioniert, die Bodenstation bleibt schwarz | Video aktivieren ist für diese Bodenstation aus, oder die IP ist falsch | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-2) |
| Funktionierte zu Hause im WLAN, über 4G schwarz | Das Ziel nutzt eine lokale IP statt der VPN-IP | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-2) |
| Alles scheint richtig, unter Windows immer noch schwarz | Die Firewall blockiert eingehendes UDP auf Port 5600 | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl zeigt Video, Mission Planner nicht | In Mission Planner ist keine GStreamer-Quelle gesetzt | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-4) |

## Prüfung 1: Bestätigen, dass die Kamera auf der Drohne streamt

Produziert die Drohne kein Video, hilft keine Einstellung in der Bodenstation.

1. Öffnen Sie die Weboberfläche von UAVcast-Pro und gehen Sie zu **Kamera → Kameraeinstellungen**.
2. Prüfen Sie, dass **Kamera aktivieren?** auf **Ja** steht und unter **Kamera auswählen** eine Kamera gewählt ist.
3. Prüfen Sie, ob die Kamera läuft: Die Zeile **Video** im Dashboard sollte **Läuft** zeigen. Ist sie gestoppt, drücken Sie auf der Kameraseite **Starten**. Die Schaltfläche heißt **Neu starten**, solange die Kamera läuft.
4. Schalten Sie **Live-Vorschau aktivieren?** ein und sehen Sie sich die **Live-Vorschau** an. Sehen Sie ein Bild, funktioniert die Kamera, und Sie können zu Prüfung 2 übergehen.
5. Zeigt **Kamera auswählen** **Keine Kameras verfügbar**, gehen Sie zu [Kamera nicht erkannt](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/).

![Seite Kameraeinstellungen von UAVcast-Pro mit aktivierter CAM 1 und der Live-Vorschau, die Kein Video verfügbar zeigt](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameraeinstellungen mit aktivierter CAM 1. Die Live-Vorschau zeigt Kein Video verfügbar, bis Live-Vorschau aktivieren? eingeschaltet ist.*

> **Die Vorschau ist nicht der Stream zur Bodenstation**
>
> Die Browser-Vorschau läuft über den eingebauten Medienserver (WebRTC auf Port 8889). Die Bodenstation bekommt einen eigenen H.264-Stream über UDP. Eine funktionierende Vorschau beweist, dass die Kamera funktioniert, aber nicht, dass der UDP-Stream Ihren Laptop erreicht.

Nennt das Protokoll auf der Seite **Aktionsprotokolle** der Kamera, dass eine Kamera eine Auflösung *does not support*, wählen Sie einen anderen Wert unter **Auflösung**. UAVcast-Pro weicht auf die größte unterstützte Größe aus und protokolliert, welche es verwendet hat.

## Prüfung 2: Das Ziel der Bodenstation prüfen

UAVcast-Pro sendet Video nur an Ziele, bei denen Video eingeschaltet ist. Telemetrie und Video haben getrennte Schalter, und **beide sind bei einem neuen Ziel aus**.

1. Gehen Sie zu **Bodenstationen** und suchen Sie die Karte für den Computer, auf dem Ihre Bodenstation läuft.
2. Stellen Sie sicher, dass **Endpunkt aktivieren** und **Video aktivieren** beide eingeschaltet sind.
3. Prüfen Sie **Ziel-IP oder Host**. Es muss die IPv4-Adresse des Computers mit der Bodenstation sein, so wie die Drohne sie sieht. Hostnamen werden nicht akzeptiert.
4. Prüfen Sie, dass **Videoport** auf `5600` steht oder auf dem Port, auf dem Ihre Bodenstation lauscht.
5. Felder werden gespeichert, wenn Sie das Feld verlassen oder Enter drücken. Ein grüner Haken bestätigt das Speichern.

![Videoport 5600 und der Schalter Video aktivieren eingeschaltet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Bodenstationen: ein Ziel mit eingeschaltetem Video aktivieren und Videoport 5600.*

> **Über 4G fliegen? Verwenden Sie die VPN-IP**
>
> Über eine Mobilfunkverbindung kann die Drohne die lokale Adresse Ihres Laptops nicht erreichen (wie `192.168.1.20`). Nutzen Sie die Adresse, die Ihr Laptop im VPN hat (Fleet-Manager-VPN, Tailscale oder ZeroTier). Unter Windows führen Sie `ipconfig` aus und suchen Sie den Tailscale- oder ZeroTier-Adapter.

Nutzen Sie Fleet Manager? Ziele werden für Sie angelegt, wenn Sie eine Stream-Bindung hinzufügen, und jede weitere Drohne auf derselben Bodenstation erhält eigene Ports. Prüfen Sie den Videoport, der an der Bindung angezeigt wird, nicht 5600. Siehe [Stream-Bindungen](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/).

## Prüfung 3: UDP 5600 durch die Firewall erlauben

Video kommt als eingehender UDP-Verkehr an. Unter Windows ist das standardmäßig blockiert, selbst wenn die Telemetrie durchkommt, weil die Bodenstation eine Ausnahme angefordert hat.

**Windows**

Öffnen Sie **PowerShell als Administrator** und führen Sie aus:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Die Adapter von ZeroTier und Tailscale werden oft als *Öffentlich* eingestuft. Eine so erstellte Regel gilt für alle Profile.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Die macOS-Firewall erlaubt eingehendes UDP für Apps, die Sie freigeben. Haben Sie beim ersten Start von QGroundControl *Ablehnen* geklickt, erlauben Sie es erneut unter **Systemeinstellungen → Netzwerk → Firewall → Optionen**.

## Prüfung 4: Video in Ihrer Bodenstation einrichten

**QGroundControl**

1. Klicken Sie auf das **Q**-Symbol und dann auf **Application Settings**.
2. Öffnen Sie die Videoeinstellungen (**Video**, oder **General → Video** in älteren Versionen).
3. Stellen Sie **Source** auf **UDP h.264 Video Stream** und prüfen Sie, dass die UDP-Adresse Port `5600` nutzt (**UDP URL** `0.0.0.0:5600` in aktuellen Versionen, **UDP Port** `5600` in älteren).
4. Gehen Sie zurück zur Fly view. Das Videofeld sollte innerhalb weniger Sekunden ein Bild zeigen.

**Mission Planner**

Mission Planner zeigt das Video im HUD. Bleibt es schwarz, setzen Sie die Quelle von Hand:

1. Klicken Sie mit der rechten Maustaste auf das HUD und wählen Sie **Video → Set GStreamer Source**.
2. Fügen Sie diese Pipeline ein und bestätigen Sie:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Prüfung 5: Den Stream ohne Bodenstation testen

Das nimmt die Bodenstationssoftware aus dem Spiel. Öffnet sich ein Fenster mit Video, stimmen Drohne, Netzwerk und Firewall, und das Problem liegt in den Einstellungen der Bodenstation.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: Wählen Sie die Installation Complete**
>
> Installieren Sie GStreamer (MSVC 64-bit runtime) und wählen Sie **Complete**. Die Typical-Installation lässt den H.264-Decoder weg, und der Befehl schlägt mit `no element "avdec_h264"` fehl.

Beenden Sie den Test, bevor Sie Ihre Bodenstation wieder öffnen: Nur ein Programm kann gleichzeitig auf Port 5600 lauschen. Schritt-für-Schritt-Einrichtung des Empfängers: [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/qgroundcontrol/) und GStreamer unter [Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-linux/) oder [macOS](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video da, aber über 4G ruckelig?**
>
> Siehe [Ruckelndes oder verzögertes Video](https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/).

## Immer noch kein Video?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewähltem **Kameraserver** in der Protokollliste und an **[support@uavmatrix.com](mailto:support@uavmatrix.com)** schicken, zusammen mit Ihrer UAVcast-Pro-Version, dem Kameramodell und der Bodenstation, die Sie nutzen.

Siehe auch: [Kameraeinstellungen](https://docs.uavmatrix.com/de/uavcast-pro/camera/) · [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/
