# NTRIP / RTK-Korrekturen

> RTCM3-Korrekturen von einem NTRIP-Caster über 4G/LTE an den Flugcontroller senden, für eine RTK-Fix-Positionierung. Caster, Mountpoint, VRS und GGA-Einstellungen.

UAVcast-Pro hat einen eingebauten NTRIP-Client. Er verbindet sich über die Internetverbindung der Drohne mit einem NTRIP-v1- oder v2-Caster, empfängt RTCM3-Korrekturen und gibt sie als MAVLink-`GPS_RTCM_DATA` an den Flugcontroller weiter. Das geschieht wie bei der Funktion „Inject GPS“ im Mission Planner, aber direkt von der Drohne aus. Sie brauchen keine Bodenstation und keine Basisstation vor Ort. Öffnen Sie den Client unter **Flugcontroller → NTRIP / RTK**.

## Voraussetzungen

- Ein RTK-fähiger GPS-Empfänger am Flugcontroller: ein Mehrfrequenzempfänger mit Trägerphasenauswertung, zum Beispiel u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ oder Septentrio Mosaic. Ein normales GPS vom Typ M8 oder M10 ignoriert Korrekturen.
- Ein Konto bei einem NTRIP-Caster: ein nationales CORS-Netz, ein kommerzieller Dienst (Trimble, Hexagon, Topcon und andere) oder [RTK2go](http://rtk2go.com/). Sie brauchen Host, Port, Mountpoint und meist Benutzername und Passwort.
- Internet auf der Drohne und ein angeschlossener Flugcontroller.

## NTRIP-Client einrichten

1. Gehen Sie zu **Flugcontroller → NTRIP / RTK**.
2. Geben Sie unter **Caster** den **Caster-Host** ein (zum Beispiel `ntrip.example.com`) und den **Port** (`2101` bei den meisten Castern).
3. Geben Sie unter **Authentifizierung** den **Benutzernamen** und das **Passwort** ein. Wählen Sie **Verbindung testen**, um sie zu prüfen: *Der Caster hat die Zugangsdaten akzeptiert.*
4. Wählen Sie **Mountpoints durchsuchen**, markieren Sie den nächstgelegenen in der Liste und wählen Sie **Auswählen**. Oder geben Sie ihn direkt unter **Mountpoint** ein.
5. Ist der Mountpoint ein VRS- oder „Nächste Basis“-Stream (die Spalte **NMEA** sagt **Erforderlich**), lassen Sie **GGA upstream senden** eingeschaltet.
6. Schalten Sie **NTRIP-Client aktivieren** ein.

Die Karte **Status** wechselt zu **Streamt Korrekturen** und zeigt **Insgesamt empfangen**, **Durchsatz**, **Letzter RTCM-Frame** und **Letzte Nachrichtentypen**. Der RTK-Status des Flugcontrollers wechselt bei freiem Himmel von **3D-Fix** zu **RTK float** und dann zu **RTK fixed**, meist innerhalb von ein bis zwei Minuten.

![Reiter NTRIP / RTK mit der Statusanzeige Deaktiviert und Zählern auf null sowie der Karte GPS-Qualität](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flugcontroller → NTRIP / RTK, bevor ein Caster eingerichtet ist: Status Deaktiviert, Zähler auf null und kein GPS-Fix.*

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **NTRIP-Client aktivieren** | Aus | Ein, Aus |  |
| **Caster-Host** | leer | Hostname oder IP | Pflichtfeld. |
| **Port** | `2101` | 1–65535 | Manche TLS-Caster nutzen 2102 oder 443. |
| **Mountpoint** | leer | Name des Mountpoints beim Caster | Pflichtfeld. Nutzen Sie **Mountpoints durchsuchen**, um die Quelltabelle des Casters zu lesen. |
| **TLS (HTTPS) verwenden** | Aus | Ein, Aus | Für Caster, die TLS verlangen. Die meisten öffentlichen Caster nutzen einfaches TCP. |
| **Benutzername** / **Passwort** | leer |  | Bei anonymen Castern leer lassen. RTK2go verlangt als Benutzername eine echte E-Mail-Adresse und kein Passwort. |
| **GGA upstream senden** | Ein | Ein, Aus | Sendet Ihre Position als NMEA-`$GPGGA`, damit VRS- und Nächste-Basis-Caster Korrekturen für Ihren Standort berechnen können. |
| **Sendeintervall (Sekunden)** | `10` | Sekunden | Wie oft GGA gesendet wird. |
| **Positionsquelle** | **Live-Position vom Flugcontroller** | **Live-Position vom Flugcontroller**, **Feste manuelle Position** |  |
| **Breite** / **Länge** / **Höhe (m)** | `0` |  | Manuelle Position. Sie dient auch als Rückfall, bis der Flugcontroller einen GPS-Fix hat. |

## GPS-Qualitätskarte lesen

**GPS-Qualität** zeigt den Live-Fix des Flugcontrollers. Dazu kommt eine Messung, die nicht auf der eigenen Schätzung des Empfängers beruht:

- **Fix-Typ** und **Satelliten**.
- **Horizontale Genauigkeit** und **Vertikale Genauigkeit**: die eigene Schätzung des Empfängers.
- **Positionsstabilität (1σ)**: wie stark sich die Position tatsächlich bewegt, während die Drohne steht. Gemessen wird über ein kurzes Zeitfenster. Im Flug zeigt sie **In Bewegung**.
- **Letzte Korrektur**: Zeit seit dem letzten weitergeleiteten RTCM-Frame. Wächst dieser Wert weiter, sind die Korrekturen ausgefallen.

Zeigt sich **Kein RTK-Status vom Empfänger**, hat der Flugcontroller nie einen RTK-Status gemeldet. Meist ist das GPS nicht RTK-fähig. Die Korrekturen werden trotzdem weitergeleitet.

## Über Mobilfunk

Korrekturen sind klein (typisch 1 bis 5 kbit/s). Sie passen deshalb problemlos neben Telemetrie und Video. Nach einem kurzen Internetausfall verbindet sich der Client innerhalb von Sekunden neu. Eine stille Caster-Verbindung wird innerhalb von 15 Sekunden erkannt und neu geöffnet.

Das [Dashboard](https://docs.uavmatrix.com/de/uavcast-pro/dashboard/) zeigt den Zustand des Clients in der Zeile **RTK-Korrekturen**.

## Fehlerbehebung

| Symptom | Prüfen |
| --- | --- |
| Status **Fehler**, **Antwort des Casters** zeigt `401` | Falscher Benutzername oder falsches Passwort, oder das Konto darf diesen Mountpoint nicht nutzen. |
| **Verbunden**, aber keine RTCM-Frames | Der Mountpoint braucht GGA. Schalten Sie **GGA upstream senden** ein und prüfen Sie, ob der Flugcontroller einen 3D-Fix hat. Alternativ setzen Sie eine manuelle Position. |
| RTCM kommt an, der Fix bleibt bei **3D-Fix** | Das GPS ist nicht RTK-fähig, oder die GNSS-Systeme des Mountpoints passen nicht zu Ihrem Empfänger. Prüfen Sie die Spalte **GNSS** in der Quelltabelle. |
| **RTK float**, nie **RTK fixed** | Die Basis ist zu weit entfernt (am besten unter 20 bis 30 km), die Himmelssicht ist schlecht oder es gibt Mehrwegempfang. Probieren Sie einen näheren Mountpoint. |

Das **NTRIP-Dienstprotokoll** am Ende der Seite zeigt jede Verbindung, jede Neuverbindung und jede Antwort des Casters.

Weitere Prüfungen: [RTK-Korrekturen kommen nicht an](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/
