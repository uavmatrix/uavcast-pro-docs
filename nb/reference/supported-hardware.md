# Støttet maskinvare

> Kort, operativsystemer, flykontrollere, kameraer, LTE-modemer og RTK-mottakere som fungerer med UAVcast-Pro v6: Raspberry Pi, Jetson og andre arm64-kort, og x86-PC-er.

UAVcast-Pro v6 kjører på en hvilken som helst 64-bit Linux-datamaskin som kjører Raspberry Pi OS, Debian eller Ubuntu, på **arm64** eller **amd64** (arm64-kort som ikke er en Raspberry Pi, fra UAVcast-Pro 6.5.3). Tabellene under viser det som oppdages og testes. For strømforsyninger, kabling og kjøpsråd, se [Maskinvarekrav](https://docs.uavmatrix.com/nb/get-started/hardware-requirements/).

## Følgedatamaskiner

| Kort | Arkitektur | Seriellport for TELEM | Merknader |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO-UART (`uart0`) | Best videoytelse. Trenger aktiv kjøling for kontinuerlig koding. |
| Raspberry Pi 4 | arm64 | GPIO-UART | Anbefalt til det meste. |
| Raspberry Pi 3 | arm64 | GPIO-UART | Greit for telemetri og ett kamera med moderate innstillinger. |
| Raspberry Pi Zero 2 W | arm64 | GPIO-UART | Fungerer, men er treg å installere og begrenset for video. Ett kamera, lav oppløsning. |
| Raspberry Pi Compute Module | arm64 | Avhenger av bærerkortet | Installasjonsstøtte fikset i v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` på 40-pinnehodet | USB-kameraer. Jetson-CSI-kameraer håndteres ikke av kameraserveren; de krever en selvskrevet **Egendefinert pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, avhengig av modell | USB-kameraer. UART-en må kanskje aktiveres i device tree. |
| Banana Pi og andre arm64-kort | arm64 | Avhenger av modell | USB-kameraer. |
| x86-minidatamaskin, Intel NUC, bærbar PC | amd64 | USB-seriell-adapter | USB-kameraer. |

> **Arm64-kort som ikke er Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi og andre arm64-kort som ikke er en Raspberry Pi, trenger UAVcast-Pro 6.5.3 eller nyere. Eldre installasjonsprogrammer stopper på dem med *Device is not a Raspberry Pi*.

**Bare Raspberry Pi:** CSI-kameraer (rpicam/libcamera) krever en Raspberry Pi. På en Pi aktiverer installasjonsprogrammet UART-en, fjerner seriell innloggingskonsoll og, på Pi 3/4/Zero 2 W, deaktiverer Bluetooth, slik at hele UART-en er ledig.

## Operativsystemer

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Anbefalt på Raspberry Pi. Nødvendig for CSI-kameraer. |
| Debian (64-bit) | Støttes. |
| Ubuntu (64-bit), også Ubuntu for Raspberry Pi | Støttes. CSI-kameraer på en Pi fungerer ikke på Ubuntu, fordi Raspberry Pi-kamerastakken ikke er pakket der. USB-kameraer fungerer. |
| Alle 32-bit-OS | **Støttes ikke.** Installasjonsprogrammet stopper med *No installation candidate*. |

## Flykontrollere

UAVcast-Pro v6 fungerer med alle MAVLink-flykontrollere over USB eller en TELEM-port: ArduPilot (Copter, Plane, Rover, VTOL og andre kjøretøytyper) og PX4, på Pixhawk- og Cube-kort, Matek, Holybro, CUAV og andre. Navnene på flymodus og modeknappene i Flykart og Fleet Manager følger ArduPilot. Med PX4 endrer du modus fra bakkestasjonen.

## Kameraer

| Type | Eksempler | Merknader |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 og 3, HQ Camera, andre libcamera-sensorer (imx219, imx708 …) | Raspberry Pi OS eller Debian. To CSI-kameraer på kort med to kontakter (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 og de fleste UVC-webkameraer | Alle operativsystemer. |
| Nettverkskameraer | IP-kameraer og gimbaler med RTSP (H.264, H.265, MJPEG) | Lagt til som [nettverkskamera](https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/). |
| Andre kilder | HDMI-opptak | Via en **Egendefinert pipeline**. |

Opptil to kameraer, byttet eller strømmet samtidig. Lyd fra en USB-mikrofon eller et kameras innebygde mikrofon.

## LTE/4G-modemer

| Type | Slik fungerer den | Eksempler |
| --- | --- | --- |
| **HiLink** | Modemet er en liten ruter og vises som et nettverkskort (drivere `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradisjonell (PPP)** | Styres av ModemManager. UAVcast-Pro kobler det til, velger APN og kobler til igjen | Huawei E3372s, Quectel- og Sierra Wireless-moduler på USB-bærere |

Tradisjonelle modemer må støttes av ModemManager: se [ModemManagers liste over støttede enheter](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Velg en modell som har båndene til operatøren din.

## RTK GPS-mottakere

NTRIP-korreksjoner krever en RTK-kapabel (bærefase) mottaker på flykontrolleren, for eksempel moduler basert på u-blox ZED-F9P, CubePilot Here3+ eller Septentrio Mosaic. Vanlige navigasjonsmoduler som M8N, M9N eller M10 kan ikke bruke RTK-korreksjoner.

Source: https://docs.uavmatrix.com/nb/reference/supported-hardware/
