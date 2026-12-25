# Was ist UAVcast-Pro?

> UAVcast-Pro macht aus einem Raspberry Pi oder Linux-Begleitcomputer eine 4G/LTE-Verbindung für MAVLink-Telemetrie und H.264-Video. Erfahren Sie, wie es mit Fleet Manager zusammenarbeitet.

UAVcast-Pro ist Software für einen Begleitcomputer auf Ihrer Drohne, meist ein Raspberry Pi. Sie liest MAVLink von jedem MAVLink-Flugcontroller (ArduPilot oder PX4), streamt H.264-Video von einer oder zwei Kameras und sendet beides über WLAN, Ethernet oder ein 4G/LTE-Modem an Ihre Bodenstation. Sie richten es über eine Weboberfläche auf der Drohne ein und überwachen es dort auch.

UAVmatrix Fleet Manager ist das Cloud-Dashboard dazu. Koppeln Sie eine Drohne mit UAVcast-Pro mit Fleet Manager, sehen Sie die ganze Flotte auf einer Karte, öffnen ein Remote-Terminal, planen Missionen und leiten Video und Telemetrie ohne Portweiterleitung an Bodenstationen weiter. Fleet Manager ist in jeder UAVcast-Pro-Lizenz enthalten.

## So greifen die Teile ineinander

```text
 Flugcontroller ──USB/UART──►  Begleitcomputer mit UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink-Router, Kameraserver, Modem,
 Kamera(s) ──CSI/USB────────────►  │  VPN, NTRIP-Client, Rekorder, Weboberfläche
                                   │
                                   ├── UDP 14550 (Telemetrie) ─┐
                                   ├── UDP 5600  (Video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   über LAN, VPN oder 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optional)
```

- **Auf der Drohne**: UAVcast-Pro gehört der serielle Port des Flugcontrollers und leitet MAVLink an jede Bodenstation weiter, die Sie hinzufügen. Der Kameraserver kodiert H.264 und sendet RTP per UDP an dieselben Bodenstationen. Nichts lauscht auf eingehende Telemetrieverbindungen, solange Sie das nicht selbst einrichten.
- **Zwischen Drohne und Boden**: Im lokalen Netz genügt die eigene IP-Adresse der Bodenstation. Über 4G hat die Drohne keine öffentliche Adresse, deshalb legen Sie beide Enden in ein VPN. Das [Fleet-Manager-VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/), das in jeder Lizenz enthalten ist, übernimmt das für Sie. UAVcast-Pro kann auch Ihrem eigenen Tailscale- oder ZeroTier-Netz beitreten.
- **In der Cloud**: Ist die Drohne gekoppelt, hält sie eine ausgehende, per Zertifikat abgesicherte MQTT-Verbindung zu Fleet Manager. Siehe [Drohne mit Fleet Manager koppeln](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/).

## Was Sie damit tun können

| Bereich | Funktion | Seite |
| --- | --- | --- |
| Telemetrie | Erkennt Port und Baudrate des Flugcontrollers automatisch, leitet MAVLink an beliebig viele Bodenstationen weiter, optional mit Zielen nur zum Lesen | [Flugcontroller](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/), [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) |
| Video | Kameras per CSI (Raspberry Pi) und USB, zwei Kameras mit RC-Umschaltung oder Doppelstream, Audio, eigene GStreamer-Pipelines | [Kamera und Video](https://docs.uavmatrix.com/de/uavcast-pro/camera/) |
| Aufnahme | Zeichnet Video und Telemetrie jedes Flugs auf der Drohne auf, mit einem Player zur Flugauswertung | [Aufnahmen](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/) |
| Flugkarte | Live-Karte, Cockpit-HUD, scharf und unscharf schalten, RTL und Loiter, Missionsplaner, MAVLink-Inspektor, Protokollanalyse | [Flugkarte](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/) |
| Verbindungen | 4G/LTE-Modems mit automatischem APN, das Fleet-Manager-VPN oder Ihr eigenes Tailscale- oder ZeroTier-Netz, Dynamisches DNS, Priorität für WLAN oder Modem | [Verbindungen](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/) |
| RTK | NTRIP-Client, der RTCM3-Korrekturen an den Flugcontroller sendet | [NTRIP / RTK](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/) |
| Eigene Daten | Sensoren und Skripte in MAVLink einbinden und grafisch darstellen | [Injektoren](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/injectors/), [Datenströme](https://docs.uavmatrix.com/de/uavcast-pro/data-streams/) |

## Was Sie brauchen

- Einen 64-Bit-Linux-Begleitcomputer (arm64 oder amd64). Raspberry Pi 3, 4, 5 und Zero 2 W sind die häufige Wahl. x86-Mini-PCs funktionieren ebenfalls, und ab UAVcast-Pro 6.5.3 auch NVIDIA Jetson, Orange Pi und andere arm64-Boards. Siehe [Hardware-Anforderungen](https://docs.uavmatrix.com/de/get-started/hardware-requirements/).
- Einen MAVLink-Flugcontroller: ArduPilot oder PX4. Die Schaltflächen für Flugmodi folgen den Modusnamen von ArduPilot.
- Eine UAVcast-Pro-Lizenz aus dem [UAVmatrix-Shop](https://uavmatrix.com/products/). Siehe [Lizenz und Aktivierung](https://docs.uavmatrix.com/de/get-started/license-activation/).
- Für Flüge außerhalb der WLAN-Reichweite: ein 4G/LTE-Modem und eine Daten-SIM.

## Nächste Schritte

[SchnellstartVom frischen Raspberry Pi zu Telemetrie und Video in Mission Planner oder QGroundControl.](https://docs.uavmatrix.com/de/get-started/quick-start/)[UAVcast-Pro installierenEin Befehl auf Raspberry Pi OS, Debian oder Ubuntu (arm64 und amd64).](https://docs.uavmatrix.com/de/get-started/installation/)[Lizenz aktivierenAuf einem Gerät aktivieren, Geräteplätze prüfen und die Lizenz auf neue Hardware umziehen.](https://docs.uavmatrix.com/de/get-started/license-activation/)

Source: https://docs.uavmatrix.com/de/get-started/overview/
