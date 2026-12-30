# GStreamer unter Windows

> Installieren Sie GStreamer unter Windows (MSVC 64-bit, Complete), fügen Sie es zum PATH hinzu und spielen Sie UAVcast-Pro-H.264-Video und Opus-Audio mit gst-launch-1.0 in PowerShell oder cmd ab. Mit Firewall und Abhilfen.

GStreamer spielt den Videostream von UAVcast-Pro in einem eigenen Fenster ab, ohne Bodenstationsprogramm. Nutzen Sie es, um zu prüfen, ob Video den PC erreicht, eine zweite Kamera neben Mission Planner oder QGroundControl anzusehen oder die Tonspur zu hören. Die Einrichtung dauert etwa fünf Minuten.

## Bevor Sie beginnen

Fügen Sie auf der Drohne unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) ein Ziel mit der IP-Adresse dieses PCs hinzu (`ipconfig` zeigt sie an; über 4G die VPN-Adresse) und schalten Sie **Video aktivieren** ein.

## Schritt 1: GStreamer installieren

1. Öffnen Sie [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) und laden Sie das Windows-**Runtime**-Installationsprogramm für **MSVC 64-bit** herunter (nicht das Entwicklungs-Installationsprogramm und nicht MinGW).
2. Starten Sie es und wählen Sie **Complete**, wenn nach dem Installationstyp gefragt wird.
3. Notieren Sie sich den Installationsordner. Neuere Installationsprogramme verwenden `C:\Program Files\gstreamer\1.0\msvc_x86_64`, ältere `C:\gstreamer\1.0\msvc_x86_64`.

> **Wählen Sie Complete, nicht Typical**
>
> Bei der Installation mit Typical fehlt der H.264-Decoder (`avdec_h264`). Der Befehl unten schlägt dann mit *no element "avdec_h264"* fehl. Starten Sie das Installationsprogramm erneut und wählen Sie **Complete**.

## Schritt 2: GStreamer zum PATH hinzufügen

Damit Sie `gst-launch-1.0` aus jedem Ordner starten können, fügen Sie den `bin`-Ordner zu Ihrem Benutzer-PATH hinzu. In PowerShell (dafür sind keine Administratorrechte nötig) mit Ihrem Installationsordner:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Schließen Sie das Terminal und öffnen Sie es wieder. Prüfen Sie dann:

```powershell
gst-launch-1.0 --version
```

Oder nutzen Sie die Windows-Einstellungen: Suchen Sie nach **Umgebungsvariablen für Ihr Konto bearbeiten**, wählen Sie **Path** → **Bearbeiten** → **Neu** und fügen Sie den `bin`-Ordner ein.

## Schritt 3: Video abspielen

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Lassen Sie die einfachen Anführungszeichen um `caps=…` stehen: Ohne sie teilt PowerShell den Wert an den Kommas auf.

**Eingabeaufforderung (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ein Fenster öffnet sich, sobald das erste Keyframe ankommt. Schließen Sie es oder drücken Sie **Ctrl+C** im Terminal, um zu beenden.

> **Das sollten Sie sehen**
>
> 1. Das Terminal gibt `Setting pipeline to PLAYING ...` aus und wartet auf Video.
> 2. Sobald die ersten Pakete ankommen, gibt `-v` Zeilen mit `caps = application/x-rtp` aus.
> 3. Ein Videofenster öffnet sich mit dem Kamerabild.
>
> Bleibt es nach Schritt 1 stehen, kommt kein Video bei diesem Computer an: siehe die Tabelle zur Fehlerbehebung unten.

Für Kamera 2 bei [Dual-Stream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/) starten Sie denselben Befehl in einem zweiten Terminal mit `port=5601`.

### Variante mit niedriger Latenz

Bei guter Verbindung verringern Sie die Verzögerung des Jitter-Buffers:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Bei 4G behalten Sie den Standard-Jitter-Buffer bei (der erste Befehl); er verbirgt verspätete Pakete.

### Verknüpfung per Doppelklick

Speichern Sie dies als `uavcast-video.cmd` auf dem Desktop und doppelklicken Sie darauf:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Liegt GStreamer nicht im PATH, fügen Sie `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` als zweite Zeile hinzu.

## Audio hören

Schalten Sie auf der Seite **Kamera** der Drohne **Audio** und **Audio an Bodenstationen senden** ein. Der Ton kommt auf Videoport + 2 an:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ist das **Format** des Audios auf [AAC](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/#aac) eingestellt:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Durch die Firewall erlauben

Beim ersten Start von `gst-launch-1.0` fragt Windows, ob es erlaubt werden soll. Haken Sie **Privat** und **Öffentlich** an (VPN-Adapter sind oft als Öffentlich eingestuft). Um stattdessen die Ports für ein beliebiges Programm zu öffnen, verwenden Sie eine PowerShell als Administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Fehlerbehebung

| Meldung oder Symptom | Abhilfe |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer liegt nicht im PATH. Führen Sie Schritt 2 aus und öffnen Sie ein neues Terminal oder starten Sie es aus dem `bin`-Ordner. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Installation mit Typical. Installieren Sie mit **Complete** neu. |
| *no element "rtph264depay"* oder *"udpsrc"* | Gleiche Ursache: Die Plugin-Sets wurden nicht installiert. Installieren Sie mit **Complete** neu. |
| Läuft, aber kein Fenster öffnet sich | Es kommt nichts an. Prüfen Sie die Ziel-IP auf der Drohne (über 4G die VPN-IP), **Video aktivieren**, die Kamera und die Firewall. Mit `-v` erscheint eine Zeile mit `caps = application/x-rtp`, sobald Pakete ankommen. |
| *Could not get/set settings from/on resource* oder Bind-Fehler | Ein anderes Programm (Mission Planner, QGroundControl, ein zweites GStreamer) lauscht bereits auf diesem Port. Schließen Sie es. |
| Bild verschmiert grau oder friert ein | Paketverlust. Senken Sie die Bitrate auf der Drohne und stellen Sie **Wiederherstellungsrate des Streams** auf 15–30 Bilder. |
| *erroneous pipeline: could not parse caps* in PowerShell | Die Anführungszeichen um `caps=…` fehlen oder es sind doppelte Anführungszeichen mit Leerzeichen. Verwenden Sie den PowerShell-Befehl genau wie gezeigt. |

Linux oder Mac? Siehe [GStreamer unter Linux](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-linux/) oder [GStreamer unter macOS](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/
