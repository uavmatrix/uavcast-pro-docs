# Hardware-Anforderungen

> Welcher Raspberry Pi oder Linux-Rechner, Flugcontroller, Kamera und 4G/LTE-Modem mit UAVcast-Pro funktioniert, dazu Verkabelung, Stromversorgung und Speicher.

UAVcast-Pro läuft auf einem 64-Bit-Linux-Begleitcomputer, der an einen beliebigen MAVLink-Flugcontroller (ArduPilot oder PX4) angeschlossen ist. Für Video brauchen Sie eine Kamera, für Flüge außerhalb der WLAN-Reichweite ein 4G/LTE-Modem. Am häufigsten ist ein Raspberry Pi 4 oder 5 mit Pi-Kamera und USB-Modem.

## Begleitcomputer

UAVcast-Pro installiert sich auf jedem **64-Bit**-Linux-Board oder PC mit einer **arm64**- oder **amd64 (x86-64)**-CPU, auf dem Raspberry Pi OS, Debian oder Ubuntu läuft. 32-Bit-Systeme (`armv7l`, `i686`) werden nicht unterstützt.

| Board | Status | Hinweise |
| --- | --- | --- |
| Raspberry Pi 5 | Unterstützt | Kein Hardware-H.264-Encoder. Das Video wird per Software kodiert. Achten Sie bei hohen Auflösungen oder zwei Streams auf die Anzeige **Systemlast** auf der Kamera-Seite. |
| Raspberry Pi 4 | Unterstützt, empfohlen | Gutes Verhältnis aus CPU-Leistung, Stromverbrauch und Preis. 2 GB RAM oder mehr. |
| Raspberry Pi 3 / 3B+ | Unterstützt | Reicht für Telemetrie und einen 720p-Stream. Die Installation dauert etwa 30 Minuten. |
| Raspberry Pi Zero 2 W | Unterstützt | Am kleinsten und leichtesten. Die Installation dauert etwa 30 Minuten; halten Sie das Video moderat. |
| Raspberry Pi Compute Module 3+/4 | Unterstützt | Wie das passende Pi-Modell. |
| NVIDIA Jetson, Orange Pi, Banana Pi und andere arm64-Boards | Unterstützt | Verwenden Sie das 64-Bit-Ubuntu- oder Debian-Image des Herstellers. UAVcast-Pro erkennt diese Boards und schlägt ihre seriellen Ports für den Flugcontroller vor. Verwenden Sie eine USB-Kamera, denn CSI-Kameras brauchen einen Raspberry Pi. |
| x86-64-PC (Intel NUC, Mini-PC, Laptop) | Unterstützt | Nutzt den amd64-Build. USB-Seriell-Adapter erscheinen als `/dev/ttyUSB*` oder `/dev/ttyACM*`. |

Führen Sie `uname -m` auf dem Board aus, um die Architektur zu prüfen. Sie brauchen `aarch64` oder `x86_64`.

> **Arm64-Boards ohne Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi und andere arm64-Boards, die kein Raspberry Pi sind, brauchen UAVcast-Pro 6.5.3 oder neuer. Ältere Installationsprogramme brechen auf diesen Boards mit *Device is not a Raspberry Pi* ab.

### Speicher

- **Mindestens 500 MB frei** auf der Systemplatte, sonst bricht das Installationsprogramm ab. Eine Karte mit 8 GB oder mehr ist das praktische Minimum. Nehmen Sie 32 GB oder mehr, wenn Sie Videos auf der Drohne aufnehmen.
- Verwenden Sie eine gute microSD-Karte der Klasse A1/A2 oder booten Sie von einer SSD. Aufnahmen können Sie auch auf einem USB-Laufwerk oder einer SSD speichern (siehe [Aufnahmen](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/)).

