# Kamera nicht erkannt

> UAVcast-Pro zeigt Keine Kameras verfügbar? Prüfen Sie das CSI-Flachbandkabel, rpicam-hello, die Kameraunterstützung unter Ubuntu und v4l2-ctl für USB-Kameras.

**Kamera → Kameraeinstellungen** zeigt unter **Kamera auswählen** **Keine Kameras verfügbar**, die gesuchte Kamera fehlt in der Liste, oder die **Aktionsprotokolle** melden *No camera detected*.

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Eine Raspberry-Pi-CSI-Kamera (Flachbandkabel) fehlt | Kabel, Steckverbinder oder die Kamerasoftware | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/#check-1) |
| CSI-Kamera unter Ubuntu | Ubuntu hat standardmäßig keine Raspberry-Pi-Kamerasoftware | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/#check-2) |
| Eine USB-Kamera fehlt | Linux erkennt sie nicht, oder sie ist kein Videoaufnahmegerät | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/#check-3) |
| Kamera wird angezeigt, aber das Video startet nie | Nicht unterstützte Auflösung, oder ein anderes Programm belegt die Kamera | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/#check-4) |

## Prüfung 1: Raspberry-Pi-CSI-Kamera

1. Schalten Sie den Pi aus. Stecken Sie das Flachbandkabel an beiden Enden neu ein, mit den Kontakten in der richtigen Richtung, und schließen Sie die Verriegelungen des Steckers. Ein Pi 5 und ein Pi Zero 2 W brauchen das schmalere 22-polige Kabel.

2. Starten Sie den Pi und führen Sie darauf diesen Befehl aus:

   ```bash
   rpicam-hello --list-cameras
   ```

   Auf älteren Raspberry-Pi-OS-Images heißt der Befehl `libcamera-hello --list-cameras`.

3. Wird die Kamera hier nicht aufgelistet, kann Linux sie nicht sehen. Probieren Sie ein anderes Kabel oder eine andere Kamera, bevor Sie an UAVcast-Pro etwas ändern.

4. Wird sie aufgelistet, starten Sie die Kamera auf der Kameraseite neu (**Neu starten**, oder **Stoppen** und dann **Starten**) und öffnen Sie **Kamera auswählen** erneut. Jede CSI-Kamera erscheint als eigener Eintrag, zum Beispiel *CSI Camera 0 - imx708 (libcamera)*.

> **Zwei CSI-Kameras**
>
> Bei zwei Kameras braucht der Kameratreiber mehr Speicher. Seit v6.2.2 erhöht der Installer den CMA-Speicher in `config.txt` bei Mehrkamera-Systemen automatisch. Starten Sie nach der Installation neu, wenn Sie die zweite Kamera später angeschlossen haben.

## Prüfung 2: CSI-Kamera unter Ubuntu oder Debian

UAVcast-Pro nutzt für CSI-Kameras `rpicam-vid`. Der Installer installiert `rpicam-apps` (oder `rpicam-apps-core`) auf Raspberry Pi OS und Debian. Unter Ubuntu ist der Raspberry-Pi-Kamerastack nicht als Paket verfügbar, und das Protokoll meldet *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Verwenden Sie Raspberry Pi OS 64-bit, wenn Sie eine CSI-Kamera brauchen, oder nutzen Sie unter Ubuntu eine USB-Kamera.

## Prüfung 3: USB-Kamera

1. Stecken Sie die Kamera direkt in den Begleitcomputer, nicht über einen Hub ohne eigene Stromversorgung.

2. Führen Sie aus:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Fehlt die Kamera, sieht Linux sie nicht. Prüfen Sie `lsusb` und probieren Sie einen anderen Port und ein anderes Kabel.

4. Wird sie aufgelistet, starten Sie die Kamera mit **Neu starten** auf der Kameraseite neu und öffnen Sie **Kamera auswählen** erneut.

Die meisten UVC-Webcams funktionieren, zum Beispiel Logitech C920 und C615. Kameras, die nur ein Format liefern, das der Encoder nicht verarbeiten kann, und Geräte, die keine Videoaufnahmegeräte sind (manche Capture-Karten), werden nicht aufgelistet.

## Prüfung 4: Wird aufgelistet, aber das Video startet nicht

- Meldet das Protokoll *Camera … does not support …x… - streaming at …x… instead*, wählen Sie unter **Auflösung** eine Auflösung, die die Kamera unterstützt.
- Schließen Sie alle anderen Programme, die die Kamera nutzen. Nur ein Programm kann sie gleichzeitig öffnen.
- Zeigt **Kamera aktivieren?** *Unzureichende Berechtigungen*, aktualisieren Sie auf v6.5.2 oder neuer. Dort ist das behoben.

## Immer noch nicht erkannt?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewähltem **Alle Logs**. Fügen Sie die Ausgabe von `rpicam-hello --list-cameras` oder `v4l2-ctl --list-devices` hinzu und schicken Sie alles an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Siehe auch: [Kameraeinstellungen](https://docs.uavmatrix.com/de/uavcast-pro/camera/) · [Unterstützte Hardware](https://docs.uavmatrix.com/de/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/
