# Aufnahmen und Flugrückschau

> Kameravideo und MAVLink-Telemetrie mit UAVcast-Pro auf der Drohne aufzeichnen, automatisch beim Scharfschalten, auf SD-Karte oder USB-SSD, und Flüge mit Video, Karte und Daten prüfen.

UAVcast-Pro zeichnet jeden Flug auf der Drohne selbst auf: das Kameravideo und ein MAVLink-Telemetrieprotokoll (`.tlog`). Die Aufnahme nutzt den bereits kodierten Stream. Dadurch kostet sie keine zusätzliche CPU und unterbricht nie das Livevideo zu Ihrer Bodenstation. Weil die Dateien auf der Drohne geschrieben werden, erhalten Sie volle Videoqualität auch dann, wenn die Mobilfunkverbindung abbricht. Aufnahmen starten automatisch beim Scharfschalten oder von Hand über die Flugkarte. Erfordert Version 6.5.1 oder neuer.

Öffnen Sie **Kamera → Aufnahmen**. Die Seite hat zwei Reiter: **Bibliothek** und **Einstellungen**.

![Aufnahmebibliothek mit einer Speicherleiste und zwei aufgezeichneten Flügen mit Dauer und den Abzeichen CAM 1 und Telemetrie](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Aufnahmen → Bibliothek mit zwei aufgezeichneten Flügen.*

## Automatisch beim Scharfschalten aufnehmen

Das ist standardmäßig eingeschaltet. Die Aufnahme startet, wenn die Motoren scharf geschaltet werden, und stoppt, wenn sie unscharf geschaltet werden. Bricht die Verbindung im Flug ab, läuft die Aufnahme weiter.

Bevor Sie sich darauf verlassen:

- Prüfen Sie den freien Speicher unter **Speicher für Aufnahmen** auf der Flugkarte oder in den **Einstellungen**.
- Für die Aufnahme ist **Live-Vorschau aktivieren?** nicht nötig. Ist die Aufnahme an, hält die Kamera eine Kopie des Streams im eingebauten Medienserver, auch wenn die Vorschau aus ist.

## Von Hand aufnehmen

Die obere Leiste der Flugkarte hat eine Gruppe **Aufnahme**: **CAM 1** (und **CAM 2** bei Doppelstream), um Video zu starten und zu stoppen, und **Telemetrie**, um ein Telemetrieprotokoll zu starten und zu stoppen. Ein roter Punkt zeigt, was gerade aufgenommen wird. Benutzer mit Nur-Lesen-Rechten können keine Aufnahmen starten.

## Speichereinstellungen

Öffnen Sie **Kamera → Aufnahmen → Einstellungen**.

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **Speicherort** | **Interner Speicher** | Interner Speicher, ein erkanntes USB-Laufwerk oder eine SSD, **Oder anderer Ordner** | Stecken Sie einen Datenträger ein und wählen Sie **Datenträger erneut suchen**, um ihn zu sehen. Interner Speicher ist `/opt/uavcast-pro/recordings/video`. |
| **Freihalten** | `2` GB | 0,5–1000 GB | Die Aufnahme füllt die Platte nie über diesen Wert hinaus. Auch das System braucht Platz. |
| **Älteste Aufnahmen löschen, wenn der Platz knapp wird** | Ein | Ein, Aus | Wie bei einer Dashcam: Die Aufnahme stoppt nie wegen Platzmangel. Aus: Die Aufnahme stoppt stattdessen. |
| **Aufnahmen löschen, die älter sind als** | `0` Tage | 0–3650 Tage | `0` behält Aufnahmen, bis der Platz gebraucht wird. |
| **Bei Scharfschaltung automatisch aufnehmen** | Ein | Ein, Aus |  |
| **Kamera 1 aufnehmen** | Ein | Ein, Aus | Gilt für die automatische Aufnahme. |
| **Kamera 2 aufnehmen** | Ein | Ein, Aus | Nur bei eingeschaltetem Doppelstream. |
| **Dateilänge** | `1` min | 1–30 min | Video wird in Stücken dieser Länge gespeichert. Kürzere Stücke verlieren bei einem Stromausfall weniger. |
| **Telemetrie aufzeichnen** | **Wenn scharf** | **Wenn scharf**, **Immer bei Verbindung**, **Aus** | Die `.tlog`, die neben dem Video angezeigt wird. **Immer bei Verbindung** protokolliert auch am Boden und startet bei jedem Scharf- und Unscharfschalten sowie jede Stunde eine neue Datei. |

![Aufnahmeeinstellungen mit gewähltem Internen Speicher, 2 GB Freihalten, eingeschaltetem Löschen der ältesten Aufnahmen und automatischer Aufnahme beim Scharfschalten](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Interner Speicher gewählt, mit automatischer Aufnahme beim Scharfschalten.*

> **Auf eine USB-SSD aufnehmen**
>
> Eine USB-3-SSD ist schneller und für dauerhafte Videoaufnahmen deutlich haltbarer als eine microSD-Karte. Stecken Sie sie ein, wählen Sie **Datenträger erneut suchen** und wählen Sie sie danach unter **Speicherort**.

## Dateien und Formate

- Video wird als fragmentierte MP4-Segmente geschrieben, die auch nach einem Stromausfall während des Flugs abspielbar bleiben. Downloads sind MP4.
- Die Telemetrie ist ein standardmäßiges MAVLink-`.tlog`. Es lässt sich in Mission Planner, MAVExplorer, UAV Log Viewer und in der [Flugdatenanalyse](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/flight-analytics/) lesen.
- Eine Aufnahme in der Bibliothek ist ein Clip, solange ihre Dateien ohne Lücke von mehr als 15 Sekunden aufeinander folgen.

## Einen Flug ansehen

Wählen Sie **Abspielen** bei einer Aufnahme, um die **Flugrückschau** zu öffnen: das Video, die Kartenspur, die Cockpit-Ansicht und die Flugdaten auf einer gemeinsamen Zeitleiste.

- Die Zeitleiste markiert **Scharf**, **Entwaffnet** und Wechsel des Flugmodus.
- **10 Sekunden zurück**, **Abspielen**/**Pausieren**, **10 Sekunden vor** und **Wiedergabegeschwindigkeit** (0,5× bis 4×).
- Bei zwei Kameras wechselt **Videolayout ändern** zwischen **Bild-in-Bild** und **Nebeneinander**. **Diese Kamera groß anzeigen** tauscht sie.
- Das Datenfeld zeigt zum aktuellen Zeitpunkt **Höhe**, **Geschwindigkeit**, **Akku**, **Satelliten** und **Modus**.
- **Herunterladen** speichert den Clip als MP4.

![Player der Flugrückschau mit Videobereich, Kartenspur, Cockpit-Ansicht und einer Zeitleiste mit Wiedergabesteuerung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Flugrückschau: Video, Karte, Cockpit und Telemetrie auf einer Zeitleiste.*

Meldet der Player *Kein Telemetrieprotokoll für diese Aufnahme*, wurde zu dieser Zeit keine Telemetrie aufgezeichnet. Standardmäßig protokolliert sie nur im scharfen Zustand.

## Aufnahmen löschen

Wählen Sie **Löschen** bei einer Aufnahme. Hat sie ein Telemetrieprotokoll, wählen Sie **Nur Video löschen** oder **Video und Telemetrie löschen**. Löschen ist endgültig. Eine Aufnahme, die noch läuft, müssen Sie zuerst stoppen.

Source: https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/
