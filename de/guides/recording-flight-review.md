# Flüge aufnehmen und auswerten

> Kameravideo und Telemetrie werden beim Scharfschalten automatisch auf der Drohne aufgenommen, auf USB oder SSD gespeichert und auf einer gemeinsamen Zeitleiste abgespielt.

Seit v6.5.1 nimmt UAVcast-Pro direkt auf der Drohne auf: Kameravideo plus ein Telemetrieprotokoll, mit einem Klick auf der Flugkarte oder automatisch bei jeder Scharfschaltung. Die Aufnahme nutzt den Stream, der ohnehin kodiert wird. Sie kostet also keine zusätzliche CPU und unterbricht nie das Live-Video zur Bodenstation. Anschließend zeigt der Player der Flugauswertung Video, Kartenverlauf, Cockpitansicht und Flugdaten auf einer gemeinsamen Zeitleiste.

## 1. Wählen Sie, wohin die Aufnahmen gehen

1. Stecken Sie einen USB-Stick oder eine SSD ein, wenn Sie dorthin aufnehmen wollen. Aufnahmen füllen den Speicher schnell, und eine USB-SSD ist robuster als eine SD-Karte.
2. Öffnen Sie **Kamera → Aufnahmen** und den Reiter **Einstellungen**.
3. Wählen Sie unter **Speicherort** den Datenträger oder **Interner Speicher**. Drücken Sie **Datenträger erneut suchen**, wenn das Laufwerk erst nach dem Öffnen der Seite angeschlossen wurde. Mit **Oder anderer Ordner** können Sie einen Pfad eingeben und mit **Diesen Ordner verwenden** bestätigen.
4. Stellen Sie **Freihalten** ein (Standard 2 GB). Die Aufnahme füllt den Datenträger nie über diesen Wert hinaus.

![Reiter Einstellungen der Aufnahmen mit Speicherort, Freihalten, Älteste Aufnahmen löschen, Aufnahmen löschen, die älter sind als, und Bei Scharfschaltung automatisch aufnehmen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Aufnahmen → Einstellungen mit gewähltem Interner Speicher und eingeschalteter Option Bei Scharfschaltung automatisch aufnehmen.*

## 2. Entscheiden, wann aufgenommen wird

| Einstellung | Standard | Was sie bewirkt |
| --- | --- | --- |
| **Bei Scharfschaltung automatisch aufnehmen** | Ein | Startet, wenn die Motoren scharf geschaltet werden, und stoppt, wenn sie unscharf geschaltet werden. Bricht im Flug die Verbindung ab, läuft die Aufnahme weiter. |
| **Kamera 1 aufnehmen** / **Kamera 2 aufnehmen** | Ein | Kamera 2 nimmt nur auf, wenn Doppelstream eingeschaltet ist. |
| **Älteste Aufnahmen löschen, wenn der Platz knapp wird** | Ein | Funktioniert wie eine Dashcam: Die Aufnahme bricht nie wegen Platzmangels ab. Ist die Option aus, stoppt die Aufnahme stattdessen. |
| **Aufnahmen löschen, die älter sind als** | 0 Tage | 0 behält Aufnahmen, bis der Platz gebraucht wird. |
| **Dateilänge** | 1 Min. | Aufnahmen werden in Stücken von 1–30 Minuten gespeichert. Kürzere Stücke gehen bei einem Stromausfall weniger verloren. |
| **Telemetrie aufzeichnen** | **Wenn scharf** | **Immer bei Verbindung** protokolliert auch am Boden und beginnt bei jeder Scharf- und Unscharfschaltung sowie jeder vollen Stunde eine neue Datei. **Aus** nimmt nur das Video auf. |

## 3. Von Hand aufnehmen

Auf der **Flugkarte** starten und stoppen die Schaltflächen **Aufnahme** jede Kamera (**Kamera 1 aufnehmen**, **Aufnahme Kamera 1 stoppen**) und das Telemetrieprotokoll. Benutzer mit Nur-Lesen-Rechten können zusehen, aber keine Aufnahmen starten.

## 4. Einen Flug finden

Öffnen Sie **Kamera → Aufnahmen → Bibliothek**. Jeder Flug ist mit seinem Video, einem Vorschaubild und seiner Telemetrie aufgeführt. Eine laufende Aufnahme zeigt das Kennzeichen **REC**.

![Aufnahmebibliothek mit Speicheranzeige und zwei aufgezeichneten Flügen, jeweils mit den Kennzeichen CAM 1 und Telemetrie sowie einer Schaltfläche Abspielen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Aufnahmen → Bibliothek mit zwei aufgezeichneten Flügen, jeweils mit Kameravideo und Telemetrie.*

In der Bibliothek können Sie:

- einen Flug über **Abspielen** im Player der Flugauswertung öffnen,
- Videoclips über **Herunterladen** als MP4 speichern,
- eine Aufnahme über **Löschen** entfernen: **Nur Video löschen** oder **Video und Telemetrie löschen**.

## 5. Den Flug auswerten

Der Player der Flugauswertung spielt das Video zusammen mit dem Kartenverlauf, der Cockpitansicht und den Flugdaten (**Höhe**, **Geschwindigkeit**, **Akku**, **Satelliten**, **Modus**) auf einer gemeinsamen Zeitleiste ab.

![Player der Flugauswertung mit Videobereich, Karte, Cockpitansicht und einer Zeitleiste mit Wiedergabesteuerung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Player der Flugauswertung: Video, Karte und Cockpitansicht über einer gemeinsamen Zeitleiste.*

- Die Zeitleiste markiert Scharf- und Unscharfschaltungen sowie Flugmodus-Wechsel, damit Sie direkt zum wichtigen Moment springen können.
- Nutzen Sie **10 Sekunden zurück** und **10 Sekunden vor** sowie die **Wiedergabegeschwindigkeit** von 0,5× bis 4×.
- Bei zwei Kameras wechselt **Videolayout ändern** zwischen **Bild-in-Bild** und **Nebeneinander**; **Diese Kamera groß anzeigen** tauscht sie.
- Hat eine Aufnahme keine Telemetrie, zeigt der Player an: *Kein Telemetrieprotokoll für diese Aufnahme. Telemetrie wird aufgezeichnet, während die Drohne scharf ist.*

## Gut zu wissen

- Aufnahmen werden auf der Drohne gespeichert. Laden Sie alles, was Sie behalten möchten, herunter, bevor **Älteste Aufnahmen löschen, wenn der Platz knapp wird** sie entfernt.
- Die Karte **Speicher** im Dashboard und die Übersicht **Speicher für Aufnahmen** zeigen den freien Platz.
- Die Aufnahme läuft weiter, wenn **Live-Vorschau aktivieren?** ausgeschaltet ist.
- Antwortet der Aufnahmedienst nicht, zeigt die Seite *Der Aufnahmedienst antwortet nicht.* Starten Sie den Kameradienst unter **Kamera → Kameraeinstellungen** neu und [sammeln Sie die Logs](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/), wenn das erneut passiert.

Source: https://docs.uavmatrix.com/de/guides/recording-flight-review/
