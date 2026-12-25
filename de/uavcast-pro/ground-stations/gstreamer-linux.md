# GStreamer unter Linux

> Installieren Sie GStreamer unter Ubuntu, Debian oder Fedora und spielen Sie UAVcast-Pro-H.264-Drohnenvideo und Opus-Audio mit gst-launch-1.0 ab, mit zweiter Kamera, niedriger Latenz und ufw.

GStreamer spielt den Videostream von UAVcast-Pro mit einem einzigen Befehl in einem Fenster ab. Nutzen Sie es, um den Videoweg zu testen, eine zweite Kamera anzusehen oder den Ton zu hören. Es läuft auf jedem Linux-Desktop, auch auf einem Raspberry Pi, der als Bodenstation dient.

## Bevor Sie beginnen

Fügen Sie auf der Drohne unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) ein Ziel mit der IP-Adresse dieses Computers hinzu (`ip -4 addr`; über 4G die VPN-Adresse) und schalten Sie **Video aktivieren** ein.

## GStreamer installieren

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` stellt den H.264-Decoder (`avdec_h264`) bereit. Ohne ihn schlägt der Befehl unten fehl.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Die eigenen Repositories von Fedora lassen aus Patentgründen den größten Teil der H.264-Unterstützung weg. `avdec_h264` kann deshalb danach trotzdem fehlen. Schlägt die Prüfung unten fehl, aktivieren Sie [RPM Fusion](https://rpmfusion.org/) und folgen Sie dessen Multimedia-Anleitung, um die vollständigen Codec-Bibliotheken zu erhalten.

Prüfen Sie, ob der H.264-Decoder vorhanden ist:

```bash
gst-inspect-1.0 avdec_h264
```

Es gibt die Details des Elements aus. *No such element or plugin* bedeutet, dass der Decoder fehlt.

## Video abspielen

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ein Fenster öffnet sich, sobald das erste Keyframe ankommt. Drücken Sie **Strg+C**, um zu beenden.

> **Das sollten Sie sehen**
>
> 1. Das Terminal gibt `Setting pipeline to PLAYING ...` aus und wartet auf Video.
> 2. Sobald die ersten Pakete ankommen, gibt `-v` Zeilen mit `caps = application/x-rtp` aus.
> 3. Ein Videofenster öffnet sich mit dem Kamerabild.
>
> Bleibt es nach Schritt 1 stehen, kommt kein Video bei diesem Computer an: siehe die Tabelle zur Fehlerbehebung unten.

- **Kamera 2** bei [Dual-Stream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/): Starten Sie den Befehl erneut mit `port=5601`.
- **Niedrige Latenz** bei guter Verbindung: Ersetzen Sie `rtpjitterbuffer` durch `rtpjitterbuffer latency=0`. Bei 4G behalten Sie den Standard bei.

## Audio hören

Wenn **Audio an Bodenstationen senden** eingeschaltet ist, kommt der Ton auf Videoport + 2 an:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ist das **Format** des Audios auf [AAC](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac) eingestellt:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Firewall

Die meisten Desktop-Distributionen blockieren eingehendes UDP nicht. Ist `ufw` aktiv:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Fehlerbehebung

| Meldung oder Symptom | Abhilfe |
| --- | --- |
| *no element "avdec_h264"* | Installieren Sie `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Installieren Sie `gstreamer1.0-plugins-good`. |
| Läuft, aber kein Fenster | Es kommt nichts an. Prüfen Sie die Ziel-IP auf der Drohne, **Video aktivieren** und die Firewall. `sudo tcpdump -ni any udp port 5600` zeigt, ob Pakete den Computer erreichen. |
| Bind-Fehler beim Start | Ein anderes Programm (QGroundControl, ein weiterer GStreamer) lauscht auf dem Port. Schließen Sie es. |
| Fenster öffnet sich, Bild verschmiert grau | Paketverlust. Senken Sie die Bitrate auf der Drohne und stellen Sie **Wiederherstellungsrate des Streams** auf 15–30 Bilder. |

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-linux/
