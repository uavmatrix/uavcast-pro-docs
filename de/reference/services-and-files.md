# Dienste, Dateien und Installationsoptionen

> Die systemd-Dienste von UAVcast-Pro, wo Datenbank, Protokolle und Aufnahmen liegen, Installationsoptionen für Versionen und nützliche SSH-Befehle.

Für die Arbeit am Gerät über SSH: welche Dienste UAVcast-Pro bilden, wo die Dateien liegen und wie Sie eine bestimmte Version installieren.

## Dienste

UAVcast-Pro läuft als eine Reihe von systemd-Diensten. Jeder startet sich selbst neu, wenn er ausfällt.

| Dienst | Funktion |
| --- | --- |
| `uavcast-web` | Die Weboberfläche (Node.js). Lauscht auf Port 80, sofern Sie **Serverport** nicht geändert haben. |
| `uavcast-factory` | Hintergrund-API: Lizenz, Modem, VPN, Netzwerk, Protokolle, Speicher für Aufnahmen und die Verbindung zu Fleet Manager. |
| `mavlink-manager` | Verbindung zum Flugcontroller und Telemetrie-Router zu den Bodenstationen. Startet, ohne auf das Internet zu warten. |
| `uavcast-camera` | Kameraaufnahme, H.264-Kodierung und der UDP-Videostream. Startet, ohne auf das Internet zu warten. |
| `mediamtx` | Medienserver für die Vorschau im Browser, RTSP und Aufnahmen. |
| `uavcast-ntrip` | NTRIP-Client für RTK-Korrekturen. |
| `uavcast-dns` | Aktualisierung für Dynamisches DNS. |
| `redis-server` | Interner Nachrichtenbus, von dem die anderen Dienste abhängen. |
| `zerotier-one`, `tailscaled` | VPN-Clients, vom Installationsprogramm von UAVcast-Pro installiert. |

Nützliche Befehle:

```bash
sudo systemctl status uavcast-web            # läuft er?
sudo systemctl restart uavcast-camera        # einen Dienst neu starten
journalctl -u mavlink-manager -f             # Protokoll eines Dienstes live verfolgen
journalctl -u uavcast-web --since yesterday  # letzten Verlauf lesen
```

## Dateien und Ordner

Alles liegt unter `/opt/uavcast-pro`.

| Pfad | Inhalt |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Einstellungsdatenbank (SQLite). Sichern Sie sie unter **Anwendung → Datenbank → Datenbank sichern**. |
| `/opt/uavcast-pro/logs/` | Dienstprotokolle, die automatisch rotiert werden. Laden Sie sie unter **Anwendung → Protokollierung** herunter. |
| `/opt/uavcast-pro/recordings/` | Kameraaufnahmen und Telemetrieprotokolle auf dem internen Speicher, sofern **Speicherort** nicht auf ein USB-Laufwerk oder einen anderen Ordner zeigt. |
| `/opt/uavcast-pro/missions/` | Gespeicherte Missionen. |
| `/opt/uavcast-pro/installer.log` | Protokoll der letzten Installation. |
| `/etc/systemd/system/uavcast-web.service` | Dienst der Weboberfläche, einschließlich `SERVER_PORT`. |

## Installationsoptionen

Das Installationsprogramm ist ein einziger Befehl. Führen Sie ihn jederzeit erneut aus, um eine Installation zu reparieren oder zu aktualisieren.

```bash
# Neueste Version installieren oder aktualisieren
curl -fsSL https://install.uavmatrix.com | sudo bash

# Verfügbare Versionen für die Architektur dieses Geräts auflisten
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Eine bestimmte Version installieren
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Option | Bedeutung |
| --- | --- |
| `-l` | Verfügbare Versionen für diese Architektur auflisten (arm64 oder amd64). |
| `-b <version>` | Diese Version statt der neuesten installieren. |

Das Installationsprogramm erkennt Architektur und Betriebssystem, installiert Systempakete, ZeroTier, Tailscale und die Kamerapakete, konfiguriert den UART des Raspberry Pi, richtet die Dienste ein und startet die Weboberfläche. Sein Protokoll liegt in `/opt/uavcast-pro/installer.log`.

Sie können auch über die Weboberfläche aktualisieren: **Anwendung → Anwendung aktualisieren**. Wählen Sie unter **Version für das Update auswählen** eine Version und dann **Jetzt aktualisieren**.

## Integrationspunkte

UAVcast-Pro hat keine öffentliche REST-API. Für die Anbindung nutzen Sie:

- **MAVLink über UDP** an jedes Bodenstations-Ziel (standardmäßig Port 14550), für jede Software mit MAVLink-Unterstützung.
- **Video** über RTP/UDP (Port 5600) oder RTSP von der Drohne (Port 8554). Siehe [VLC und RTSP](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektoren**, mit denen Sie eigene Sensorwerte über HTTP, UDP oder seriell in den MAVLink-Strom einspeisen. Siehe [Injektoren](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/de/reference/services-and-files/
