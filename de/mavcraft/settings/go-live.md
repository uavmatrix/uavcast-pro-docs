# Livestream starten

> Wo Sie Ihren YouTube-Streamschlüssel finden, wo Sie ihn in MavCraft GCS eintragen und wie Sie mit dem HUD über dem Video live gehen. Außerdem Twitch, Facebook, jeder RTMP-Server und SRT.

**Livestream starten** sendet das Video der Drohne mit dem darübergelegten HUD direkt aus MavCraft zu YouTube, Twitch, Facebook, Ihrem eigenen Server oder einem Übertragungsempfänger. Sie brauchen dafür kein OBS und kein anderes Programm.

Öffnen Sie den Reiter **Video** am rechten Rand und öffnen Sie den Bereich **Livestream starten**.

## Zu YouTube streamen

Sie brauchen eine Sache von YouTube: Ihren **Streamschlüssel**. Er sagt YouTube, zu welchem Kanal das Video gehört.

### 1. Streamschlüssel kopieren

*Abbildung von YouTube Studio: 1 die Schaltfläche Create oben rechts mit Go live in ihrem Menü, 2 Stream im Menü links, 3 das Feld Stream key mit einer Schaltfläche Copy daneben.*

*Abbildung Wo der Streamschlüssel in YouTube Studio steht.*

1. Klicken Sie in MavCraft im Bereich Livestream starten auf **YouTube Studio öffnen** und melden Sie sich bei Ihrem Kanal an.
2. Klicken Sie oben rechts auf **Erstellen** und dann auf **Livestream starten**.
3. Klicken Sie im linken Menü auf **Stream**. Klicken Sie beim ersten Mal auf **Stream erstellen** und geben Sie ihm einen Titel.
4. Klicken Sie neben **Streamschlüssel** auf **Kopieren**.

Die Stream-URL auf dieser Seite brauchen Sie nicht. MavCraft kennt die Adresse von YouTube bereits und sendet das Video verschlüsselt.

