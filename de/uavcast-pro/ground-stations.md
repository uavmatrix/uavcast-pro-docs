# Bodenstationen

> Legen Sie in UAVcast-Pro Ziele für die Bodenstation an, um MAVLink-Telemetrie (UDP 14550) und H.264-Video (UDP 5600) an Mission Planner, QGroundControl oder mehrere PCs zu senden.

Ein Ziel legt fest, wohin UAVcast-Pro Telemetrie und Video sendet. Jedes besteht aus einer IP-Adresse, einem Telemetrie-Port und einem Video-Port. UAVcast-Pro sendet gleichzeitig an alle aktivierten Ziele über UDP. So können Mission Planner auf einem Laptop und QGroundControl auf einem Tablet die Drohne beide empfangen. Öffnen Sie in der Seitenleiste **Bodenstationen**.

![Seite Bodenstationen mit zwei Zielkarten und der Schaltfläche Ziel hinzufügen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Zwei Zielkarten: eine deaktivierte, leere und ein aktiviertes Ziel mit eingeschalteter Telemetrie und eingeschaltetem Video.*

## Ziel hinzufügen

1. Wählen Sie **Ziel hinzufügen**. Eine neue Karte erscheint. (Eine frische Installation hat bereits eine leere Karte.)
2. Geben Sie einen **Name** ein, zum Beispiel `Pilot laptop`.
3. Geben Sie die IPv4-Adresse des Computers der Bodenstation unter **Ziel-IP oder Host** ein und drücken Sie die Eingabetaste. Ein grüner Haken bedeutet, dass sie gespeichert ist.
4. Prüfen Sie **Telemetrie-Port** (Standard `14550`) und **Videoport** (Standard `5600`). Verwenden Sie die Ports, auf denen Ihre Bodenstation lauscht.
5. Schalten Sie **Telemetrie aktivieren** ein und, wenn Sie Video wollen, **Video aktivieren**.

Jedes Feld wird gespeichert, wenn Sie die Eingabetaste drücken oder das Feld verlassen. Es gibt keine Schaltfläche Speichern. Das Routing der Telemetrie übernimmt die Änderung innerhalb weniger Sekunden.

> **IPv4-Adresse verwenden, keinen Hostnamen**
>
> Trotz der Bezeichnung **Ziel-IP oder Host** akzeptiert UAVcast-Pro nur eine IPv4-Adresse wie `192.168.1.20` oder eine VPN-Adresse wie `10.147.17.5`. Hostnamen werden mit *Enter a valid IPv4 address, for example 192.168.1.10.* abgelehnt.

## Welche IP-Adresse Sie nutzen

| Wo sich die Bodenstation befindet | Verwenden |
| --- | --- |
| Im gleichen WLAN oder Ethernet-Netz wie die Drohne | Die LAN-Adresse der Bodenstation, zum Beispiel `192.168.1.20`. |
| Überall, über 4G/LTE | Die **VPN**-Adresse der Bodenstation (Ihr eigenes ZeroTier- oder Tailscale-Netz). Siehe [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/). |
| Mehrere Computer | Ein Ziel pro Computer. |

## Einstellungen des Ziels

| Einstellung | Standard | Werte | Hinweise |
| --- | --- | --- | --- |
| **Endpunkt aktivieren** | Ein | Ein, Aus | Hauptschalter. Aus stoppt Telemetrie, Video und Audio zu diesem Ziel, behält aber seine Einstellungen. |
| **Name** | leer | bis zu 49 Zeichen | Wird auf der Karte und im Dashboard angezeigt. |
| **Ziel-IP oder Host** | leer | IPv4-Adresse | Erforderlich, bevor Sie Telemetrie oder Video einschalten können. |
| **Telemetrie-Port** | `14550` | 1–65535 | UDP-Port, auf dem die Bodenstation auf MAVLink lauscht. |
| **Videoport** | `5600` | 1–65535 | UDP-Port für H.264-RTP-Video (Kamera 1). |
| **Videoport (Kamera 2)** | leer = Videoport + 1 | 1–65535 | Nur sichtbar, wenn [Dual-Stream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/) eingeschaltet ist. |
| **Video aktivieren** | Aus | Ein, Aus | Sendet den Kamerastream an dieses Ziel. |
| **Telemetrie aktivieren** | Aus | Ein, Aus | Sendet MAVLink an dieses Ziel und nimmt Befehle von dort an. |
| **Nur Lesen** | Aus | Ein, Aus | Benötigt **Telemetrie aktivieren**. Die Bodenstation empfängt Telemetrie, kann aber nichts an der Drohne ändern: Befehle, Scharfschalten, Moduswechsel, Parameterschreibzugriffe, Missionsschreibzugriffe, RC-Override und manuelle Steuerung von dort sind gesperrt. Das gilt ab UAVcast-Pro 6.5.3; bei früheren Versionen sperrt Nur Lesen keine Parameterschreibzugriffe. |

Audio geht, wenn Sie auf der Kamera-Seite **Audio an Bodenstationen senden** einschalten, an jedes Ziel, das Video empfängt, auf **Videoport + 2** (zum Beispiel `5602`). Siehe [Audio](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/).

Jedes Ziel belegt also drei videoseitige Ports: **Videoport**, + 1 (Kamera 2) und + 2 (Audio). Zeigen zwei Ziele auf denselben Computer, legen Sie ihre Videoports 3 auseinander, zum Beispiel `5600` und `5603`. Siehe [Zwei Stationen auf einem Computer](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Empfangsseite einrichten

Wählen Sie das Programm, das Sie am Boden nutzen. Jede Seite enthält die genauen Einstellungen, den Schritt für die Firewall und Abhilfen für die üblichen Fehler.

| Bodenstation | Telemetrie | Video | Seite |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer-Quelle auf 5600 | [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, verbindet sich selbst | UDP h.264 auf 5600 | [QGroundControl](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android-Tablet oder -Handy | QGroundControl, UDP 14550 | UDP h.264 auf 5600 | [Android](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/android/) |
| GStreamer unter Windows | – | `gst-launch-1.0` auf 5600 | [GStreamer unter Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer unter Linux | – | `gst-launch-1.0` auf 5600 | [GStreamer unter Linux](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer unter macOS | – | `gst-launch-1.0` auf 5600 | [GStreamer unter macOS](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC oder RTSP von der Drohne abrufen | – | SDP-Datei oder RTSP auf 8554 | [VLC und RTSP](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Was die Drohne sendet

| Stream | Format | Port auf der Bodenstation |
| --- | --- | --- |
| Telemetrie | MAVLink über UDP | **Telemetrie-Port** (Standard `14550`) |
| Video Kamera 1 | H.264 in RTP, Payload-Typ 96, über UDP | **Videoport** (Standard `5600`) |
| Video Kamera 2 (Dual-Stream) | H.264 in RTP, Payload-Typ 96, über UDP | **Videoport (Kamera 2)** (Standard Videoport + 1, `5601`) |
| Audio (optional) | Opus in RTP, Payload-Typ 97, 48 kHz, über UDP. Mit [AAC](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac): Payload-Typ 98 | Videoport + 2 (`5602`) |

Die Drohne schiebt jeden Stream an das Ziel. Niemand muss sich mit der Drohne verbinden, aber die Firewall der Bodenstation muss die UDP-Pakete hereinlassen.

## Mehrere Bodenstationen

Legen Sie pro Computer ein Ziel an. Laufen zwei Bodenstationen auf **demselben** Computer (zum Beispiel QGroundControl und ein Logging-Tool), geben Sie ihnen unterschiedliche Telemetrie-Ports, etwa `14550` und `14551`, und stellen Sie in jeder Anwendung ihren Port ein.

Nutzen Sie **Nur Lesen** für Beobachter, Nutzlast-Bediener oder einen zweiten Bildschirm: Sie sehen alles, können das Fahrzeug aber nicht steuern.

## Eine direkte Verbindung aus Fleet Manager genehmigen

Ist die Drohne mit Fleet Manager gekoppelt, können Sie eine MavCraft-Bodenstation die direkte Verbindung der Drohne nutzen lassen. Eine wartende Anfrage erscheint auf dieser Seite unter **Direct link**: Wählen Sie **Allow** und bestätigen Sie den 6-stelligen Code, um sie zu genehmigen. Siehe [Bodenstation mit Fleet Manager verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).

## Prüfen, ob Daten ankommen

- Die Zeile **Bodenstation** im [Dashboard](https://docs.uavmatrix.com/de/uavcast-pro/dashboard/) zeigt *Sendet · 16 Pakete/s* oder *Sendet an 2 · … Pakete/s*.
- **Flugcontroller → Verbindung → Verbindungsprüfung** listet jedes Ziel mit seiner Paketrate auf.
- *1 eingerichtet · wartet auf Flugcontroller* bedeutet, dass das Ziel in Ordnung ist, aber noch keine Telemetrie vom Flugcontroller kommt.

Benutzer mit nur Ansicht sehen diese Seite, können sie aber nicht ändern.

## Fehlerbehebung

- [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/)
- [Kein Video in QGroundControl oder Mission Planner](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/
