# Ruckelndes, verzögertes oder graues Video über 4G

> Ruckeln, graue Schlieren und Verzögerung im UAVcast-Pro-Video über LTE oder VPN beheben: Bitrate, Auflösung, FPS und Wiederherstellungsrate passend zur Verbindung einstellen.

Das Bild kommt an, aber es ruckelt, friert ein, zeigt graue Blöcke oder läuft Sekunden hinterher. Fast immer verlangt der Stream mehr, als die Verbindung übertragen kann, oder der Encoder sendet zu selten Keyframes, um verlorene Pakete auszugleichen.

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Graue oder grüne Schlieren, die sich nach ein oder zwei Sekunden auflösen | Pakete verloren und zu wenige Keyframes zur Erholung | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/#check-2) |
| Über WLAN flüssig, über LTE ruckelt oder friert es ein | Bitrate höher als der Mobilfunk-Uplink überträgt | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/#check-1) |
| Ruckelt sogar im lokalen Netzwerk | CPU-Limit auf der Drohne, oder die Bodenstation kann nicht schnell genug dekodieren | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video hinkt der Drohne Sekunden hinterher | Sie sehen die Browser-Vorschau, oder die Bodenstation puffert | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/#check-4) |

## Prüfung 1: Bitrate und Auflösung senken

Ein Mobilfunk-Uplink ist viel langsamer als der Download und ändert sich, wenn die Drohne zwischen Funkzellen wechselt. Fangen Sie niedrig an und erhöhen Sie schrittweise.

1. Gehen Sie zu **Kamera → Kameraeinstellungen**.
2. Stellen Sie **Auflösung** auf 1280×720 oder niedriger ein.
3. Stellen Sie **FPS auswählen** auf 15 oder 20.
4. Ziehen Sie den Regler **Bitrate:** auf etwa 1000–1500 kbps. `0` steht für automatisch.
5. Die Einstellungen werden beim Ändern gespeichert, und die Kamera übernimmt sie.
6. Fliegen oder fahren Sie die Strecke ab, die Ihnen wichtig ist. Hält das Bild, erhöhen Sie jeweils nur einen Wert.

![Karte Kameraeinstellungen mit Auflösung, FPS auswählen, Bitrate und Wiederherstellungsrate des Streams](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Kameraeinstellungen: Auflösung, FPS auswählen, Bitrate und Wiederherstellungsrate des Streams sind die Werte, die Sie an die Verbindung anpassen.*

> **Wie viel trägt die Verbindung?**
>
> **Dashboard → Netzwerkverkehr** zeigt die aktuelle TX-Rate pro Schnittstelle. Sitzt die Modem-Schnittstelle immer an derselben Obergrenze, egal welche Bitrate Sie einstellen, ist das die Kapazität Ihres Uplinks.

## Prüfung 2: Schnellere Wiederherstellungsrate einstellen

Graue Überlagerungen entstehen durch verlorene Pakete. Der Decoder kann das Bild erst beim nächsten Keyframe reparieren. **Wiederherstellungsrate des Streams** legt fest, wie oft Keyframes gesendet werden.

1. Suchen Sie unter **Kamera → Kameraeinstellungen** die **Wiederherstellungsrate des Streams**.
2. Ziehen Sie den Regler von **Auto** Richtung **Sehr schnell**: Je weniger Bilder zwischen den Keyframes liegen, desto schneller repariert sich das Bild, aber desto mehr Bandbreite braucht es. Richtung **Bandbreitensparmodus** spart Bandbreite, das Bild erholt sich aber langsam. Der Hinweis unter dem Regler (zum Beispiel *Für VPN/WLAN geeignet*) zeigt, wofür sich jede Position eignet.
3. Speichern Sie und vergleichen Sie. Ist die Verbindung sehr langsam, kombinieren Sie eine schnellere Wiederherstellungsrate mit einer niedrigeren Bitrate (Prüfung 1).

Bei **Auto** sendet UAVcast-Pro einen Keyframe pro Sekunde (einen alle *FPS*-Bilder, oder alle 30 Bilder, wenn FPS auf Auto steht).

## Prüfung 3: CPU-Last prüfen

UAVcast-Pro kodiert H.264 per Software. Auf einem Raspberry Pi Zero 2 W oder wenn zwei Kameras gleichzeitig streamen, kann die CPU an ihre Grenze stoßen.

1. Öffnen Sie **Kamera → Kameraeinstellungen** und schauen Sie auf die Karte **Systemlast**.
2. Steht dort **CPU ist nahe am Limit. Verringern Sie Auflösung oder Bitrate.**, tun Sie genau das.
3. Mit eingeschaltetem **Doppelstream** senken Sie Auflösung oder Bitrate eines Streams oder schalten den zweiten Stream aus.
4. Prüfen Sie im **Dashboard** unter **Stromversorgung**, ob **Gedrosselt (Hitze oder Strom)** steht. Eine gedrosselte CPU kodiert langsamer. Siehe [Unterspannung und Drosselung](https://docs.uavmatrix.com/de/troubleshooting/undervoltage-and-throttling/).

## Prüfung 4: Wissen, welchen Stream Sie sehen

Die **Live-Vorschau** im Browser und das Videofenster auf der Flugkarte laufen über den eingebauten Medienserver, der Verzögerung hinzufügt. Sie dienen der Einrichtung, nicht dem Fliegen. Der Stream zur Bodenstation läuft direkt über UDP und hat viel geringere Latenz.

Hinkt die Bodenstation selbst hinterher:

- Prüfen Sie in QGroundControl, ob der Low-Latency-Modus in den Videoeinstellungen aktiv ist.
- In GStreamer-Pipelines verwenden Sie `sync=false` am Video-Sink, wie im [Testbefehl](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-5).
- Über VPN sorgen Sie dafür, dass ZeroTier oder Tailscale die Drohne direkt erreichen und nicht über ein Relais. Tailscale zeigt das genutzte **Relais** auf der Seite **Virtuelles privates Netzwerk** an.

## Prüfung 5: Mobilfunksignal prüfen

Gehen Sie zu **Modem** und schauen Sie auf **Signalqualität** und **Technologie** unter **Modeminformationen**. Ein schwaches Signal oder ein Rückfall von LTE auf 3G schwächt den Uplink. Stellen Sie das Modem weg von Flugcontroller, Motorreglern (ESCs) und Stromkabeln, oder nutzen Sie ein Modem mit externen Antennen.

## Immer noch ruckelig?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) (**Kameraserver**, letzte 30 Minuten) und an **[support@uavmatrix.com](mailto:support@uavmatrix.com)** schicken, zusammen mit Ihrem Kameramodell, der Auflösung, FPS, Bitrate und der Art der Verbindung, mit der Sie fliegen.

Siehe auch: [Kameraeinstellungen](https://docs.uavmatrix.com/de/uavcast-pro/camera/) · [Mobilfunkmodem](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/
