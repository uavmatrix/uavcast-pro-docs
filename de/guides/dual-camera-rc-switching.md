# Zwei Kameras: RC-Umschaltung oder Doppelstream

> Schließen Sie zwei Kameras an UAVcast-Pro an und wechseln Sie mit dem Sender zwischen ihnen oder streamen Sie beide gleichzeitig mit Doppelstream. Einrichtung, Ports und CPU.

UAVcast-Pro verarbeitet zwei Kameras, zum Beispiel eine Frontkamera und eine nach unten gerichtete oder Zoom-Kamera. Sie wählen zwischen zwei Modi:

|  | **Umschalten** (Standard) | **Doppelstream** |
| --- | --- | --- |
| Was die Bodenstation bekommt | Ein Videostream, der Kamera 1 oder Kamera 2 zeigt | Zwei Videostreams gleichzeitig |
| So wählen Sie aus | Die Kamera-Kennzeichen in der Weboberfläche oder ein RC-Kanal | Beide immer live |
| Ports | **Videoport** | Kamera 1 auf **Videoport**, Kamera 2 auf **Videoport (Kamera 2)** (Standard: Videoport + 1) |
| CPU und Bandbreite | Eine Kodierung | Zwei Kodierungen, etwa doppelter Uplink |

## 1. Die zweite Kamera hinzufügen

1. Schließen Sie beide Kameras an. Zwei CSI-Kameras an einem Pi 5, eine CSI- und eine USB-Kamera oder zwei USB-Kameras funktionieren alle.
2. Öffnen Sie **Kamera → Kameraeinstellungen**. Die Kamerafelder zeigen **CAM 1** und **CAM 2**.
3. Klicken Sie im zweiten Feld auf **Kamera hinzufügen** und wählen Sie die Kamera aus.
4. Im Umschaltmodus werden **Auflösung und FPS von Kamera 1 verwendet**. Unterstützt Kamera 2 die Auflösung von Kamera 1, aktivieren Sie **Auflösung von Kamera 1 übernehmen**. Andernfalls nutzt Kamera 2 ihre eigene Auflösung und wird passend skaliert.

Fehlt eine Kamera in der Liste, lesen Sie [Kamera wird nicht erkannt](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/).

## 2a. Kameras über den Sender umschalten

1. Schalten Sie unter **RC-Kanal-Umschaltung** die Option **RC-Kanal-Kamerawechsel aktivieren** ein.
2. Wählen Sie einen freien Kanal unter **RC-Kanal**. Der Standard ist Kanal 7.
3. Belegen Sie auf Ihrem Sender einen Zweistufenschalter mit diesem Kanal.
4. Betätigen Sie den Schalter und beobachten Sie **Aktueller PWM**: Unter 1500 µs wird Kamera 1 gewählt, über 1500 µs Kamera 2.

![Kamerabedienfeld mit auf Ja gesetzter Option Kamera aktivieren?, belegtem CAM 1 und einem leeren Feld Kamera hinzufügen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kamerabedienfeld mit einer Kamera. Das Feld RC-Kanal-Umschaltung erscheint darunter erst, wenn CAM 2 hinzugefügt ist und Doppelstream aus ist.*

Solange die RC-Umschaltung aktiv ist, wechseln die Kamera-Kennzeichen in der Weboberfläche die Kamera nicht. Schalten Sie die RC-Umschaltung aus, um Kameras wieder von Hand auszuwählen.

## 2b. Beide Kameras gleichzeitig streamen

1. Schalten Sie **Doppelstream** ein. Das Kennzeichen zeigt **Beide live**.
2. Jede Kamera hat jetzt eigene Auflösung, FPS und Bitrate unter **Einstellungen pro Kamera**.
3. Öffnen Sie **Bodenstationen**. Jedes Ziel zeigt jetzt **Videoport (Kamera 2)**. Lassen Sie das Feld leer, um **Videoport** + 1 (5601) zu verwenden, oder geben Sie einen Port ein.
4. Empfangen Sie den zweiten Stream auf der Bodenstation an diesem Port, zum Beispiel mit einer zweiten Videoquelle in QGroundControl oder einem GStreamer-Fenster. Siehe [Bodenstationen & Video](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/#set-up-the-receiving-side) für QGroundControl, Mission Planner und GStreamer auf allen Betriebssystemen.

> **CPU im Blick behalten**
>
> UAVcast-Pro kodiert das Video per Software. Bei zwei Streams behalten Sie die **Systemlast** im Auge. Zeigt sie an, dass die CPU nahe am Limit ist, senken Sie die Auflösung oder Bitrate eines Streams oder schalten Sie den zweiten Stream aus. Ein Raspberry Pi 4 oder 5 wird für Doppelstream empfohlen.

Die **Flugkarte** zeigt pro aktivem Stream ein Videofenster. Sie können sie als Reiter unten auf der Karte ausblenden.

## Portplanung

Bei eingeschaltetem Doppelstream belegt jedes Ziel zwei Videoports, und Audio (wenn **Audio an Bodenstationen senden** aktiv ist) nutzt Videoport + 2. Fügen Sie auf demselben Rechner weitere Ziele hinzu, halten Sie deren Videoports mindestens drei auseinander, zum Beispiel 5600 und 5610.

## Beide Kameras aufnehmen

Unter **Kamera → Aufnahmen → Einstellungen** funktioniert **Kamera 2 aufnehmen** nur bei eingeschaltetem Doppelstream. Siehe [Flüge aufnehmen und auswerten](https://docs.uavmatrix.com/de/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/de/guides/dual-camera-rc-switching/
