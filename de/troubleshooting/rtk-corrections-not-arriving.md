# RTK-Korrekturen kommen nicht an

> NTRIP hängt bei Connecting, keine RTCM-Nachrichten weitergeleitet oder kein RTK Fixed? Prüfen Sie Caster-Host, Port, Mountpoint, Zugangsdaten, GGA upstream und den GPS-Empfänger.

Unter **Flugcontroller → NTRIP / RTK** erreicht der Status nicht **Streamt Korrekturen**, **Weitergeleitete RTCM-Nachrichten** bleibt bei null, oder die Korrekturen kommen an, aber der Flugcontroller kommt nie über **3D-Fix** oder **RTK float** hinaus.

Die Kette hat vier Glieder: Internet → Caster → UAVcast-Pro → Flugcontroller → GPS-Empfänger. Finden Sie das erste, das bricht.

![Registerkarte NTRIP / RTK mit dem Statusbereich, den Zählern und der Caster-Antwort sowie der Karte GPS-Qualität](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flugcontroller → NTRIP / RTK auf einem Gerät ohne konfigurierten Caster: Status Deaktiviert, Zähler auf null und Caster-Antwort leer. Im gesunden Zustand steht dort Streamt Korrekturen, eine 200er-Caster-Antwort und steigende Zähler.*

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Status Connecting oder Error, keine Caster-Antwort | Falscher Host oder Port, TLS passt nicht, oder kein Internet | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Caster-Antwort 401 Unauthorized | Falscher Benutzername, falsches Passwort oder falscher Mountpoint | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Protokoll: „caster returned sourcetable“ | Der Mountpoint-Name ist falsch | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Verbunden, aber keine RTCM-Daten, verbindet sich alle paar Sekunden neu | Der Caster braucht zuerst eine GGA-Position | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM weitergeleitet, der Fix bleibt bei 3D-Fix | Verbindung zum Flugcontroller unterbrochen, oder Empfänger ohne RTK-Fähigkeit | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, nie RTK fixed | Freie Sicht zum Himmel, Entfernung zur Basisstation oder Zeit | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Prüfung 1: Den Caster erreichen

1. Prüfen Sie **Caster-Host** und **Port**. Die meisten öffentlichen Caster nutzen einfaches TCP auf Port `2101`.
2. **TLS (HTTPS) verwenden** muss zum Caster passen. Kommerzielle Caster (Trimble, Hexagon, Topcon und andere) brauchen oft TLS, meist weiterhin auf Port 2101, manchmal auf 2102 oder 443. Öffentliche Caster nutzen normalerweise kein TLS.
3. Stellen Sie sicher, dass die Drohne Internet hat. **Dashboard → Mobilfunk** sollte verbunden sein. Wenn nicht, siehe [Modem verbunden, aber kein Internet](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/).
4. Manche Mobilfunktarife sperren ungewöhnliche ausgehende Ports. Bietet der Caster Port 443, probieren Sie ihn.

## Prüfung 2: Zugangsdaten und Mountpoint

1. Drücken Sie **Verbindung testen**. **Der Caster hat die Zugangsdaten akzeptiert.** heißt, dass Benutzername und Passwort stimmen.
2. Verwenden Sie bei rtk2go.com eine echte E-Mail-Adresse als **Benutzername** und lassen Sie **Passwort** leer.
3. Drücken Sie **Mountpoints durchsuchen** und wählen Sie einen Mountpoint aus der Liste, statt den Namen zu tippen. Nehmen Sie möglichst einen, der nah an Ihrem Flugort liegt.

Antwortet der Caster mit seiner Quellliste statt mit Daten, meldet das NTRIP-Protokoll *caster returned sourcetable — check mountpoint*. Der Mountpoint-Name ist dann falsch oder existiert nicht mehr.

## Prüfung 3: GGA upstream senden

VRS- und Caster mit nächstgelegenem Mountpoint senden Korrekturen erst, wenn sie wissen, wo Sie sind. Die Spalte **NMEA** im Mountpoint-Browser zeigt bei diesen Mountpoints **Erforderlich**.

1. Aktivieren Sie **GGA upstream senden** (standardmäßig an). **Sendeintervall (Sekunden)** ist standardmäßig 10.
2. **Positionsquelle**: **Live-Position vom Flugcontroller** ist im Flug richtig. Bis der Flugcontroller einen GPS-Fix meldet, nutzt UAVcast-Pro die **Feste manuelle Position**. Geben Sie daher für Labortests eine Breite und Länge in Ihrer Nähe ein.
3. Beobachten Sie, wie **Letzte gesendete GGA** aktualisiert wird.

UAVcast-Pro verbindet sich selbst neu, wenn der Caster still wird, und das Protokoll zeigt *no data from caster for …s — reconnecting*. Nach einem kurzen Internetausfall kommen die Korrekturen innerhalb von Sekunden zurück.

## Prüfung 4: Von UAVcast-Pro bis zum Empfänger

Die Korrekturen erreichen das GPS über die Verbindung zum Flugcontroller, als MAVLink `GPS_RTCM_DATA`.

1. Der Flugcontroller muss unter **Flugcontroller → Verbindung** **Verbunden** sein. Wenn nicht, siehe [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/).
2. Schauen Sie auf die Karte **GPS-Qualität**. **Kein RTK-Status vom Empfänger** heißt, dass der Flugcontroller nie einen RTK-Status gemeldet hat. Das angeschlossene GPS ist meist nicht RTK-fähig: RTK braucht einen Carrier-Phase-RTK-Empfänger wie einen u-blox F9P, Here3+ oder Septentrio Mosaic. Ein normales Navigationsmodul M8N oder M10 schafft kein RTK.
3. **Letzte Nachrichtentypen** sollten die Satellitensysteme Ihres Empfängers enthalten (zum Beispiel 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) und eine Basisposition (1005 oder 1006).

## Prüfung 5: Float, aber nie Fixed

- Geben Sie der Antenne freie Sicht zum Himmel. Bäume, Gebäude und die eigene Elektronik der Drohne erzeugen Mehrwegeffekte und Rauschen.
- Warten Sie. Ein Kaltstart kann selbst bei guten Bedingungen eine oder zwei Minuten dauern.
- Wählen Sie eine nähere Basis. Genauigkeit und Chance auf einen Fix sinken mit der Entfernung zur Basisstation.
- **Letzte Korrektur** unter **GPS-Qualität** sollte bei wenigen Sekunden bleiben. Steigt sie, gehen Korrekturen auf der Verbindung verloren.

## Immer noch nicht funktioniert?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewähltem **NTRIP-Client** und schicken Sie sie zusammen mit Ihrem Caster-Anbieter und Ihrem GPS-Modell an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Die komplette Einrichtung steht in [RTK mit einem NTRIP-Caster einrichten](https://docs.uavmatrix.com/de/guides/rtk-ntrip-caster/).

Siehe auch: [NTRIP / RTK-Einstellungen](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/
