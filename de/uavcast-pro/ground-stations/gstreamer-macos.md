# GStreamer unter macOS

> Installieren Sie GStreamer auf dem Mac mit Homebrew oder dem offiziellen Paket und spielen Sie UAVcast-Pro-H.264-Drohnenvideo und Opus-Audio mit gst-launch-1.0 ab, dazu die macOS-Firewall-Abfrage.

GStreamer spielt den Videostream von UAVcast-Pro aus dem Terminal in einem Fenster ab. Nutzen Sie es, um den Videoweg zu testen, eine zweite Kamera neben QGroundControl anzusehen oder den Ton zu hören. Es läuft auf Macs mit Apple-Chip und auf Intel-Macs.

## Bevor Sie beginnen

Fügen Sie auf der Drohne unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) ein Ziel mit der IP-Adresse dieses Mac hinzu (**Systemeinstellungen → Netzwerk**; über 4G die VPN-Adresse) und schalten Sie **Video aktivieren** ein.

## GStreamer installieren

**Homebrew**

```bash
brew install gstreamer
```

Die Homebrew-Formel enthält die Plugin-Sets base, good, bad, ugly und libav, daher ist `avdec_h264` vorhanden.

**Offizielles Paket**

1. Laden Sie das macOS-**Runtime**-Paket von [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) herunter und installieren Sie es.

2. Fügen Sie es im Terminal zu Ihrem PATH hinzu:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Prüfen Sie die Installation mit `gst-launch-1.0 --version` und den H.264-Decoder mit `gst-inspect-1.0 avdec_h264` (es gibt die Details des Elements aus; *No such element or plugin* bedeutet, dass er fehlt).

## Video abspielen

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Beim ersten Mal fragt macOS, ob `gst-launch-1.0` eingehende Netzwerkverbindungen annehmen darf. Wählen Sie **Erlauben**. Ein Fenster öffnet sich, sobald das erste Keyframe ankommt. Drücken Sie **Ctrl+C** im Terminal, um zu beenden.

> **Das sollten Sie sehen**
>
> 1. Das Terminal gibt `Setting pipeline to PLAYING ...` aus und wartet auf Video.
> 2. Sobald die ersten Pakete ankommen, gibt `-v` Zeilen mit `caps = application/x-rtp` aus.
> 3. Ein Videofenster öffnet sich mit dem Kamerabild.
>
> Bleibt es nach Schritt 1 stehen, kommt kein Video bei diesem Computer an: siehe die Tabelle zur Fehlerbehebung unten.

- **Kamera 2** bei [Dual-Stream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/): Starten Sie den Befehl erneut mit `port=5601`.
- **Niedrige Latenz** bei guter Verbindung: Ersetzen Sie `rtpjitterbuffer` durch `rtpjitterbuffer latency=0`.
- Erscheint kein Fenster, obwohl Pakete ankommen, ersetzen Sie `autovideosink` durch `osxvideosink`.

## Audio hören

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ist das **Format** des Audios auf [AAC](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac) eingestellt:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Für Audio müssen **Audio** und **Audio an Bodenstationen senden** auf der Seite **Kamera** der Drohne eingeschaltet sein.

## Fehlerbehebung

| Meldung oder Symptom | Abhilfe |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: Führen Sie `brew doctor` aus. Offizielles Paket: Fügen Sie den `bin`-Ordner des Frameworks wie oben gezeigt zum PATH hinzu. |
| *no element "avdec_h264"* | Das libav-Plugin fehlt. Installieren Sie es mit Homebrew neu oder installieren Sie das vollständige offizielle Runtime-Paket. |
| Läuft, aber kein Fenster | Es kommt nichts an. Prüfen Sie die Ziel-IP, **Video aktivieren** und ob Sie eingehende Verbindungen erlaubt haben (**Systemeinstellungen → Netzwerk → Firewall → Optionen**). |
| Bind-Fehler beim Start | QGroundControl oder ein anderes GStreamer nutzt den Port bereits. Schließen Sie es. |

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-macos/
