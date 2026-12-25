# Datenströme

> UAVcast-Pro-Datenströme: Dashboards mit Diagrammen, Messanzeigen und Kacheln für jedes MAVLink-Feld oder NAMED_VALUE_FLOAT-Sensorwert, mit Grenzwerten, Verlauf und JSON-Import und -Export.

Mit Datenströmen erstellen Sie eigene Live-Telemetrie-Dashboards. Fügen Sie numerische Kacheln, Liniendiagramme, Messanzeigen, Balken und Statusleuchten hinzu. Binden Sie jede davon an einen beliebigen MAVLink-Wert, den der Flugcontroller sendet, oder an ein `NAMED_VALUE_FLOAT`-Signal eines Sensors oder eines [Injektors](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/injectors/). Dashboards werden auf der Drohne gespeichert. Deshalb sieht jeder, der die Weboberfläche öffnet, dieselben Tafeln. Öffnen Sie **Datenströme** in der Seitenleiste.

Typische Einsatzzwecke: eine Anzeige für den Nutzlastbediener mit Sensorwerten, eine LTE-Verbindungsanzeige mit RSRP und SINR oder eine Akku- und Stromtafel für lange Flüge.

![Seite Datenströme mit Keine Dashboards bisher und der Schaltfläche Dashboard erstellen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Datenströme vor dem ersten Dashboard: Mit Dashboard erstellen legen Sie eins an.*

## Dashboard erstellen

1. Wählen Sie **Dashboard erstellen** (oder **Neues Dashboard**, wenn Sie schon eins haben), geben Sie ihm einen **Namen** und wählen Sie **Erstellen**.
2. Wählen Sie **Bearbeiten**, um den Bearbeitungsmodus zu starten. Wählen Sie dann **Widget hinzufügen** und einen Typ.
3. Suchen Sie auf dem Reiter **Quelle** nach einem Signal und wählen Sie es aus. Ein grüner Punkt bedeutet, dass Messwerte ankommen.
4. Stellen Sie Titel, Einheiten und Nachkommastellen unter **Anzeige** ein, Grenzen und Farbschwellen unter **Bereich** und Diagrammoptionen unter **Diagramm**. Wählen Sie **Speichern**.
5. Ziehen und vergrößern Sie die Widgets und wählen Sie dann **Fertig**.

Nur Administratoren können Dashboards anlegen und bearbeiten. Benutzer mit Nur-Lesen-Rechten können sie ansehen.

## Widget-Typen

| Typ | Zeigt |
| --- | --- |
| **Numerische Kachel** | Der aktuelle Wert, groß, optional mit Präfix und Suffix. |
| **Sparkline** | Eine kleine Trendlinie unter dem Wert. |
| **Liniendiagramm** | Ein oder mehrere Signale über ein Zeitfenster. |
| **Messanzeige** | Der Wert auf einer runden Skala mit farbigen Schwellen. |
| **Balkenanzeige** | Der Wert als Balken zwischen Minimum und Maximum. |
| **Status** | Ein farbiger Zustand anhand von Schwellen, zum Beispiel OK / Warnung / Alarm. |
| **Tabelle benannter Werte** | Jedes `NAMED_VALUE_FLOAT`-Signal mit **Wert**, **Alter** und **Quelle**. **Filter** akzeptiert eine Teilzeichenfolge oder ein `*.glob`. |

Ein Widget zeigt **Veraltet**, wenn seit 5 Sekunden kein Messwert angekommen ist. Es zeigt *Noch keine Messwerte*, wenn das Signal noch nie gesehen wurde.

## Signale

- **MAVLink-Felder**: Jedes numerische Feld, das der Flugcontroller sendet (Lage, VFR-HUD, Akku, GPS, Home, RTK, Failsafe, Heartbeat und Statuswerte), erscheint automatisch. Es hat verständliche Namen und Einheiten, soweit bekannt.
- **Benannte Werte**: `NAMED_VALUE_FLOAT`-Signale, angezeigt als `NAME@sysid:compid`, zum Beispiel `LTE_RSRP@1:194`.

Sie können ein Signal eingeben, das noch nicht sendet, und mit der Eingabetaste hinzufügen. So bauen Sie die Tafel schon, bevor Sie den Sensor anschließen. Nutzen Sie das Stift-Symbol an einer ausgewählten Quelle, um ihr einen Anzeigenamen zu geben.

## Diagrammoptionen

| Option | Werte |
| --- | --- |
| **Zeitfenster** | **1 Min**, **5 Min**, **15 Min**, **1 Std** oder **Benutzerdefiniert (Sekunden)** |
| **Kurve** | **Linear**, **Geglättet (monoton)**, **Stufen**, **Stufe davor**, **Stufe danach**, **Basis-Spline** |
| Weitere | **Legende anzeigen**, **Raster anzeigen**, **Linienstärke**, **Flächenfüllung**, **Datenpunkte anzeigen**, **Schwellenwert-Referenzlinien**, **Beschriftung der Y-Achse** |

## Verlauf

UAVcast-Pro speichert auf der Drohne für jedes Signal einen kurzen Verlauf: bis zu 3600 Messwerte je Signal, etwa eine Stunde bei 1 Hz. Deshalb sind die Diagramme gefüllt, sobald Sie ein Dashboard öffnen, auch nach einem Neuladen der Seite.

## Dashboards weitergeben

- **JSON exportieren** kopiert das Dashboard in die Zwischenablage.
- **JSON importieren** legt aus eingefügtem JSON ein Dashboard an. Nutzen Sie es, um eine Tafel auf eine andere Drohne zu kopieren.
- **Duplizieren** und **Umbenennen** stehen in der Werkzeugleiste. **Löschen** entfernt ein Dashboard und seine Widgets.
- **Vollbild** blendet den Rest der Oberfläche aus, für einen eigenen Monitor.

Source: https://docs.uavmatrix.com/de/uavcast-pro/data-streams/
