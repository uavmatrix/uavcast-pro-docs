# Zwei Kameras: RC-Umschaltung und Doppelstream

> Zwei Kameras an UAVcast-Pro anschließen und per RC-Sender umschalten oder beide gleichzeitig an QGroundControl oder Mission Planner auf getrennten UDP-Ports streamen.

UAVcast-Pro unterstützt zwei Kameras, zum Beispiel eine nach vorn gerichtete FPV-Kamera und eine nach unten gerichtete Gimbal-Kamera. Sie können sie auf zwei Arten nutzen:

- **Umschalten**: ein Stream, und Sie wählen, welche Kamera ihn speist, über die Weboberfläche oder über einen RC-Kanal an Ihrem Sender. Nutzt die Bandbreite und CPU eines Streams.
- **Doppelstream**: Beide Kameras streamen gleichzeitig, jede an einen eigenen UDP-Port, jede mit eigener Auflösung, FPS und Bitrate. Nutzt die doppelte Bandbreite und CPU.

Unterstützte Kombinationen: CSI + USB, zwei USB-Kameras oder zwei CSI-Kameras auf Boards mit zwei Kameraanschlüssen (Raspberry Pi 5, Trägerplatinen für Compute Module).

## Zweite Kamera hinzufügen

1. Gehen Sie zu **Kamera → Kameraeinstellungen**. Achten Sie darauf, dass **CAM 1** eine Kamera hat.
2. Wählen Sie neben CAM 1 **Kamera hinzufügen** und wählen Sie die zweite Kamera. Sie erscheint im Slot **CAM 2**.
3. Klicken Sie auf einen Slot, um diese Kamera zur aktiven zu machen (*Zum Wechseln auf Kamera 2 klicken*).

Im Umschaltmodus nutzen beide Kameras die Auflösung und Bildrate von Kamera 1 (*Auflösung und FPS von Kamera 1 werden verwendet*). Unterstützt Kamera 2 diese Größe nicht, nutzt sie ihre eigene native Auflösung und wird skaliert. Ausnahme: Sie schalten bei einer Kamera, die das unterstützt, **Auflösung von Kamera 1 übernehmen** ein.

## Mit dem RC-Sender umschalten

**RC-Kanal-Umschaltung** erscheint, wenn zwei Kameras eingestellt sind und der Doppelstream aus ist.

1. Weisen Sie an Ihrem Sender einem freien Kanal einen Zweipositionsschalter zu, zum Beispiel Kanal 7. Prüfen Sie in Mission Planner oder unter **Flugkarte → Funk**, dass sich der Kanal zwischen etwa 1000 und 2000 µs bewegt.
2. Wählen Sie unter **RC-Kanal-Umschaltung** die Option **RC-Kanal-Kamerawechsel aktivieren**.
3. Wählen Sie den **RC-Kanal**.
4. Betätigen Sie den Schalter und beobachten Sie **Aktueller PWM**. Unter 1500 wählt er Kamera 1, über 1500 Kamera 2.

![Kamera-Bedienfeld mit belegtem CAM 1 und einem leeren Slot Kamera hinzufügen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Die Kamera-Slots: CAM 1 belegt und Kamera hinzufügen für die zweite Kamera. RC-Kanal-Umschaltung erscheint, sobald beide Slots belegt und der Doppelstream aus ist.*

Solange die RC-Umschaltung an ist, bewirkt ein Klick auf einen Kamera-Slot nichts: Der Sender hat die Kontrolle. Schalten Sie die RC-Umschaltung aus, um Kameras von Hand zu wählen.

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **RC-Kanal-Kamerawechsel aktivieren** | Aus | Ein, Aus |  |
| **RC-Kanal** | Kanal 7 | Kanal 1–18 | Wird vom RC-Eingang des Flugcontrollers gelesen. |
| Schaltpunkt | 1500 µs | fest | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |

## Beide Kameras gleichzeitig streamen (Doppelstream)

1. Stellen Sie zwei Kameras ein und schalten Sie auf der Kameraseite den **Doppelstream** ein. Das Abzeichen zeigt **Beide live**.
2. Stellen Sie unter **Einstellungen pro Kamera** Auflösung, FPS und Bitrate für jede Kamera ein.
3. Bei den [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) hat jedes Ziel jetzt **Videoport (Kamera 2)**. Lassen Sie es leer, um **Videoport** + 1 (`5601`) zu nutzen, oder geben Sie einen anderen Port ein. Bei mehreren Zielen auf einem Computer legen Sie deren Videoports 3 auseinander (`5600`, `5603` …), damit Kamera 2 und Audio nicht auf den Port eines anderen Ziels treffen.
4. Richten Sie auf der Bodenstation einen zweiten Videoempfänger für diesen Port ein.

Kamera 1 geht an den **Videoport** jeder Bodenstation (Standard `5600`), Kamera 2 an **Videoport (Kamera 2)** (Standard `5601`).

QGroundControl zeigt jeweils nur einen Videostream. Um Kamera 2 zu sehen, starten Sie einen zweiten Empfänger, zum Beispiel eine zweite QGroundControl-Instanz auf Port 5601, Mission Planner mit einer GStreamer-Quelle auf 5601 oder GStreamer direkt:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **CPU und Verbindung im Blick behalten**
>
> Zwei Streams verdoppeln die Kodierlast und die Bandbreite. Behalten Sie die **Systemlast** im Blick (*CPU ist nahe am Limit. Verringern Sie Auflösung/Bitrate eines Streams oder schalten Sie den zweiten Stream aus.*). Halten Sie die Gesamtbitrate deutlich unter Ihrem Mobilfunk-Uplink. Eine übliche Aufteilung ist 1280x720 mit 1500 kbps für die Hauptkamera und 854x480 mit 600 kbps für die zweite.

Die Flugkarte zeigt pro aktivem Stream ein Videofenster. Aufnahmen können beide Kameras enthalten: Siehe **Kamera 2 aufnehmen** unter [Aufnahmen](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/).

## Fehlerbehebung

- **Zweite Kamera fehlt in der Liste**: Zwei CSI-Kameras brauchen ein Board mit zwei Kameraanschlüssen. Starten Sie auf einem Raspberry Pi nach der Installation von UAVcast-Pro neu. Der Installer vergrößert den Speicherpool für Kameras (CMA), damit zwei Kameras gleichzeitig laufen können.
- **Bild von Kamera 2 gestreckt**: Im Umschaltmodus wird Kamera 2 auf die Auflösung von Kamera 1 skaliert. Nutzen Sie Kameras mit gleichem Seitenverhältnis oder schalten Sie **Auflösung von Kamera 1 übernehmen** ein.
- **Schalter tut nichts**: Prüfen Sie **Aktueller PWM**. *Kein Signal* bedeutet, dass der Flugcontroller auf diesem Kanal keinen RC-Eingang meldet.

Source: https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/
