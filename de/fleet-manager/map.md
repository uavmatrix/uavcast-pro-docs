# Live-Karte

> Verfolgen Sie jede Drohne Ihrer Flotte auf einer Live-Karte mit Statusringen, Kurslinien, Flugspuren der letzten 5 Minuten, Folgemodus und Luftraum-Ebenen von OpenAIP.

Die **Flottenkarte** (Seitenleiste **Übersicht → Flottenkarte**) zeigt jede Drohne der ausgewählten Organisation auf einer Karte. Sie aktualisiert sich live, sobald Telemetrie eintrifft. Sie ist für eine Leitstelle gemacht: Lassen Sie sie offen, und Sie sehen auf einen Blick, welche Fluggeräte in der Luft sind, wohin sie fliegen und welche Aufmerksamkeit brauchen.

![Flottenkarte mit vielen farbigen Drohnenmarkierungen, Kurslinien und Flugspuren über einer Region](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Flottenkarte im Kartenstil Dunkel über dem Hafen von Rotterdam: jede Drohne in ihrer eigenen Farbe mit Kurslinie und Spur, dazu graue Offline-Markierungen mit der Angabe, wie lange sie zuletzt gesehen wurden.*

## Eine Markierung lesen

Jede Drohne wird in ihrer eigenen Farbe gezeichnet, mit einem Symbol für ihren Fahrzeugtyp: Quadrocopter, Hexacopter, Flugzeug, VTOL, Rover, Boot oder U-Boot. Ringe und Abzeichen an der Markierung zeigen Probleme an:

| Auf der Markierung | Bedeutung |
| --- | --- |
| Eigene Farbe der Drohne, kein Ring | Online und in Ordnung. |
| Graue Markierung, grau gestrichelter Ring und Uhr-Abzeichen | **Offline**: 20 Sekunden lang nichts empfangen. |
| Oranger Ring mit **!**-Abzeichen | **KEIN MAVLINK**: UAVcast-Pro ist online, hat aber seit 10 Sekunden keine Telemetrie vom Flugcontroller erhalten. Prüfen Sie die Verbindung zum Flugcontroller. |
| Roter gestrichelter Ring | **GPS verloren**: keine Satelliten oder kein Fix. |
| Gelber gestrichelter Ring | **SCHWACHES GPS**: weniger als 6 Satelliten oder nur ein 2D-Fix. |
| **H**-Markierung | Die Home-Position der Drohne, gesetzt beim Scharfschalten. Fahren Sie mit dem Mauszeiger darüber, um die Höhe (AMSL) zu sehen. |

Ob die Drohne scharf oder unscharf geschaltet ist, zeigt die Markierung selbst nicht an. Öffnen Sie das Popup oder das [Steuerpult](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-control/), um **Scharf** zu sehen.

Die Beschriftung neben der Markierung lautet `Name • FLIGHTMODE`. Bei Bedarf kommen **KEIN MAVLINK**, **KEIN GPS** oder **SCHWACHES GPS** hinzu. Bei einer offline Drohne lautet sie `Name • OFFLINE • 5 mins ago`.

### Kurslinie und Flugspur

- Die **Kurslinie** ist eine gestrichelte Linie in der Farbe der Drohne, die in die Richtung zeigt, in die die Nase weist. Sie ist ausgeblendet, wenn die Drohne offline ist.
- Die **Flugspur** zeigt die letzten **5 Minuten** des Weges als gestrichelte Linie in der Farbe der Drohne (grau, wenn sie offline ist). Etwa alle 11 m Bewegung kommt ein neuer Punkt hinzu.

## Drohnen-Popup

Wählen Sie eine Markierung aus, um ihr Popup zu öffnen: Name, Organisation und Status, dann **Akku**, **Höhe**, **Modus**, **Scharf**, **GPS** (Satelliten und Fix-Typ: No Fix, 2D, 3D, DGPS oder RTK), **Signal** und, wenn offline, **Zuletzt gesehen**. Auch die letzte Statusmeldung des Flugcontrollers erscheint. Das ist oft der schnellste Weg, einen Fehler bei den Vorab-Prüfungen zu erkennen.

**Signal** ist die Rundlaufzeit zwischen Fleet Manager und Drohne, gemessen alle 10 Sekunden: ausgezeichnet unter 100 ms, gut unter 300 ms, ausreichend unter 600 ms, schlecht darüber oder nach drei ausgebliebenen Antworten.

![Popup einer Drohne auf der Karte mit Zeilen für Akku, Höhe, Modus, Scharf, GPS und Signal sowie den Schaltflächen Folgen, Verlauf und Steuerung](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Popup einer scharfen Vermessungsdrohne im Modus AUTO: Akku 71 %, Höhe 85,5 m, GPS 20 Satelliten (3D), Signal 61 ms (Ausgezeichnet), mit den Schaltflächen Folgen, Verlauf und Steuerung.*

Drei Schaltflächen:

- **Folgen** hält die Drohne im Bild. Siehe unten.
- **Verlauf** öffnet den [Flugverlauf](https://docs.uavmatrix.com/de/fleet-manager/map/flight-history/) dieser Drohne.
- **Steuerung** öffnet das [UAV-Steuerpult](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-control/).

## Einer Drohne folgen

Wählen Sie im Popup **Folgen**. Die Karte zoomt auf mindestens Zoomstufe 14 heran und zentriert die Drohne. Sie verschiebt sich erst, wenn die Drohne nahe an den Rand des Bildschirms kommt, damit die Karte nicht ruckelt. Es erscheint ein Banner **Folgt *Name***. Wählen Sie dessen **X** oder **Folgen beenden**, um anzuhalten. Auch das Öffnen von **Verlauf** beendet das Folgen.

![Karte, die einer Drohne folgt, mit dem Banner Folgt oben](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Folgemodus bei einem Starrflügler, der einen Korridor vermisst, mit dem Banner Folgt und der Spur dahinter.*

## Drohnen ohne GPS

Drohnen, die online sind, aber noch keine Position haben, stehen im Kasten **Drohnen ohne GPS** auf der Karte. Wählen Sie eine aus, um ihr Steuerpult zu öffnen. Der Zähler **n Drohnen auf der Karte** zeigt, wie viele eingezeichnet sind.

## Karteneinstellungen

Wählen Sie oben rechts das Zahnrad, um die **Karteneinstellungen** zu öffnen. Ihre Auswahl wird in diesem Browser gespeichert.

| Bereich | Option | Standard |
| --- | --- | --- |
| **Overlays** | **Luftraum-Ebenen**: eingeschränkter Luftraum, Flughäfen, Hubschrauberlandeplätze | Aus |
| **Drohnenfilter** | **Alle Drohnen**, **Nur online** oder **Nur offline** | Alle Drohnen |
| **Markeroptionen** | **Kurslinie** | Ein |
|  | **Marker-Tooltip**: Namensbeschriftung an den Markierungen | Ein |
|  | **Immer sichtbar**: Beschriftung dauerhaft statt beim Darüberfahren zeigen | Ein |
|  | **Flugspur**: letzter Flugweg (5 Min.) | Ein |
| **Kartenstil** | **Satellit**, **Hell** oder **Dunkel** | Dunkel |

![Einstellungen der Karte mit Overlays, Drohnenfilter, Markeroptionen und Kartenstil](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Karteneinstellungen mit eingeschalteten Luftraum-Ebenen, Drohnenfilter auf Nur online und Kartenstil Satellit.*

> **Für eine stark belegte Karte**
>
> Bei mehr als 20 Drohnen in einem Gebiet schalten Sie **Immer sichtbar** aus, damit Beschriftungen nur beim Darüberfahren erscheinen. Nutzen Sie **Nur online**, um geparkte Fluggeräte auszublenden.

## Luftraum-Ebenen

**Luftraum-Ebenen** legt eingeschränkten Luftraum, Flughäfen und Hubschrauberlandeplätze aus OpenAIP über die Karte. Die Ebene erscheint ab Zoomstufe 7 und näher. Es ist eine gemeinsame Ebene; Sie können Kategorien nicht einzeln ein- und ausschalten.

> **Kein Ersatz für die amtliche Luftraumprüfung**
>
> Die Luftraum-Ebene dient der Lageeinschätzung. Prüfen Sie vor jedem Flug NOTAMs sowie Ihre nationale Drohnenkarte oder Ihren UTM-Dienst.

Source: https://docs.uavmatrix.com/de/fleet-manager/map/
