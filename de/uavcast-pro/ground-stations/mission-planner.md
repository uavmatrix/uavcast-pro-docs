# Mission Planner

> Verbinden Sie Mission Planner mit einer UAVcast-Pro-Drohne: MAVLink über UDP 14550, Live-H.264-Video im HUD mit der genauen GStreamer-Quelle, Windows-Firewall, zweite Kamera und häufige Fehler.

Mission Planner empfängt die Telemetrie von UAVcast-Pro über UDP-Port 14550 und zeigt das Live-Video im HUD über eine GStreamer-Quelle auf Port 5600. Für die Telemetrie genügt ein Klick. Für das Video fügen Sie einmalig eine Pipeline ein, die Mission Planner sich merkt.

## Bevor Sie beginnen

- Auf der Drohne ein Ziel unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) mit der IP-Adresse dieses PCs (über 4G die VPN-Adresse), **Telemetrie aktivieren** eingeschaltet und für Video **Video aktivieren** eingeschaltet.
- Die Kamera streamt unter **Kamera → Kameraeinstellungen**.
- Ein aktueller Mission Planner unter Windows. Finden Sie die IP dieses PCs mit `ipconfig` in der Eingabeaufforderung.

## Telemetrie verbinden

1. Wählen Sie oben rechts in Mission Planner im Verbindungsmenü **UDP**. Die Baudrate wird ignoriert.
2. Wählen Sie **Connect**.
3. Wenn nach dem Lauschport gefragt wird, behalten Sie `14550` bei (oder den **Telemetrie-Port**, den Sie auf der Drohne eingestellt haben) und wählen Sie **OK**.
4. Mission Planner lädt die Parameter herunter, und die Drohne erscheint auf der Karte.

![Mission-Planner-Ansicht Flight Data, über UDP verbunden: Das Verbindungsfeld oben rechts zeigt UDP, die Verbindung UDP14550-1-QUADRO und die Schaltfläche DISCONNECT; das HUD zeigt DISARMED, Unhealthy AHRS und GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Verbunden. Das Feld oben rechts zeigt UDP und die Verbindung UDP14550-1-QUADRO, und die Schaltfläche heißt jetzt DISCONNECT. Dies ist ein Testaufbau ohne GPS, daher zeigt das HUD DISARMED, Unhealthy AHRS und GPS: No Fix.*

## Video im HUD anzeigen

1. Klicken Sie mit der rechten Maustaste auf das HUD (den künstlichen Horizont) und wählen Sie **Video → Set GStreamer Source**.

2. Fügen Sie diese Pipeline ein und wählen Sie **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Das Video ersetzt den HUD-Hintergrund innerhalb weniger Sekunden. Die Flugdaten bleiben darüber stehen.

*Abbildung von Mission Planner: Kontextmenü auf dem HUD mit markiertem Eintrag Video und dessen Untermenüpunkt Set GStreamer Source.*

*Abbildung Mission Planner, vereinfacht. (1) Mit der rechten Maustaste auf das HUD klicken, (2) Video, (3) Set GStreamer Source, dann die Pipeline einfügen.*

Mission Planner nutzt für das HUD seine eigene Kopie von GStreamer. Dafür brauchen Sie also nicht die separate Installation aus [GStreamer unter Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/). Bietet Mission Planner an, GStreamer herunterzuladen, erlauben Sie das.

Behalten Sie das Ende der Pipeline genau wie gezeigt bei: Mission Planner braucht `video/x-raw,format=BGRA ! appsink name=outsink`, um das Bild zu zeichnen. Ändern Sie nur den Port.

### Niedrige Latenz

`rtpjitterbuffer` glättet Pakete, die verspätet ankommen, dafür kostet er etwa 200 ms Verzögerung. Bei guter Verbindung können Sie ihn verringern:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Bei einer schwachen 4G-Verbindung behalten Sie den Standard-Jitter-Buffer bei; das Bild bricht dann weniger ab.

## Mission Planner durch die Windows-Firewall erlauben

Windows fragt beim ersten Mal, wenn Mission Planner im Netzwerk lauscht. Erlauben Sie es in **Privaten** und **Öffentlichen** Netzwerken. Ein ZeroTier- oder Tailscale-Adapter wird oft als **Öffentlich** eingestuft. Erlauben Sie nur die privaten Netze, blockieren Sie das VPN.

Haben Sie die Abfrage weggeklickt, öffnen Sie die Ports in einer PowerShell als Administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Zweite Kamera (Dual-Stream)

Ist [Dual-Stream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/) eingeschaltet, geht Kamera 2 an **Videoport (Kamera 2)**, standardmäßig `5601`. Das HUD von Mission Planner zeigt nur eine Quelle. Entweder schalten Sie die HUD-Quelle auf Port 5601, wenn Sie Kamera 2 brauchen, oder Sie sehen Kamera 2 in einem separaten GStreamer-Fenster: siehe [GStreamer unter Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/).

Audio (Videoport + 2) ignoriert Mission Planner. Spielen Sie es mit GStreamer ab.

## Häufige Probleme

| Symptom | Ursache und Abhilfe |
| --- | --- |
| Verbindet sich im WLAN, über 4G nichts | Das Ziel nutzt die LAN-IP. Verwenden Sie die VPN-IP dieses PCs. |
| *No heartbeat packets received* | Die Drohne sendet nicht an diesen PC: falsche IP, **Telemetrie aktivieren** aus oder die Firewall blockiert UDP 14550. |
| Telemetrie funktioniert, HUD bleibt schwarz | **Video aktivieren** ist für dieses Ziel aus, die Kamera läuft nicht oder UDP 5600 ist blockiert. Testen Sie mit [GStreamer unter Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video friert ein oder verschmiert grau | Paketverlust. Senken Sie die Bitrate auf der Drohne und stellen Sie **Wiederherstellungsrate des Streams** auf 15–30 Bilder. |
| Video stoppt, wenn ein anderes Programm startet | Auf einem UDP-Port kann nur ein Programm lauschen. Schließen Sie das GStreamer-Fenster oder QGroundControl, das ebenfalls 5600 nutzt. |

Weitere Prüfungen: [Kein Video in QGroundControl oder Mission Planner](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/) und [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/