> **Zum ersten Mal auf diesem Kanal?**
>
> YouTube kann **bis zu 24 Stunden** brauchen, um Livestreaming einzuschalten, und der Kanal muss bestätigt sein. Erledigen Sie das am Tag vor dem Einsatz. Siehe [Erste Schritte mit Livestreaming](https://support.google.com/youtube/answer/2474026) in der YouTube-Hilfe.

### 2. In MavCraft eintragen und live gehen

![Der Bereich Livestream starten mit fünf nummerierten Markierungen: Übertragen an auf YouTube gestellt, das Feld Streamschlüssel mit Punkten gefüllt, Senden auf Video + HUD, die Bitrate und der orangefarbene Button Livestream starten](https://docs.uavmatrix.com/de/img/mavcraft/settings/golive-youtube.webp)

1. Stellen Sie **Übertragen an** auf **YouTube**.
2. Fügen Sie den Schlüssel in **Streamschlüssel** ein und drücken Sie die **Eingabetaste**. Er wird im Schlüsselbund dieses Computers gespeichert, Sie müssen das also nur einmal tun.
3. Wählen Sie bei **Senden**, was gesendet wird. **Video + HUD** ist der übliche Wert.
4. Lassen Sie Größe und Bitrate für den ersten Versuch unverändert. Siehe [Bildqualität](https://docs.uavmatrix.com/de/mavcraft/settings/go-live/#quality).
5. Klicken Sie auf **Livestream starten**.

### 3. Prüfen, ob Sie live sind

![Der untere Teil des Bereichs Livestream starten während der Übertragung: ein Button Streaming beenden und eine Zeile mit rotem Punkt, Live, 1280×720, 30 fps, 4,1 Mbit/s, GPU-Encoder, Ton an](https://docs.uavmatrix.com/de/img/mavcraft/settings/golive-live.webp)

Die Zeile unter dem Button zeigt **Live**, sobald YouTube das Video angenommen hat. Das dauert einige Sekunden.

Ein rotes **LIVE**-Chip mit der Sendezeit bleibt auf jeder Seite in der oberen Leiste, damit Sie nie vergessen, dass es läuft. Klicken Sie darauf, um zurück zu diesen Einstellungen zu gelangen.

![Das LIVE-Chip mit der Sendezeit in der oberen Leiste](data:image/webp;base64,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)

YouTube Studio zeigt das Bild einige Sekunden später. Wenn **Automatischer Start** für Ihren Stream aus ist, drücken Sie zusätzlich in YouTube Studio auf **Livestream starten**.

Klicken Sie in MavCraft auf **Streaming beenden**, wenn Sie fertig sind.

> **Zuerst privat testen**
>
> Stellen Sie den Stream vor einem Test in YouTube Studio auf **Privat** oder **Nicht gelistet**. Zuschauer sehen alles, was das HUD zeigt.

> **Halten Sie den Streamschlüssel geheim**
>
> Wer Ihren Schlüssel hat, kann auf Ihren Kanal streamen. MavCraft zeigt einen gespeicherten Schlüssel nie an, und er wird nie in Einstellungsdateien oder Protokolle geschrieben. Wenn ein Schlüssel durchgesickert ist, etwa in einem Screenshot, klicken Sie in YouTube Studio daneben auf **Zurücksetzen** und fügen Sie den neuen in MavCraft ein.

## Twitch, Facebook und andere RTMP-Server

![Der Bereich Livestream starten mit Übertragen an auf RTMP, einer Server-Adresse, die mit rtmps://live.example.com/app beginnt, und einem als Punkte angezeigten Streamschlüssel](https://docs.uavmatrix.com/de/img/mavcraft/settings/golive-rtmp.webp)

1. Stellen Sie **Übertragen an** auf **RTMP**.
2. Tragen Sie bei **Server** die Adresse aus der Tabelle unten ein.
3. Fügen Sie den **Streamschlüssel** ein und drücken Sie die **Eingabetaste**.
4. Klicken Sie auf **Livestream starten**.

Wenn Sie eine lange Adresse mit dem Schlüssel am Ende erhalten haben, fügen Sie alles in **Server** ein. MavCraft verschiebt den Schlüssel in sein eigenes Feld.

| Dienst | Server | Wo Sie den Schlüssel finden |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator-Dashboard › Einstellungen › Stream, **Primärer Streamschlüssel** |
| Facebook | Die **Server-URL**, die neben dem Schlüssel steht | Live Producer › Streaming-Software |
| Vimeo, Wowza und andere | Die RTMP- oder RTMPS-Adresse in den Einstellungen des Events | Dieselbe Seite |
| Ihr eigener MediaMTX- oder nginx-rtmp-Server | `rtmp://192.168.1.10/live` | Ein Name Ihrer Wahl, zum Beispiel `drone` |

Wählen Sie eine Adresse, die mit `rtmps://` beginnt, wenn der Dienst eine anbietet. Das Video wird dann auf dem Weg verschlüsselt.

## SRT für eine Einsatzzentrale oder einen Sender

SRT sendet verlorene Videodaten erneut, daher kommt es mit einem schwachen Netzwerk besser zurecht als RTMP. Nutzen Sie es, wenn der Empfänger es verlangt.

![Der Bereich Livestream starten mit Übertragen an auf SRT: Server 203.0.113.5:9000, Stream-ID und Passphrase als Punkte, und eine Latenz von 200 ms](https://docs.uavmatrix.com/de/img/mavcraft/settings/golive-srt.webp)

1. Stellen Sie **Übertragen an** auf **SRT**.
2. Tragen Sie bei **Server** Host und Port des Empfängers ein, zum Beispiel `203.0.113.5:9000`.
3. Füllen Sie **Stream-ID** und **Passphrase** aus, wenn Sie sie erhalten haben. Eine Passphrase hat 10 bis 79 Zeichen und verschlüsselt den Stream.
4. Stellen Sie die **Latenz** ein. Nehmen Sie etwa das Vierfache der Hin- und Rückzeit zum Empfänger, bei einem schwachen Netzwerk mehr. 200 ms ist ein guter Anfang.
5. Klicken Sie auf **Livestream starten**.

Sie können auch eine komplette SRT-Adresse in **Server** einfügen. MavCraft füllt daraus die anderen Felder aus:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Um mit [MediaMTX](https://mediamtx.org/) in Ihrem eigenen Netzwerk zu testen, verwenden Sie den Server `192.168.1.10:8890` und die Stream-ID `publish:drone`. Öffnen Sie dann `http://192.168.1.10:8888/drone` in einem Browser, um zuzusehen.

## Bildqualität

| Ihre Internetverbindung | Größe | Bildrate | Bitrate |
| --- | --- | --- | --- |
| Schwaches 4G, etwa 3 Mbit/s Upload | 480p | 25 | 1500 kbit/s |
| Normales 4G oder 5G, 6 Mbit/s Upload oder mehr | 720p | 30 | 4000 kbit/s (der Standard) |
| Schnell, 12 Mbit/s Upload oder mehr | 1080p | 30 | 8000 kbit/s |

Das sind gute Ausgangswerte. Ihre Upload-Geschwindigkeit sollte etwa das Anderthalbfache der Bitrate betragen, weil eine Verbindung nie gleichmäßig ist. YouTube hat eine eigene Liste mit [empfohlenen Bitraten](https://support.google.com/youtube/answer/2853702).

- **Senden:** **Video + HUD** zeichnet die Anzeigen auf das Video. **Nur HUD** sendet die Anzeigen ohne Kamerabild. **Nur Video** gibt den eigenen Stream der Kamera unverändert weiter, was fast keine Rechenleistung braucht.
- **HUD:** **Vollständig** oder **Minimal** für die Anzeigen im Stream. Das ändert Ihren eigenen Bildschirm nicht.
- **Ton:** sendet den Ton des Hauptvideos, auch wenn Ihre eigenen Lautsprecher aus sind. Sie können ihn auch während des Livestreams umschalten.

Die übrigen Einstellungen sind während des Livestreams gesperrt. Beenden Sie den Stream, um sie zu ändern.

## Wenn es nicht funktioniert

| Meldung | Was zu tun ist |
| --- | --- |
| **Warte auf Video** | Das Hauptvideo läuft noch nicht. Starten Sie es unter [Video › Quelle](https://docs.uavmatrix.com/de/mavcraft/settings/video/#source). |
| **Der Server hat den Stream abgelehnt. Prüfen Sie den Streamschlüssel** | Kopieren Sie den Schlüssel erneut. Achten Sie darauf, dass es der Schlüssel für diesen Kanal ist und dass er nicht zurückgesetzt wurde. |
| **Der Server schließt die Verbindung immer wieder** | Der Schlüssel ist falsch, oder Livestreaming ist für den Kanal noch nicht eingeschaltet. |
| **Der Name des Servers wurde nicht gefunden** oder **Der Server ist nicht erreichbar** | Prüfen Sie die Serveradresse und die Internetverbindung dieses Computers. Manche Firmennetzwerke blockieren Port 1935 (RTMP). Probieren Sie eine `rtmps://`-Adresse. |
| **Die Internetverbindung kommt nicht mehr hinterher** | Senken Sie die **Bitrate**, dann die **Größe**. |
| **Dieser Computer schafft den Stream nicht schnell genug** | Senken Sie die **Größe** oder die **Bildrate** oder verwenden Sie **Nur Video**. |
| **Der Empfänger antwortet nicht** (SRT) | Prüfen Sie die Adresse und ob der Empfänger läuft und auf diesem UDP-Port hört. |
| **Falsche Passphrase, oder nur eine Seite verwendet eine** (SRT) | Geben Sie auf beiden Seiten dieselbe Passphrase ein oder lassen Sie sie auf beiden Seiten leer. |
| **Verbindung wird neu aufgebaut** | Die Verbindung ist abgebrochen. MavCraft versucht es selbstständig weiter. |

Wenn Sie die [Demo](https://docs.uavmatrix.com/de/mavcraft/connections/#demo) streamen, wird das HUD mit **DEMO** gekennzeichnet, damit niemand es für einen echten Flug hält.

Um das Bild stattdessen an ein Programm in Ihrem eigenen Netzwerk zu senden, siehe [HUD-Ausgabe](https://docs.uavmatrix.com/de/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/de/mavcraft/settings/go-live/
