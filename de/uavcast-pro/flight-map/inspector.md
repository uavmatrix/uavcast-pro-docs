# MAVLink-Inspektor

> Mit dem MAVLink-Inspektor von UAVcast-Pro sehen Sie jede Nachricht des Flugcontrollers mit Rate, System-ID und Komponenten-ID und können Telemetrie und Injektoren prüfen.

Der Inspektor listet jede MAVLink-Nachricht auf, die UAVcast-Pro empfängt, gruppiert nach Fahrzeug, mit ihrer Rate und den zuletzt empfangenen Feldwerten. Damit prüfen Sie, ob der Flugcontroller sendet, was Sie erwarten, finden die genauen Feldnamen einer Nachricht oder bestätigen, dass ein [Injektor](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/injectors/) `NAMED_VALUE_FLOAT`-Nachrichten erzeugt. Öffnen Sie **Flugkarte → Inspektor**.

![MAVLink-Inspektor mit Verbindungsstatus und der Nachrichtenliste für System 1 mit Nachrichtennamen, Raten in Hz und Zählern](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Flugkarte → Inspektor mit den Nachrichten des Flugcontrollers (System 1) und aufgeklappter ATTITUDE.*

## Was Sie sehen

Oben der **MAVLink-Verbindungsstatus** mit **Verbindung**, **Fahrzeug**, **GPS-Satelliten**, **Nachrichten gesamt** und **System-ID**.

Darunter der **Nachrichten-Inspektor**: eine Gruppe pro Fahrzeug (*Fahrzeug (System-ID: 1)*), und darin eine Zeile pro Nachricht mit:

- dem Namen der Nachricht,
- **COMP**: der Komponenten-ID, die sie gesendet hat (1 = Autopilot, 194 = der Standard für Injektoren),
- der Rate in **Hz** und der Anzahl der empfangenen Nachrichten.

Öffnen Sie eine Nachricht, um ihre Felder und aktuellen Werte zu sehen.

## Typische Prüfungen

| Frage | Worauf Sie achten |
| --- | --- |
| Sendet das GPS Daten? | `GPS_RAW_INT` mit 2 bis 10 Hz und `GPS_RTK`, wenn Sie [RTK](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/) nutzen. |
| Warum ist die Telemetrie an der Bodenstation langsam? | Niedrige Raten bei `ATTITUDE`, `VFR_HUD` oder `GLOBAL_POSITION_INT`. Erhöhen Sie die Stream-Raten `SRx_` am MAVLink-Port des Flugcontrollers. |
| Funktioniert mein Injektor? | `NAMED_VALUE_FLOAT` unter COMP 194 (oder der Komponenten-ID, die Sie eingestellt haben). |

Zeigt die Liste *Warten auf Nachrichten...*, ist die Verbindung zum Flugcontroller nicht hergestellt. Siehe [Flugcontroller](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-map/inspector/
