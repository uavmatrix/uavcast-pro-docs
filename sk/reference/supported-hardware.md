# Podporovaný hardvér

> Dosky, operačné systémy, riadiace jednotky letu, kamery, LTE modemy a RTK prijímače, ktoré fungujú s UAVcast-Pro v6: Raspberry Pi, Jetson a ďalšie dosky arm64 a PC x86.

UAVcast-Pro v6 beží na ľubovoľnom 64-bitovom Linux počítači s Raspberry Pi OS, Debian alebo Ubuntu, na **arm64** alebo **amd64** (dosky arm64 iné ako Raspberry Pi od UAVcast-Pro 6.5.3). Tabuľky nižšie uvádzajú, čo sa rozpoznáva a testuje. Napájanie, zapojenie a rady pri kúpe nájdete v [Hardvérové požiadavky](https://docs.uavmatrix.com/sk/get-started/hardware-requirements/).

## Palubné počítače

| Doska | Architektúra | Sériový port pre TELEM | Poznámky |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Najlepší výkon pri videu. Pri nepretržitom kódovaní potrebuje aktívne chladenie. |
| Raspberry Pi 4 | arm64 | GPIO UART | Odporúčaná univerzálna voľba. |
| Raspberry Pi 3 | arm64 | GPIO UART | Vhodné na telemetriu a jednu kameru pri miernych nastaveniach. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Funguje, ale inštalácia je pomalá a video je obmedzené. Jedna kamera, nízke rozlíšenie. |
| Raspberry Pi Compute Module | arm64 | Závisí od nosnej dosky | Podpora inštalátora opravená vo verzii v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` na 40-kolíkovej hlavičke | USB kamery. Kamery CSI na Jetson server kamery nespracúva; potrebujú ručne napísaný **Vlastný pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, podľa modelu | USB kamery. UART možno bude treba zapnúť v device tree. |
| Banana Pi a ďalšie dosky arm64 | arm64 | Podľa modelu | USB kamery. |
| Mini PC x86, Intel NUC, notebook | amd64 | USB-sériový adaptér | USB kamery. |

> **Dosky arm64 iné ako Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi a ďalšie dosky arm64, ktoré nie sú Raspberry Pi, vyžadujú UAVcast-Pro 6.5.3 alebo novší. Staršie inštalátory na nich skončia s hláškou *Device is not a Raspberry Pi*.

**Iba Raspberry Pi:** kamery CSI (rpicam/libcamera) vyžadujú Raspberry Pi a na Pi inštalátor zapne UART, odstráni sériovú konzolu a na Pi 3/4/Zero 2 W vypne Bluetooth, aby bol celý UART voľný.

## Operačné systémy

| OS | Stav |
| --- | --- |
| Raspberry Pi OS (64-bit) | Odporúčaný na Raspberry Pi. Potrebný pre kamery CSI. |
| Debian (64-bit) | Podporovaný. |
| Ubuntu (64-bit), vrátane Ubuntu pre Raspberry Pi | Podporovaný. Kamery CSI na Pi na Ubuntu nefungujú, lebo zásobník kamier Raspberry Pi nie je zabalený; USB kamery fungujú. |
| Ľubovoľný 32-bitový OS | **Nepodporovaný.** Inštalátor skončí s hláškou *No installation candidate*. |

## Riadiace jednotky letu

UAVcast-Pro v6 funguje s ľubovoľnou riadiacou jednotkou letu MAVLink cez USB alebo port TELEM: ArduPilot (Copter, Plane, Rover, VTOL a ďalšie typy vozidiel) a PX4, na doskách rodín Pixhawk a Cube, Matek, Holybro, CUAV a ďalších. Názvy letových režimov a tlačidlá režimov na Letovej mape a vo Fleet Manager nasledujú ArduPilot; pri PX4 režimy menia z vašej pozemnej stanice.

## Kamery

| Typ | Príklady | Poznámky |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 a 3, HQ Camera, ďalšie senzory libcamera (imx219, imx708 …) | Raspberry Pi OS alebo Debian. Dve kamery CSI na doskách s dvoma konektormi (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 a väčšina webkamier UVC | Ľubovoľný OS. |
| Sieťové kamery | IP kamery a gimbaly s RTSP (H.264, H.265, MJPEG) | Pridané ako [sieťová kamera](https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/). |
| Iné zdroje | Záchyt HDMI | Cez **Vlastný pipeline**. |

Až dve kamery, prepínané alebo streamované súčasne. Zvuk z USB mikrofónu alebo zo vstavaného mikrofónu kamery.

## LTE / 4G modemy

| Typ | Ako funguje | Príklady |
| --- | --- | --- |
| **HiLink** | Modem je malý smerovač a zobrazí sa ako sieťový adaptér (ovládače `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradičný (PPP)** | Spravuje ho ModemManager; UAVcast-Pro ho pripojí, zvolí APN a znovu pripojí | Huawei E3372s, moduly Quectel a Sierra Wireless na USB nosičoch |

Tradičné modemy musí podporovať ModemManager: pozrite si [zoznam zariadení podporovaných ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Vyberte model, ktorého pásma zodpovedajú vášmu operátorovi.

## RTK GPS prijímače

Korekcie NTRIP potrebujú prijímač RTK (s meraním fázy nosnej) na riadiacej jednotke letu, napríklad moduly založené na u-blox ZED-F9P, CubePilot Here3+ alebo Septentrio Mosaic. Štandardné navigačné moduly ako M8N, M9N alebo M10 korekcie RTK použiť nemôžu.

Source: https://docs.uavmatrix.com/sk/reference/supported-hardware/
