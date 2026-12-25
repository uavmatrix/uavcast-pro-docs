# Missionen

> Wegpunkt-Missionen auf der Karte zeichnen, MAVLink-Befehle und Höhenbezüge wählen, Missionen für die Organisation speichern und auf jede Online-Drohne hochladen.

**Missionen** (Seitenleiste **Flottenverwaltung → Missionen**) ist ein Wegpunkt-Planer im Browser. Missionen werden für die Organisation gespeichert, sodass jedes Teammitglied eine laden kann. Ein Eigentümer oder Admin kann sie auf jede Online-Drohne hochladen.

![Missionsplaner mit einem Wegpunkt-Vermessungsmuster auf einer Satellitenkarte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Missionsplaner im Stil Satellit mit einem Vermessungsraster aus 18 Wegpunkten, Takeoff und Return to Launch, und der Kopfzeile mit 18 Wegpunkten und der Gesamtstrecke.*

Betrachter können gespeicherte Missionen öffnen und ansehen. Speichern, Hochladen und Löschen braucht Eigentümer oder Admin.

## Eine Mission planen

1. Wählen Sie **Neu erstellen** (oder **Missionen → Neue Mission**).
2. Klicken Sie auf die Karte, um Wegpunkte hinzuzufügen. Ziehen Sie einen Wegpunkt, um ihn zu verschieben. Während Sie setzen, zeigt **Nächster WP** die Entfernung zum vorherigen Wegpunkt (**Vorh.:**) und zur Home-Position (**Home:**).
3. Öffnen Sie die Wegpunktleiste (**n Wegpunkte**), um jede Zeile zu bearbeiten: **Befehl**, **Param.**, **Höhe**, **Bezug** und **Radius**. Ziehen Sie Zeilen, um sie umzusortieren. Zeile **H** ist die Home-Position.
4. Legen Sie oben in der Leiste die **Standardwerte** für neue Wegpunkte fest: **Höhe** (Standard 50 m) und **WP-Radius** (Standard 30 m).

![Wegpunktleiste mit Spalten für Befehl, Parameter, Koordinaten, Höhe, Bezug, Radius und Entfernung](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Wegpunktleiste mit einem Takeoff, mehreren Wegpunkt-Zeilen, einem Change Speed und einem Return to Launch, Bezug auf Relativ gesetzt.*

### Höhenbezüge

| Bezug | Höhe wird gemessen ab |
| --- | --- |
| **Relativ** (Standard) | Der Home-Position |
| **Absolut** | Dem Meeresspiegel |
| **Gelände** | Dem Boden unter dem Wegpunkt (benötigt Geländedaten im Flugcontroller) |

### Befehle

Die Auswahl **Befehl** ist durchsuchbar und listet die MAVLink-Missionsbefehle auf, die ArduPilot versteht. Sie sind so gruppiert:

- **Navigation:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay und weitere.
- **Bedingungen:** Delay, Change Alt, Distance, Yaw.
- **Do-Befehle:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition und andere.

Befehle mit Parametern (zum Beispiel Verzögerungszeit, Anzahl der Loiter-Runden, Geschwindigkeit oder Servo-PWM) erhalten bearbeitbare Felder unter **Param.**.

Grenzen: Höhe 0 bis 10.000 m, Radius 1 bis 1.000 m, mindestens ein Wegpunkt.

## Speichern

Wählen Sie **Speichern**, geben Sie einen **Name** (bis zu 100 Zeichen) und optional eine **Beschreibung** ein, und bestätigen Sie mit **Mission speichern**. In der Kopfzeile steht **Nicht gespeichert**, solange Änderungen offen sind. **Mission aktualisieren** speichert sie. Gespeicherte Missionen öffnen Sie unter **Missionen → Gespeicherte Missionen**.

## Auf eine Drohne hochladen

1. Speichern Sie die Mission. Eine ungespeicherte Mission lässt sich nicht hochladen (**Mission nicht gespeichert**).
2. Wählen Sie **Auf Drohne hochladen**, wählen Sie die UAV unter **UAV auswählen** und bestätigen Sie.
3. Warten Sie auf die Bestätigung. Der Upload läuft nach 30 Sekunden ab, wenn die Drohne nicht antwortet.

![Dialog Mission auf Drohne hochladen mit einer Liste der Online-UAVs](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialog Mission auf Drohne hochladen mit den Online-UAVs zur Auswahl.*

Zum Fliegen wählen Sie die Mission im [Steuerungsfeld](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-control/#mission) der Drohne und wählen **Starten**. Weicht die Mission auf der Drohne von der ausgewählten ab, bietet das Steuerungsfeld **Hochladen & starten** an.

## Eine Mission von einer Drohne lesen

Unter **Missionen → Aus Drohne lesen** wählen Sie eine Online-Drohne. Ihre aktuelle Mission lädt in den Planer als **Mission von *Name***. Speichern Sie sie, um eine Kopie zu behalten, zum Beispiel bevor Sie die Mission überschreiben.

> **Prüfen Sie die Mission vor dem Flug in Ihrer Bodenstation**
>
> Fleet Manager lädt genau das hoch, was Sie geplant haben. Prüfen Sie vor einem automatischen Flug die Mission und die Failsafes des Fluggeräts in QGroundControl oder Mission Planner, wie bei jedem anderen Planungswerkzeug.

Source: https://docs.uavmatrix.com/de/fleet-manager/missions/