> **Die Lizenz ist an das Speichergerät gebunden**
>
> UAVcast-Pro erkennt ein Gerät an seiner CPU-Seriennummer und der Seriennummer des Bootlaufwerks (SD-Karte oder SSD). Ein Umzug auf eine neue SD-Karte zählt als neues Gerät. Heben Sie vorher die Registrierung des alten Geräts auf. Siehe [Auf neue Hardware umziehen](https://docs.uavmatrix.com/de/get-started/license-activation/#move-to-new-hardware).

### Strom

Der Raspberry Pi braucht eine stabile Versorgung mit **5,1 V**, die den Pi und alles an seinen USB-Ports tragen kann. Ein 4G-Modem zieht beim Senden deutlich mehr als 500 mA, und eine USB-Kamera kommt noch dazu.

- Versorgen Sie den Pi über einen eigenen 5-V-BEC oder Spannungsregler, der für die gesamte Last ausgelegt ist. Der TELEM- oder USB-Port des Flugcontrollers kann den Pi nicht mit Strom versorgen.
- Sackt die Spannung des Pi durch das Modem ab, versorgen Sie ihn über einen aktiven USB-Hub oder über eine separate 5-V-Versorgung.
- Prüfen Sie die Zeile **Stromversorgung** auf dem [Dashboard](https://docs.uavmatrix.com/de/uavcast-pro/dashboard/). *Spannung zu niedrig – nutzen Sie ein stärkeres Netzteil* bedeutet, dass der Pi gerade zu wenig Spannung hat. *Gedrosselt (Hitze oder Strom)* bedeutet, dass die CPU gedrosselt wird.

## Flugcontroller

UAVcast-Pro arbeitet mit **jedem MAVLink-Flugcontroller**: ArduPilot (Copter, Plane, Rover, Sub) und PX4, auf Boards der Pixhawk- und Cube-Familie, von Matek, Holybro, CUAV, mRo und den meisten anderen Boards. MAVLink 2 wird empfohlen.

Flugmodus-Namen und die Modus-Schaltflächen (in der Flugkarte und in Fleet Manager) verwenden die Modi von ArduPilot für Copter, Plane, Rover und Sub. Auf einem PX4-Flugcontroller funktionieren Telemetrie, Video, Weiterleitung an Bodenstationen, Karte und HUD genauso. Die Flugmodi von PX4 ändern Sie über Ihre Bodenstation.

Sie schließen ihn auf zwei Arten an:

| Verbindung | Verkabelung | Wann verwenden |
| --- | --- | --- |
| **USB** | USB-Kabel vom USB-Port des Flugcontrollers zum Begleitcomputer. | Am einfachsten. Keine Baudrate einzustellen. Verwenden Sie ein kurzes, gutes Datenkabel. |
| **UART / Seriell** | TELEM-Port TX → RX des Computers, RX → TX des Computers, GND → GND. Oder ein USB-Seriell-Kabel (FTDI). | Wenn der USB-Port für etwas anderes gebraucht wird oder für eine sauberere Installation. Aktivieren Sie dort MAVLink: `SERIALx_PROTOCOL = 2` (MAVLink2) bei ArduPilot, `MAV_x_CONFIG` bei PX4. |

**Nur Raspberry Pi:** Der GPIO-UART ist `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Das Installationsprogramm gibt ihn für den Flugcontroller frei: Es deaktiviert die serielle Anmeldekonsole und verschiebt bei Pi 3, 4 und Zero 2 W Bluetooth vom UART. Verbinden Sie den 5-V-Pin des Flugcontrollers niemals mit dem Pi, wenn beide eine eigene Stromversorgung haben.

Auf anderen Boards nutzen Sie den UART des Boards (zum Beispiel `ttyTHS*` auf Jetson, `ttyS*` auf Orange Pi) oder einen USB-Seriell-Adapter.

| TELEM-Port des Flugcontrollers | GPIO-Leiste des Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), Pin 10 |
| RX | GPIO 14 (TXD), Pin 8 |
| GND | GND, zum Beispiel Pin 6 |

TX geht immer an RX. Lassen Sie den 5-V-Pin des TELEM-Ports unbeschaltet.

UAVcast-Pro findet Port und Baudrate automatisch. Siehe [Flugcontroller anschließen](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/).

## Kameras

| Kamera | Hinweise |
| --- | --- |
| Kameramodule des Raspberry Pi (v1, v2, v3, HQ, Global Shutter) und andere CSI-Kameras für libcamera | Die geringste Latenz. Raspberry Pi 5 und Compute Modules können zwei CSI-Kameras betreiben. |
| USB-(UVC)-Webcams wie Logitech C920 oder C615 | Plug and play. Wird als `/dev/video*` erkannt. |
| HDMI-Quellen (GoPro, Kamera-Gimbals) | Über eine HDMI-zu-CSI-Brücke (erscheint als CSI-Kamera) oder einen USB-HDMI-Capture-Stick (erscheint als USB-Kamera). |
| IP-Kameras und Gimbals mit RTSP | Als [Netzwerkkamera](https://docs.uavmatrix.com/de/uavcast-pro/camera/network-camera/) hinzugefügt. |
| Alles andere, was GStreamer lesen kann | Über eine [eigene Pipeline](https://docs.uavmatrix.com/de/uavcast-pro/camera/custom-pipeline/). |

Zwei Kameras können gleichzeitig laufen, entweder über einen RC-Kanal umgeschaltet oder gemeinsam gestreamt. Siehe [Zwei Kameras und RC-Umschaltung](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/). Für Ton funktioniert jedes USB-Mikrofon oder eine Webcam mit eingebautem Mikrofon. Siehe [Audio](https://docs.uavmatrix.com/de/uavcast-pro/camera/audio/).

## 4G/LTE-Modems

UAVcast-Pro unterstützt zwei Arten von USB-Modems:

| Typ | Funktionsweise | Beispiele |
| --- | --- | --- |
| **HiLink** | Das Modem ist ein kleiner Router. Es erscheint als Netzwerkkarte (meist `eth1` oder `usb0`) und verbindet sich von selbst. In UAVcast-Pro müssen Sie nichts einstellen. | Huawei E3372**h** (HiLink-Firmware), E8372, die meisten „LTE-USB-Sticks mit Weboberfläche“ |
| **Herkömmlich (PPP)** | Wird von ModemManager und NetworkManager verwaltet. UAVcast-Pro verbindet es, findet den APN und verbindet nach Abbrüchen neu. | Huawei E3372**s** (Stick-Firmware), Quectel EC25 / EG25 / EM06 und Sierra-Wireless-Module in einem USB-Adapter |

Jedes Modem auf der [Liste der von ModemManager unterstützten Geräte](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) sollte als Modem vom Typ Herkömmlich (PPP) funktionieren. Verwenden Sie eine SIM mit Datentarif für Ihre Region und prüfen Sie, ob Ihr Mobilfunkanbieter eingehenden Verkehr blockiert. Ein VPN umgeht das. Siehe [Mobilfunkmodem](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/).

## Computer der Bodenstation

Jeder Computer, auf dem Mission Planner, QGroundControl oder eine andere MAVLink-Bodenstation läuft. Er empfängt Telemetrie standardmäßig auf UDP 14550 und Video auf UDP 5600. Für Video in Mission Planner brauchen Sie GStreamer. QGroundControl hat es bereits eingebaut.

Source: https://docs.uavmatrix.com/de/get-started/hardware-requirements/
