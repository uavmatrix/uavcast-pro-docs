# Reiter Missionsplanung

> Planen Sie eine Wegpunktmission im Reiter Missionsplanung von UAVcast-Pro, stellen Sie Höhenbezug und Radius ein, speichern Sie sie als .waypoints-Datei und laden Sie sie auf den ArduPilot-Flugcontroller.

Der Reiter Missionsplanung erlaubt es Ihnen, eine einfache Wegpunktmission im Browser zu planen und über UAVcast-Pro auf den Flugcontroller hochzuladen, von überall, wo die Weboberfläche erreichbar ist. Missionen werden im selben `.waypoints`-Format (QGC WPL 110) gespeichert, das Mission Planner und QGroundControl verwenden, sodass Sie sie zwischen den Programmen verschieben können. Öffnen Sie **Flugkarte → Missionsplanung**.

![Reiter Missionsplanung mit Satellitenkarte, leerer Wegpunkttabelle und den Schaltflächen Speichern, Laden, Hochladen, Lesen und Löschen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Flugkarte → Missionsplanung, bevor ein Wegpunkt hinzugefügt ist. Klicken Sie auf die Karte, um einen hinzuzufügen.*

## Mission planen

1. Klicken Sie auf die Karte, an der der erste Wegpunkt liegen soll. Beim ersten Mal fragt **Standardwerte festlegen** nach **Standardhöhe (Meter)**, **Wegpunktradius (Meter)** und **Höhenbezug**. Wählen Sie **Weiter**.
2. Klicken Sie weiter, um Wegpunkte hinzuzufügen. Ziehen Sie eine Markierung, um sie zu verschieben.
3. Passen Sie jeden Wegpunkt in der Tabelle an: **Höhe (m)**, **Bezug** und **Radius (m)**. Entfernen Sie einen Wegpunkt in der Spalte **Aktion**.
4. Prüfen Sie **Wegpunkte** und **Entfernung** für die gesamte Route.

| Standard | Wert | Optionen |
| --- | --- | --- |
| **Standardhöhe (Meter)** | `100` | beliebig |
| **Wegpunktradius (Meter)** | `30` | beliebig |
| **Höhenbezug** | **Relativ** | **Relativ** (über Home), **Absolut** (über dem mittleren Meeresspiegel), **Gelände** (über dem Boden, braucht Geländedaten auf dem Flugcontroller) |

In der Tabelle werden die Bezüge zu **Rel**, **Abs** und **Gelä.** gekürzt. Wegpunkte werden als `MAV_CMD_NAV_WAYPOINT` gesendet.

## Zum Flugcontroller hochladen

1. Wählen Sie unter **Flugcontroller** **Hochladen**.
2. Bestätigen Sie **Mission hochladen**. Der Dialog warnt, dass dies die Mission auf dem Flugcontroller ersetzt.
3. Sie sehen *Mission an Flugcontroller hochgeladen*.

- **Lesen** lädt die Mission, die auf dem Flugcontroller liegt, in den Planer.
- **Löschen** entfernt die Wegpunkte aus dem Planer.

Um die Mission zu fliegen, nutzen Sie **Starten** im Reiter **Aktionen** der Flugkarte oder wechseln Sie auf AUTO, über Ihre Fernsteuerung oder Ihre Bodenstation.

## Dateien speichern und laden

Unter **Dateien**:

- **Speichern** lädt die Mission als `mission.waypoints` herunter.
- **Laden** öffnet eine `.waypoints`- oder `.txt`-Datei im QGC-WPL-Format, zum Beispiel eine, die in Mission Planner gespeichert wurde.

## Einschränkungen

Dieser Planer verarbeitet nur einfache Wegpunkte. **Laden** behält bei jeder Zeile Position, Höhe, Bezug und Radius, macht aber aus jeder Zeile einen einfachen Wegpunkt: Start-, Lande-, Kreis- und DO-Befehle (Kameraauslösung, Servo) bleiben nicht erhalten, und ein Befehl ohne Position wird zu einem Wegpunkt bei 0, 0. Für Start- und Landebefehle, DO-Befehle, Vermessungsraster, Geofences und Sammelpunkte planen und laden Sie direkt in Mission Planner oder QGroundControl.

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-map/mission-planner/
