# UAVcast-Pro

> Referenz zur Weboberfläche von UAVcast-Pro: Dashboard, Flugcontroller, Flugkarte, Bodenstationen, Kamera, Modem, VPN, Kopplung mit Fleet Manager, Benutzer und Einstellungen.

Dieser Abschnitt erklärt jede Seite der Weboberfläche von UAVcast-Pro, in der Reihenfolge der Seitenleiste der App. Jede Seite sagt Ihnen, wofür der Bildschirm da ist, wie Sie ihn einrichten, und listet jede Einstellung mit ihrem Standardwert. Neu bei UAVcast-Pro? Beginnen Sie mit der [Kurzanleitung](https://docs.uavmatrix.com/de/get-started/quick-start/).

## Betrieb

[DashboardZustand von Flugcontroller, GPS, Verbindungen, Video und Strom auf einen Blick.](https://docs.uavmatrix.com/de/uavcast-pro/dashboard/)[DatenströmeEigene Live-Dashboards für jeden MAVLink- oder Sensorwert.](https://docs.uavmatrix.com/de/uavcast-pro/data-streams/)[FlugcontrollerUSB- oder UART-Verbindung mit automatischer Erkennung von Port und Baudrate, NTRIP/RTK und Injektoren.](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/)[FlugkarteLive-Karte, Cockpit-HUD, scharf und unscharf schalten, Flugmodi, Missionen, Funk, Inspektor und Protokollanalyse.](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/)[Bodenstationen und VideoZiele sowie Schritt-für-Schritt-Einrichtung für Mission Planner, QGroundControl, GStreamer, Android und VLC.](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/)

## Konnektivität

[ModemHiLink- und klassische 4G/LTE-Modems mit automatischem APN.](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/)[Virtuelles privates NetzwerkIhr eigenes Tailscale- oder ZeroTier-Netz, damit Telemetrie und Video über 4G funktionieren.](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/)[Dynamisches DNSEinen Hostnamen auf die öffentliche IP-Adresse der Drohne zeigen lassen.](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/dynamic-dns/)[NetzwerkeSchnittstellen und Vorrang von WLAN gegenüber Modem.](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/networks/)

## Medien

[KameraeinstellungenCSI- und USB-Kameras, Auflösung, Bitrate, latenzarmes H.264 über UDP.](https://docs.uavmatrix.com/de/uavcast-pro/camera/)[Zwei KamerasRC-Kanal-Umschaltung oder Doppelstream.](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/)[AudioMikrofonton in der Vorschau und an Bodenstationen.](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/)[AufnahmenAufnahme von Video und Telemetrie auf der Drohne, mit Flugrückschau.](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/)

## Verwaltung

[FlottenverwaltungDie Drohne mit UAVmatrix Fleet Manager koppeln.](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/)[BenutzerAdministrator-Login und Benutzer mit Nur-Lesen-Rechten.](https://docs.uavmatrix.com/de/uavcast-pro/users/)[AnwendungPort, Sprache, Logs für den Support, Datenbanksicherung und Wiederherstellung.](https://docs.uavmatrix.com/de/uavcast-pro/application-settings/)

## Ports auf einen Blick

| Port | Richtung | Verwendet für |
| --- | --- | --- |
| TCP 80 | Browser → Drohne | Weboberfläche (einstellbar) und HTTP-Injektoren |
| UDP 14550 | Drohne → Bodenstation | MAVLink-Telemetrie (je Ziel, einstellbar) |
| UDP 5600 | Drohne → Bodenstation | Video, Kamera 1 (je Ziel, einstellbar) |
| UDP 5601 | Drohne → Bodenstation | Video, Kamera 2 bei Doppelstream (standardmäßig Videoport + 1) |
| UDP 5602 | Drohne → Bodenstation | Audio (Videoport + 2) |
| TCP 8889, UDP 8189 | Browser → Drohne | Livevorschau (WebRTC-Signalisierung und Medien) |
| TCP 8883 | Drohne → Fleet Manager | Verbindung zum Fleet Manager (MQTT über TLS) |
| TCP 2101 | Drohne → NTRIP-Caster | RTK-Korrekturen (Port des Casters) |
| UDP 14600 | Sensor → Drohne | UDP-Injektor (Standard, einstellbar) |

Source: https://docs.uavmatrix.com/de/uavcast-pro/
