# Ports und Protokolle

> Alle Ports, die UAVcast-Pro und Fleet Manager nutzen: MAVLink UDP 14550, Video UDP 5600, Kamera 2 und Audio, Weboberfläche, Vorschau, RTSP, NTRIP und MQTT 8883.

Nutzen Sie diese Seite, um Firewalls an der Bodenstation, im Netz der Drohne und in Firmennetzen einzurichten. Gezeigt werden die Standardwerte. Wo sich ein Port ändern lässt, ist die Einstellung genannt.

## Bodenstation: eingehender Verkehr

UAVcast-Pro **sendet** Telemetrie und Video an jede Bodenstation. Die Bodenstation muss nur eingehendes UDP annehmen. Auf der Drohne muss dafür nichts lauschen.

| Port (Standard) | Protokoll | Inhalt | Einstellung |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink-Telemetrie, in beide Richtungen, sobald die Bodenstation antwortet | **Bodenstationen → Telemetrie-Port** |
| **5600** | UDP | Video: H.264 in RTP, Payload-Typ 96 | **Videoport** |
| **Videoport + 1** (5601) | UDP | Video von Kamera 2, wenn **Doppelstream** aktiv ist | **Videoport (Kamera 2)** (leer = Videoport + 1) |
| **Videoport + 2** (5602) | UDP | Audio: Opus (Payload-Typ 97) oder AAC (98) in RTP, wenn **Audio an Bodenstationen senden** aktiv ist | Richtet sich nach **Videoport** |

> **TCP 5760 ist geschlossen**
>
> Seit v6.5.0 lauscht der Telemetrie-Router nicht mehr auf TCP 5760. Bodenstationen verbinden sich per UDP mit den Zielen, die Sie hinzufügen.

**Mit Stream-Bindungen in Fleet Manager** nutzt die erste Drohne, die einer Bodenstation zugewiesen ist, 5600 und 14550. Jede weitere Drohne erhält einen eigenen Portblock: einen Video-Port mit Platz für Kamera 2 und Audio danach sowie einen Telemetrie-Port. Lesen Sie die Ports an jeder Bindung ab.

## Drohne: Dienste, mit denen Sie sich verbinden

| Port | Protokoll | Inhalt | Hinweise |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Weboberfläche | Ändern unter **Anwendung → Einstellungen → Serverport** (80 oder höher). |
| **8889** | TCP (HTTP) | Live-Vorschau im Browser (WebRTC) | Genutzt von **Kamera → Live-Vorschau** und den Videofenstern der Flugkarte. |
| 8189 | UDP | WebRTC-Medien für die Live-Vorschau | Standard des Medienservers. |
| **9996** | TCP (HTTP) | Wiedergabe von Aufnahmen | Genutzt von der Aufnahmebibliothek und dem Player zur Flugauswertung. |
| **8554** | TCP (RTSP) | RTSP-Kopie des Kamerastreams (`/camera`, `/camera2`) | Verfügbar, solange die Live-Vorschau oder eine Aufnahme läuft. |
| 8888 | TCP (HTTP) | HLS-Kopie des Kamerastreams | Wird von der Weboberfläche nicht genutzt. |
| HTTP-Injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Läuft über den Port der Weboberfläche. Siehe [Injektoren](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/injectors/). |
| UDP-Injektor | UDP | Ihre Wahl (14600 ist ein sicherer Standard) | Wird pro Injektor unter **Flugcontroller → Injektoren** eingestellt. |

Über ein VPN müssen diese Ports über die VPN-Adresse der Drohne erreichbar sein. Auf der Mobilfunkseite ist keine Portweiterleitung nötig.

## Drohne: ausgehender Verkehr

Die Drohne öffnet diese Verbindungen selbst. Netze, die nur Webverkehr zulassen, blockieren einige davon.

| Ziel | Port | Protokoll | Inhalt |
| --- | --- | --- | --- |
| Bodenstationen | 14550, 5600 (+1, +2) | UDP | Telemetrie, Video, Audio |
| `uavmatrix.com` | 443 | HTTPS | Lizenzaktivierung und regelmäßige Prüfungen |
| `install.uavmatrix.com` | 443 | HTTPS | Installationsprogramm und Updates |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Kopplung mit Fleet Manager |
| Fleet-Manager-Broker | **8883** | MQTT über TLS (Client-Zertifikate) | Status, Telemetrie und Befehle für Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Anmeldeserver des Fleet-Manager-VPN |
| Ihr NTRIP-Caster | 2101 (oder wie eingestellt) | TCP, optional TLS | RTCM-Korrekturen |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (und 443 als Ausweichport) | UDP | VPN-Tunnel |
| Ihr DNS-Anbieter | 443 | HTTPS | Aktualisierungen für Dynamisches DNS |

## Im Inneren der Drohne (nur lokal)

Diese Ports nutzen die Dienste von UAVcast-Pro untereinander. Sie brauchen keine Firewall-Regeln:

| Port | Inhalt |
| --- | --- |
| 6379 | Redis, interner Nachrichtenbus |
| 12550, 12551 | Telemetrie-Router zur UAVcast-Pro-App und zum NTRIP-Client |
| 8090 | HTTP-Listener für Injektoren (erreichbar über `/api/inject/…` auf Port 80) |
| 9997 | API des Medienservers |
| 5000 | API des Hintergrunddienstes von UAVcast-Pro, genutzt von der Weboberfläche |

## Firewall-Regeln für die Bodenstation

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Öffnen Sie weitere Ports, wenn Sie andere Telemetrie- oder Video-Ports verwenden oder mehrere Drohnen über Fleet-Manager-Stream-Bindungen nutzen.

Source: https://docs.uavmatrix.com/de/reference/ports-and-protocols/
