# Video

> Drohnenvideo in MavCraft GCS einrichten: eine Kamera finden oder eine RTSP-, UDP- oder MJPEG-Adresse eintragen, das HUD über das Video legen, den Decoder wählen und auf Festplatte aufnehmen.

Der Reiter **Video** am rechten Rand legt fest, woher das Video kommt und wie es angezeigt und aufgezeichnet wird. Um das Video an Zuschauer weiterzugeben, siehe [Livestream starten](https://docs.uavmatrix.com/de/mavcraft/settings/go-live/) und [HUD-Ausgabe](https://docs.uavmatrix.com/de/mavcraft/settings/hud-output/).

## Quelle

![Der Bereich Quelle: ein Adressfeld mit udp://0.0.0.0:5600, ein Button Anzeigen und ein Button Stoppen sowie Zustand: Video aus](https://docs.uavmatrix.com/de/img/mavcraft/settings/video-source.webp)

Tippen oder fügen Sie die Adresse Ihres Streams ein und klicken Sie auf **Anzeigen**. **Zustand** zeigt Ihnen, was gerade passiert.

Wenn Sie die Adresse nicht kennen, nutzen Sie **Videoquellen suchen** im nächsten Abschnitt.

```text
udp://0.0.0.0:5600                        H.264 oder H.265 über RTP, an Port 5600 auf diesem Computer gesendet
udp://239.255.0.1:5600                    dasselbe, aus einer Multicast-Gruppe
rtsp://192.168.1.20:8554/main             eine RTSP-Kamera oder ein RTSP-Server
rtsp://user:password@192.168.1.20/stream  eine RTSP-Kamera mit Anmeldung
http://192.168.1.20:8080/video            MJPEG in einer Webseite
```

Eine Drohne mit UAVcast-Pro über eine [Direktverbindung](https://docs.uavmatrix.com/de/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) braucht keine Adresse. Ihr Video startet von selbst.

## Quellen

![Der Bereich Quellen: Noch keine Videoquelle gefunden, ein Button Videoquellen suchen, ein Button USB-Aufnahmegeräte und Video automatisch starten eingeschaltet](https://docs.uavmatrix.com/de/img/mavcraft/settings/video-sources.webp)

- **Videoquellen suchen** sucht Streams im Netzwerk und listet sie auf. Klicken Sie auf einen, um ihn anzuzeigen, oder fügen Sie ihn als weiteren Stream hinzu.
- **USB-Aufnahmegeräte** listet Webcams und HDMI-Aufnahmesticks auf diesem Computer auf, zum Beispiel einen Empfänger für analoge oder digitale Brillen.
- **Video automatisch starten** zeigt den ersten Stream, den es findet: auf UDP 5600 bis 5602, über RTSP am Fahrzeug oder angekündigt von der Kamera des Fahrzeugs.

## Anzeige

![Der Bereich Anzeige: HUD-Überlagerung Vollständig, Aktives Fahrzeug verfolgen an, Höchstens gleichzeitige Streams 6, Hauptansicht Karte, Seitenverhältnis Auto und die Lautstärke des Videotons](https://docs.uavmatrix.com/de/img/mavcraft/settings/video-display.webp)

- **HUD-Überlagerung:** die Anzeigen über dem Video. Wählen Sie **Vollständig**, **Minimal** oder **Aus**.
- **Aktives Fahrzeug verfolgen:** wenn Sie zu einem anderen Fahrzeug wechseln, wechselt das Video zu dessen Kamera.
- **Höchstens gleichzeitige Streams:** wie viele Videofenster gleichzeitig laufen können. Senken Sie den Wert auf einem langsamen Computer.
- **Hauptansicht:** ob die Karte oder das Video das Fenster füllt. Doppelklicken Sie auf das kleine Bild, um beide zu tauschen.
- **Seitenverhältnis:** lassen Sie es auf **Auto**, außer das Bild wirkt verzerrt.
- **Lautstärke des Videotons:** schalten Sie den Ton eines Videos mit dem Lautsprecher-Button auf diesem Video ein.

## Dekodierung

![Der Bereich Dekodierung: Videodecoder Automatisch, und Modus niedrige Latenz an](https://docs.uavmatrix.com/de/img/mavcraft/settings/video-decoding.webp)

- **Videodecoder:** **Automatisch** nutzt die Grafikkarte, wenn sie das kann, und sonst die Software. Wählen Sie einen anderen nur, wenn das Bild kaputt ist oder hängt.
- **Modus niedrige Latenz:** überspringt verspätete Bilder für die kürzeste Verzögerung. Schalten Sie ihn aus für ein flüssigeres Bild mit etwas mehr Verzögerung, zum Beispiel wenn Sie nur zusehen oder aufnehmen.

## Lokaler Videospeicher

![Der Bereich Lokaler Videospeicher: Aufnahmedateiformat MP4, Gespeicherte Aufnahmen automatisch löschen aus und Max. Speicherbelegung 20 GB](https://docs.uavmatrix.com/de/img/mavcraft/settings/video-storage.webp)

- **Aufnahmedateiformat:** MP4 läuft überall und lässt sich mit Flugprotokollen wiedergeben. MKV behält, was aufgenommen wurde, wenn die App oder der Computer mitten in der Aufnahme stoppt. H.265-Streams werden immer als MKV gespeichert.
- **Gespeicherte Aufnahmen automatisch löschen:** Wenn das eingeschaltet ist, löscht eine neue Aufnahme die ältesten, sobald der Ordner größer ist als **Max. Speicherbelegung**.

Starten Sie eine Aufnahme über das Rechtsklick-Menü des Videos.

Das Video ist aus, bis Sie es starten. Die [Demo](https://docs.uavmatrix.com/de/mavcraft/connections/#demo) zeigt eine simulierte Kamera.

Source: https://docs.uavmatrix.com/de/mavcraft/settings/video/
