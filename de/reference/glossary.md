# Glossar

> Einfache Erklärungen der Begriffe in der UAVcast-Pro- und Fleet-Manager-Dokumentation: MAVLink, GCS, Heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Höhe über Grund (hier: über dem Startpunkt) und über dem mittleren Meeresspiegel. UAVcast-Pro verwendet diese Begriffe seit Version 6.5.0 und ersetzt damit REL und MSL.

### APN (Access Point Name)

Der Name des Gateways des Mobilfunkanbieters, über das sich ein Mobilfunkmodem verbindet. UAVcast-Pro erkennt ihn automatisch, wenn **Access Point Name (optional)** leer ist.

### ArduPilot

Open-Source-Firmware für Multikopter, Flugzeuge, VTOL, Rover und Boote. UAVcast-Pro arbeitet mit ArduPilot und mit jedem anderen MAVLink-Flugcontroller, zum Beispiel PX4. Die Schaltflächen für Flugmodi verwenden die Modusnamen von ArduPilot.

### Auth-Key

Ein Tailscale-Schlüssel, der ein Gerät ohne Browser in einem Tailnet anmeldet. Fleet Manager nutzt Auth-Keys, um Bodenstationen in das VPN der Organisation zu bringen.

### Bitrate

Wie viele Bit pro Sekunde der Video-Encoder erzeugt. Sie muss in den Uplink Ihrer Verbindung passen, mit etwas Reserve.

### CSI-Kamera

Eine Kamera am Flachbandkabel-Anschluss des Raspberry Pi, zum Beispiel die Camera Module 3.

### Ziel

In UAVcast-Pro ein Eintrag für eine Bodenstation unter **Bodenstationen**: eine IP-Adresse mit einem Telemetrie-Port und einem Video-Port.

### Doppelstream

Zwei Kameras gleichzeitig zur Bodenstation streamen, auf zwei Video-Ports.

### Fleet Manager

Das Webdashboard von UAVmatrix, mit dem Sie viele UAVcast-Pro-Drohnen in einer Organisation überwachen und steuern.

### GCS (Bodenstation)

Die Software samt Computer, auf dem sie läuft, mit der Sie die Drohne überwachen und steuern: QGroundControl, Mission Planner, MAVProxy.

### GCS-Failsafe

Eine Einstellung des Flugcontrollers, die die Drohne selbst handeln lässt (Rückkehr, Landung, Halten), wenn sie die Bodenstation nicht mehr hört.

### GGA

Ein NMEA-Satz mit Ihrer Position. VRS-Dienste und Caster mit einem Mountpoint in der Nähe brauchen ihn, um Korrekturen für Ihren Standort zu berechnen.

### H.264

Das Videokompressionsformat, das UAVcast-Pro sendet. Jede gängige Bodenstation kann es dekodieren.

### Heartbeat

Die MAVLink-Nachricht, die ein Flugcontroller etwa einmal pro Sekunde sendet, um zu sagen: „Ich bin hier.“ *Kein Heartbeat* bedeutet, dass die Verbindung kein lesbares MAVLink überträgt.

### HiLink-Modem

Ein USB-Modem mit eingebautem Router, das sich selbst verbindet und unter Linux als Netzwerkadapter erscheint.

### Injektor

Ein Listener von UAVcast-Pro (HTTP, UDP oder seriell), der Ihre eigenen Sensorwerte in MAVLink-`NAMED_VALUE_FLOAT`-Nachrichten umwandelt.

### Keyframe

Ein vollständiges Videobild, ab dem der Decoder starten kann. Häufigere Keyframes erholen sich schneller von Paketverlust. Einstellbar über **Wiederherstellungsrate des Streams**.

### MAVLink

Das Nachrichtenprotokoll zwischen Flugcontrollern und Bodenstationen.

### Mountpoint

Ein benannter Korrekturdatenstrom auf einem NTRIP-Caster, meist zu einer einzelnen Basisstation oder einem VRS-Dienst.

### MQTT

Das Nachrichtenprotokoll, über das Drohnen mit Fleet Manager sprechen. Es ist mit TLS auf Port 8883 verschlüsselt.

### NTRIP / NTRIP-Caster

Ein Protokoll zum Streamen von GNSS-Korrekturen über das Internet und der Server, der sie anbietet.

### Kopplungscode

Der 8-stellige Code, den UAVcast-Pro anzeigt, wenn Sie eine Drohne mit Fleet Manager verbinden. Er ist 5 Minuten gültig und nur einmal verwendbar.

### Nur Lesen (Ziel)

Ein Bodenstations-Ziel, das Telemetrie empfängt, aber am Fluggerät nichts ändern kann. Befehle, Moduswechsel sowie Schreibzugriffe auf Parameter und Missionen von dort sind gesperrt. Das gilt ab UAVcast-Pro 6.5.3. In älteren Versionen blockiert Nur Lesen keine Parameter-Schreibzugriffe.

### Nur Lesen (Benutzer)

Eine Benutzerrolle in UAVcast-Pro, die Seiten ansehen, aber keine Einstellungen ändern und die Drohne nicht steuern kann.

### RTCM3

Das Standard-Nachrichtenformat für GNSS-Korrekturen.

### RTK, RTK Float, RTK Fixed

Echtzeit-Positionierung (RTK) mit Korrekturdaten. Float ist eine ungefähre Lösung, Fixed die Lösung im Zentimeterbereich.

### RTP / UDP

Das Transportprotokoll, das UAVcast-Pro für Video und Telemetrie nutzt. Es ist schnell und kennt keine Neuübertragungen, was die Latenz niedrig hält.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot-Parameter, die festlegen, welches Protokoll ein serieller Port spricht (2 = MAVLink2) und wie schnell er ist.

### Stream-Bindung

In Fleet Manager eine Verbindung, die das Video und die Telemetrie einer Drohne an eine Bodenstation auf eigenen Ports schickt.

### sysid / compid

MAVLink-System-ID (welches Fahrzeug) und Komponenten-ID (welcher Teil davon). Der Flugcontroller hat meist sysid 1 und compid 1.

### Tailnet

Ein privates Tailscale-Netz.

### Tailscale

Ein VPN auf Basis von WireGuard. UAVcast-Pro kann Ihrem Tailnet oder dem Netz der Fleet-Manager-Organisation beitreten.

### UAVnet

Der gehostete ZeroTier-Controller von UAVmatrix unter uavnet.uavmatrix.com. Er wird eingestellt und durch das Fleet-Manager-VPN ersetzt. Bestehende Nutzer sollten zu Fleet Manager wechseln.

### VRS (virtuelle Referenzstation)

Ein Korrekturdienst, der Korrekturen für Ihre Position aus einem Netz von Basisstationen berechnet. Er braucht **GGA upstream senden**.

### ZeroTier

Ein Peer-to-Peer-VPN. UAVcast-Pro kann Ihrem eigenen ZeroTier-Netz beitreten.

Source: https://docs.uavmatrix.com/de/reference/glossary/
