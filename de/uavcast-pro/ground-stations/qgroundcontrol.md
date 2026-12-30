# QGroundControl

> Bringen Sie UAVcast-Pro-Telemetrie und Live-H.264-Video unter Windows, macOS oder Linux in QGroundControl: automatische UDP-14550-Verbindung, Videoquelle UDP h.264 auf Port 5600, Modus für niedrige Latenz und Abhilfen.

QGroundControl lauscht standardmäßig auf MAVLink über UDP-Port 14550. So erscheint eine UAVcast-Pro-Drohne, sobald ihre Telemetrie ankommt. Für das Video stellen Sie die Videoquelle einmal auf **UDP h.264 Video Stream** und Port 5600. QGroundControl hat GStreamer eingebaut, Sie müssen also nichts weiter installieren. Das funktioniert auf Windows, macOS und Linux gleich. Für Tablets siehe [Android](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/android/).

## Bevor Sie beginnen

- Auf der Drohne ein Ziel unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) mit der IP-Adresse dieses Computers (über 4G die VPN-Adresse), **Telemetrie aktivieren** eingeschaltet und für Video **Video aktivieren** eingeschaltet.
- Die Kamera streamt unter **Kamera → Kameraeinstellungen**.
- QGroundControl von [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetrie

Starten Sie QGroundControl. Wenige Sekunden nach dem ersten Paket erscheint das Fahrzeug, und die Werkzeugleiste zeigt Flugmodus und Akku.

![QGroundControl-Ansicht Fly, mit einem ArduPilot-Fahrzeug verbunden: Werkzeugleiste mit Not Ready und Stabilize, eine Mission mit fünf Wegpunkten auf der Karte mit No GPS Lock for Vehicle, und das Videofenster unten links mit WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetrie läuft: Die Werkzeugleiste zeigt den Zustand des Fahrzeugs und den Flugmodus (Not Ready, Stabilize). Dies ist ein Testaufbau ohne GPS, daher No GPS Lock for Vehicle. Das Videofenster (unten links) zeigt WAITING FOR VIDEO, bis das Video unten eingerichtet ist.*

Erscheint nichts? Prüfen Sie, ob die automatische UDP-Verbindung aktiv ist: **Q**-Symbol → **Application Settings**, dann **AutoConnect to the following devices** → **UDP** angehakt (Standard). Je nach QGroundControl-Version steht die AutoConnect-Liste auf der Seite **Comm Links** oder auf der Seite **General**. Haben Sie auf der Drohne einen anderen **Telemetrie-Port** als 14550 eingestellt, fügen Sie stattdessen eine Verbindung hinzu: **Application Settings** → **Comm Links** → **Add**, **UDP** wählen, den Port eintragen, dann **Connect**.

## Video

1. Klicken Sie oben links auf das **Q**-Symbol → **Application Settings**.
2. Öffnen Sie die Seite **Video**. In älteren Versionen ist Video ein Bereich **Video** auf der Seite **General**.
3. Stellen Sie **Source** auf **UDP h.264 Video Stream**.
4. Prüfen Sie die UDP-Adresse. Der Standard `0.0.0.0:5600` lauscht auf Port 5600, was zum Standard-**Videoport** der Drohne passt. Haben Sie den **Videoport** auf der Drohne geändert, verwenden Sie hier diesen Port. Aktuelle Versionen nennen das Feld **UDP URL**, ältere zeigen eine Zahl bei **UDP Port**.
5. Gehen Sie zurück zur Ansicht **Fly**. Das Video erscheint im kleinen Fenster in der Ecke. Klicken Sie darauf, um Video und Karte zu tauschen.

*Abbildung der QGroundControl-Anwendungseinstellungen: die Seite Video mit Source auf UDP h.264 Video Stream, der UDP-Adresse 0.0.0.0:5600 und Low Latency Mode.*

*Abbildung QGroundControl, vereinfacht. (1) Q-Symbol → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL mit Port 5600.*

### Modus für niedrige Latenz

Schalten Sie in denselben Videoeinstellungen **Low Latency Mode** ein. QGroundControl verwirft dann verspätete Bilder, statt sie zwischenzuspeichern. Das verringert die Verzögerung bei guter Verbindung deutlich. Bei einer schwachen 4G-Verbindung kann das Bild ruckeln; schalten Sie es dann wieder aus.

## Firewall

- **Windows**: Erlauben Sie QGroundControl in **Privaten** und **Öffentlichen** Netzwerken, wenn Windows fragt. VPN-Adapter (ZeroTier, Tailscale) werden oft als Öffentlich eingestuft. Um die Ports von Hand zu öffnen, siehe [Mission Planner: Windows-Firewall](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); dieselben Regeln gelten.
- **macOS**: Erlauben Sie QGroundControl eingehende Verbindungen, wenn macOS fragt.
- **Linux**: Ist `ufw` aktiv, führen Sie `sudo ufw allow 14550/udp` und `sudo ufw allow 5600:5602/udp` aus.

## Zweite Kamera und Audio

QGroundControl spielt einen Videostream ab. Ist [Dual-Stream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/) eingeschaltet, geht Kamera 2 an Port 5601: Ändern Sie den UDP-Port auf `5601`, um sie zu sehen, oder öffnen Sie Kamera 2 in einem GStreamer-Fenster ([Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-macos/)) neben QGroundControl.

QGroundControl ignoriert Audio. Spielen Sie es mit GStreamer auf Videoport + 2 (`5602`) ab.

## Häufige Probleme

| Symptom | Ursache und Abhilfe |
| --- | --- |
| *Waiting For Vehicle Connection* | Keine Telemetrie erreicht diesen Computer. Prüfen Sie die Ziel-IP (über 4G die VPN-IP), **Telemetrie aktivieren** und die Firewall. |
| Telemetrie funktioniert, Videofenster zeigt kein Video | **Video aktivieren** ist aus, die Kamera läuft nicht, die Quelle ist nicht **UDP h.264 Video Stream** oder UDP 5600 ist blockiert. |
| Video erscheint, friert dann über 4G ein | Paketverlust. Senken Sie die Bitrate auf der Drohne, stellen Sie **Wiederherstellungsrate des Streams** auf 15–30 Bilder und schalten Sie **Low Latency Mode** aus. |
| Fahrzeug erscheint zweimal | Zwei Ziele zeigen auf diesen Computer, oder eine zweite Verbindung doppelt die automatische Verbindung. Entfernen Sie eines. |
| Video stoppt, wenn Sie einen GStreamer-Test starten | Auf einem UDP-Port kann nur ein Programm lauschen. Schließen Sie eines davon. |

Weitere Prüfungen: [Kein Video in QGroundControl oder Mission Planner](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/qgroundcontrol/
