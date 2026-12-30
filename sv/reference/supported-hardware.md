# Stödd hårdvara

> Kort, operativsystem, flygkontroller, kameror, LTE-modem och RTK-mottagare som fungerar med UAVcast-Pro v6: Raspberry Pi, Jetson och andra arm64-kort samt x86-datorer.

UAVcast-Pro v6 körs på valfri 64-bitars Linux-dator som kör Raspberry Pi OS, Debian eller Ubuntu, på **arm64** eller **amd64** (arm64-kort som inte är en Raspberry Pi från UAVcast-Pro 6.5.3). Tabellerna nedan listar det som identifieras och testas. Om strömförsörjning, kabeldragning och köpråd, se [Hårdvarukrav](https://docs.uavmatrix.com/sv/get-started/hardware-requirements/).

## Följedatorer

| Kort | Arkitektur | Seriell port för TELEM | Anmärkningar |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO-UART (`uart0`) | Bäst videoprestanda. Kräver aktiv kylning vid kontinuerlig kodning. |
| Raspberry Pi 4 | arm64 | GPIO-UART | Rekommenderat allround-val. |
| Raspberry Pi 3 | arm64 | GPIO-UART | Bra för telemetri och en kamera med måttliga inställningar. |
| Raspberry Pi Zero 2 W | arm64 | GPIO-UART | Fungerar, men installationen går långsamt och den är begränsad för video. En kamera, låg upplösning. |
| Raspberry Pi Compute Module | arm64 | Beror på bärarkortet | Stöd i installationsprogrammet åtgärdat i v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` på 40-stiftsraden | USB-kameror. CSI-kameror för Jetson hanteras inte av kameraservern. De kräver en handskriven **Anpassad pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, beror på modell | USB-kameror. UART:en kan behöva aktiveras i device tree. |
| Banana Pi och andra arm64-kort | arm64 | Beror på modell | USB-kameror. |
| x86-minidator, Intel NUC, bärbar dator | amd64 | USB-seriell adapter | USB-kameror. |

> **Arm64-kort som inte är Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi och andra arm64-kort som inte är en Raspberry Pi kräver UAVcast-Pro 6.5.3 eller senare. Äldre installationsprogram avbryter på dem med *Device is not a Raspberry Pi*.

**Endast Raspberry Pi:** CSI-kameror (rpicam/libcamera) kräver en Raspberry Pi. På en Pi aktiverar installationsprogrammet UART:en, tar bort seriekonsolen och inaktiverar, på Pi 3/4/Zero 2 W, Bluetooth så att hela UART:en är ledig.

## Operativsystem

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Rekommenderas på Raspberry Pi. Krävs för CSI-kameror. |
| Debian (64-bit) | Stöds. |
| Ubuntu (64-bit), inklusive Ubuntu för Raspberry Pi | Stöds. CSI-kameror på en Pi fungerar inte på Ubuntu, eftersom kamerastacken för Raspberry Pi inte finns som paket. USB-kameror fungerar. |
| Alla 32-bitars OS | **Stöds inte.** Installationsprogrammet avbryter med *No installation candidate*. |

## Flygkontroller

UAVcast-Pro v6 fungerar med alla MAVLink-flygkontroller via USB eller en TELEM-port: ArduPilot (Copter, Plane, Rover, VTOL och andra farkosttyper) och PX4, på Pixhawk- och Cube-kort, Matek, Holybro, CUAV och andra. Namn på flygläge och lägesknappar i Flygkartan och Fleet Manager följer ArduPilot. Med PX4 byter du läge från din markstation.

## Kameror

| Typ | Exempel | Anmärkningar |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 och 3, HQ Camera, andra libcamera-sensorer (imx219, imx708 …) | Raspberry Pi OS eller Debian. Två CSI-kameror på kort med två kontakter (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 och de flesta UVC-webbkameror | Alla OS. |
| Nätverkskameror | IP-kameror och gimbalar med RTSP (H.264, H.265, MJPEG) | Tillagd som [nätverkskamera](https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/). |
| Andra källor | HDMI-insamling | Via en **Anpassad pipeline**. |

Upp till två kameror, växlade eller strömmade samtidigt. Ljud från en USB-mikrofon eller en kameras inbyggda mikrofon.

## LTE / 4G-modem

| Typ | Så fungerar det | Exempel |
| --- | --- | --- |
| **HiLink** | Modemet är en liten router och visas som ett nätverkskort (drivrutinerna `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Traditionellt (PPP)** | Hanteras av ModemManager. UAVcast-Pro ansluter det, väljer APN och ansluter om | Huawei E3372s, Quectel- och Sierra Wireless-moduler på USB-bärare |

Traditionella modem måste stödjas av ModemManager: se [listan över enheter som stöds av ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Välj en modell vars band passar din operatör.

## RTK-GPS-mottagare

NTRIP-korrigeringar kräver en RTK-kapabel (bärvågsfas) mottagare på flygkontrollen, till exempel moduler baserade på u-blox ZED-F9P, CubePilot Here3+ eller Septentrio Mosaic. Vanliga navigationsmoduler som M8N, M9N eller M10 kan inte använda RTK-korrigeringar.

Source: https://docs.uavmatrix.com/sv/reference/supported-hardware/
