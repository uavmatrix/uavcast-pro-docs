# Unterstützte Hardware

> Boards, Betriebssysteme, Flugcontroller, Kameras, LTE-Modems und RTK-Empfänger für UAVcast-Pro v6: Raspberry Pi, Jetson und andere arm64-Boards sowie x86-PCs.

UAVcast-Pro v6 läuft auf jedem 64-Bit-Linux-Rechner mit Raspberry Pi OS, Debian oder Ubuntu, auf **arm64** oder **amd64**. Arm64-Boards außer einem Raspberry Pi unterstützt UAVcast-Pro ab Version 6.5.3. Die Tabellen unten zeigen, was erkannt und getestet wird. Hinweise zu Stromversorgung, Verkabelung und Kauf finden Sie unter [Hardware-Anforderungen](https://docs.uavmatrix.com/de/get-started/hardware-requirements/).

## Begleitcomputer

| Board | Architektur | Serieller Port für TELEM | Hinweise |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO-UART (`uart0`) | Beste Videoleistung. Für dauerhafte Kodierung ist aktive Kühlung nötig. |
| Raspberry Pi 4 | arm64 | GPIO-UART | Empfohlene Allround-Wahl. |
| Raspberry Pi 3 | arm64 | GPIO-UART | Reicht für Telemetrie und eine Kamera bei moderaten Einstellungen. |
| Raspberry Pi Zero 2 W | arm64 | GPIO-UART | Funktioniert, ist aber langsam in der Installation und beim Video eingeschränkt. Eine Kamera, niedrige Auflösung. |
| Raspberry Pi Compute Module | arm64 | Abhängig vom Trägerboard | Unterstützung im Installationsprogramm ab v6.3.1 behoben. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` an der 40-poligen Stiftleiste | USB-Kameras. CSI-Kameras von Jetson verarbeitet der Kameraserver nicht. Sie brauchen eine selbst geschriebene **Eigene Pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, je nach Modell | USB-Kameras. Der UART muss unter Umständen im Device Tree aktiviert werden. |
| Banana Pi und andere arm64-Boards | arm64 | Je nach Modell | USB-Kameras. |
| x86-Mini-PC, Intel NUC, Laptop | amd64 | USB-Seriell-Adapter | USB-Kameras. |

> **Arm64-Boards ohne Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi und andere arm64-Boards, die kein Raspberry Pi sind, brauchen UAVcast-Pro 6.5.3 oder neuer. Ältere Installationsprogramme brechen auf ihnen mit *Device is not a Raspberry Pi* ab.

**Nur Raspberry Pi:** CSI-Kameras (rpicam/libcamera) brauchen einen Raspberry Pi. Auf einem Pi aktiviert das Installationsprogramm den UART und entfernt die serielle Konsole. Bei Pi 3/4/Zero 2 W deaktiviert es außerdem Bluetooth, damit der volle UART frei ist.

## Betriebssysteme

| Betriebssystem | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Empfohlen auf dem Raspberry Pi. Für CSI-Kameras nötig. |
| Debian (64-bit) | Unterstützt. |
| Ubuntu (64-bit), einschließlich Ubuntu für Raspberry Pi | Unterstützt. CSI-Kameras am Pi funktionieren unter Ubuntu nicht, weil der Kamerastack des Raspberry Pi dort nicht paketiert ist. USB-Kameras funktionieren. |
| Jedes 32-Bit-Betriebssystem | **Nicht unterstützt.** Das Installationsprogramm bricht mit *No installation candidate* ab. |

## Flugcontroller

UAVcast-Pro v6 arbeitet mit jedem MAVLink-Flugcontroller über USB oder einen TELEM-Port: ArduPilot (Copter, Plane, Rover, VTOL und weitere Fahrzeugtypen) und PX4, auf Boards der Pixhawk- und Cube-Familie, von Matek, Holybro, CUAV und anderen. Flugmodus-Namen und Modus-Schaltflächen in der Flugkarte und in Fleet Manager folgen ArduPilot. Mit PX4 wechseln Sie die Modi über Ihre Bodenstation.

## Kameras

| Typ | Beispiele | Hinweise |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 und 3, HQ Camera, andere libcamera-Sensoren (imx219, imx708 …) | Raspberry Pi OS oder Debian. Zwei CSI-Kameras auf Boards mit zwei Anschlüssen (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 und die meisten UVC-Webcams | Jedes Betriebssystem. |
| Netzwerkkameras | IP-Kameras und Gimbals mit RTSP (H.264, H.265, MJPEG) | Als [Netzwerkkamera](https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/) hinzugefügt. |
| Andere Quellen | HDMI-Capture | Über eine **Eigene Pipeline**. |

Bis zu zwei Kameras, umgeschaltet oder gleichzeitig gestreamt. Ton kommt von einem USB-Mikrofon oder dem eingebauten Mikrofon einer Kamera.

## LTE- / 4G-Modems

| Typ | Funktionsweise | Beispiele |
| --- | --- | --- |
| **HiLink** | Das Modem ist ein kleiner Router und erscheint als Netzwerkadapter (Treiber `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Herkömmlich (PPP)** | Wird von ModemManager verwaltet. UAVcast-Pro verbindet es, wählt den APN und verbindet neu. | Huawei E3372s, Quectel- und Sierra-Wireless-Module auf USB-Trägern |

Modems vom Typ Herkömmlich (PPP) müssen von ModemManager unterstützt werden. Siehe die [Liste der von ModemManager unterstützten Geräte](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Wählen Sie ein Modell, dessen Frequenzbänder zu Ihrem Mobilfunkanbieter passen.

## RTK-GPS-Empfänger

NTRIP-Korrekturen brauchen einen RTK-fähigen Empfänger (Trägerphase) am Flugcontroller, zum Beispiel Module auf Basis des u-blox ZED-F9P, CubePilot Here3+ oder Septentrio Mosaic. Standard-Navigationsmodule wie M8N, M9N oder M10 können keine RTK-Korrekturen nutzen.

Source: https://docs.uavmatrix.com/de/reference/supported-hardware/
