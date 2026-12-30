# Understøttet hardware

> Kort, operativsystemer, flycontrollere, kameraer, LTE-modemer og RTK-modtagere, der virker med UAVcast-Pro v6: Raspberry Pi, Jetson og andre arm64-kort samt x86-pc'er.

UAVcast-Pro v6 kører på enhver 64-bit Linux-computer med Raspberry Pi OS, Debian eller Ubuntu, på **arm64** eller **amd64** (arm64-kort, der ikke er en Raspberry Pi, fra UAVcast-Pro 6.5.3). Tabellerne nedenfor viser, hvad der registreres og er testet. Om strømforsyninger, kabling og købsråd, se [Hardwarekrav](https://docs.uavmatrix.com/da/get-started/hardware-requirements/).

## Companion-computere

| Kort | Arkitektur | Seriel port til TELEM | Noter |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO-UART (`uart0`) | Bedste videoydelse. Kræver aktiv køling ved kontinuerlig kodning. |
| Raspberry Pi 4 | arm64 | GPIO-UART | Det anbefalede alt-i-én-valg. |
| Raspberry Pi 3 | arm64 | GPIO-UART | Fint til telemetri og ét kamera med moderate indstillinger. |
| Raspberry Pi Zero 2 W | arm64 | GPIO-UART | Virker, men er langsom at installere og begrænset til video. Ét kamera, lav opløsning. |
| Raspberry Pi Compute Module | arm64 | Afhænger af bærerkortet | Installationsunderstøttelse rettet i v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` på 40-benet header | USB-kameraer. Jetson CSI-kameraer håndteres ikke af kameraserveren; de kræver en selvskrevet **Brugerdefineret pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, afhænger af modellen | USB-kameraer. UART'en skal muligvis aktiveres i device tree'et. |
| Banana Pi og andre arm64-kort | arm64 | Afhænger af modellen | USB-kameraer. |
| x86-minipc, Intel NUC, laptop | amd64 | USB-seriel-adapter | USB-kameraer. |

> **Arm64-kort uden Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi og andre arm64-kort, der ikke er en Raspberry Pi, kræver UAVcast-Pro 6.5.3 eller nyere. Ældre installationsprogrammer stopper på dem med *Device is not a Raspberry Pi*.

**Kun Raspberry Pi:** CSI-kameraer (rpicam/libcamera) kræver en Raspberry Pi. På en Pi aktiverer installationsprogrammet UART'en, fjerner den serielle konsol og slår på Pi 3/4/Zero 2 W Bluetooth fra, så hele UART'en er fri.

## Operativsystemer

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Anbefalet på Raspberry Pi. Nødvendig for CSI-kameraer. |
| Debian (64-bit) | Understøttet. |
| Ubuntu (64-bit), herunder Ubuntu til Raspberry Pi | Understøttet. CSI-kameraer på en Pi virker ikke på Ubuntu, fordi Raspberry Pi-kamerastakken ikke er pakket; USB-kameraer virker. |
| Ethvert 32-bit OS | **Ikke understøttet.** Installationsprogrammet stopper med *No installation candidate*. |

## Flycontrollere

UAVcast-Pro v6 virker med enhver MAVLink-flycontroller over USB eller en TELEM-port: ArduPilot (Copter, Plane, Rover, VTOL og andre køretøjstyper) og PX4, på Pixhawk- og Cube-familiens kort, Matek, Holybro, CUAV og andre. Flyvetilstandsnavne og tilstandsknapper i Flykortet og i Fleet Manager følger ArduPilot. Med PX4 skifter du tilstand fra din jordstation.

## Kameraer

| Type | Eksempler | Noter |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 og 3, HQ Camera, andre libcamera-sensorer (imx219, imx708 …) | Raspberry Pi OS eller Debian. To CSI-kameraer på kort med to stik (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 og de fleste UVC-webkameraer | Ethvert OS. |
| Netværkskameraer | IP-kameraer og gimbals med RTSP (H.264, H.265, MJPEG) | Tilføjet som [netværkskamera](https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/). |
| Andre kilder | HDMI-capture | Via en **Brugerdefineret pipeline**. |

Op til to kameraer, skiftet eller streamet samtidig. Lyd fra en USB-mikrofon eller et kameras indbyggede mikrofon.

## 4G/LTE-modemer

| Type | Sådan virker det | Eksempler |
| --- | --- | --- |
| **HiLink** | Modemmet er en lille router og vises som en netværksadapter (drivere `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`). | Huawei E3372h, E8372h |
| Traditionel (PPP) | Styres af ModemManager. UAVcast-Pro forbinder det, vælger APN'en og genopretter forbindelsen. | Huawei E3372s, Quectel- og Sierra Wireless-moduler på USB-bærere |

Traditionelle modemmer skal understøttes af ModemManager: se [ModemManagers liste over understøttede enheder](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Vælg en model, hvis bånd passer til dit teleselskab.

## RTK GPS-modtagere

NTRIP-korrektioner kræver en RTK-kapabel (bærebølgefase) modtager på flycontrolleren, for eksempel u-blox ZED-F9P-baserede moduler, CubePilot Here3+ eller Septentrio Mosaic. Almindelige navigationsmoduler såsom M8N, M9N eller M10 kan ikke bruge RTK-korrektioner.

Source: https://docs.uavmatrix.com/da/reference/supported-hardware/
