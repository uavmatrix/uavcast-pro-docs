# Podporovaný hardware

> Desky, operační systémy, řídicí jednotky, kamery, LTE modemy a přijímače RTK, které fungují s UAVcast-Pro v6: Raspberry Pi, Jetson a další desky arm64 a PC x86.

UAVcast-Pro v6 běží na libovolném 64bitovém počítači s Linuxem, na kterém běží Raspberry Pi OS, Debian nebo Ubuntu, na **arm64** nebo **amd64** (desky arm64 jiné než Raspberry Pi od UAVcast-Pro 6.5.3). Tabulky níže uvádějí, co se rozpoznává a co bylo testováno. Napájecí zdroje, zapojení a rady k nákupu najdete v [Požadavky na hardware](https://docs.uavmatrix.com/cs/get-started/hardware-requirements/).

## Palubní počítače

| Deska | Architektura | Sériový port pro TELEM | Poznámky |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | UART na GPIO (`uart0`) | Nejlepší výkon videa. Pro nepřetržité kódování potřebuje aktivní chlazení. |
| Raspberry Pi 4 | arm64 | UART na GPIO | Doporučená univerzální volba. |
| Raspberry Pi 3 | arm64 | UART na GPIO | Vhodná pro telemetrii a jednu kameru při střední kvalitě. |
| Raspberry Pi Zero 2 W | arm64 | UART na GPIO | Funguje, ale instalace je pomalá a video je omezené. Jedna kamera, nízké rozlišení. |
| Raspberry Pi Compute Module | arm64 | Záleží na nosné desce | Podpora instalátoru opravena ve verzi 6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` na 40pinové liště | USB kamery. Kamery CSI na Jetsonu server kamery nezpracuje. Potřebují ručně psanou **Vlastní pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, podle modelu | USB kamery. UART možná bude třeba zapnout ve stromu zařízení. |
| Banana Pi a další desky arm64 | arm64 | Podle modelu | USB kamery. |
| Mini PC x86, Intel NUC, notebook | amd64 | USB-sériový adaptér | USB kamery. |

> **Desky arm64 jiné než Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi a další desky arm64, které nejsou Raspberry Pi, potřebují UAVcast-Pro 6.5.3 nebo novější. Starší instalátory na nich skončí s hlášením *Device is not a Raspberry Pi*.

**Jen Raspberry Pi:** kamery CSI (rpicam/libcamera) potřebují Raspberry Pi. Na Pi instalátor zapne UART, odstraní sériovou konzoli a u Pi 3/4/Zero 2 W vypne Bluetooth, aby byl celý UART volný.

## Operační systémy

| OS | Stav |
| --- | --- |
| Raspberry Pi OS (64-bit) | Doporučeno na Raspberry Pi. Potřebné pro kamery CSI. |
| Debian (64-bit) | Podporováno. |
| Ubuntu (64-bit), včetně Ubuntu pro Raspberry Pi | Podporováno. Kamery CSI na Pi na Ubuntu nefungují, protože balíček kamery Raspberry Pi tam není. USB kamery fungují. |
| Jakýkoli 32bitový OS | **Nepodporováno.** Instalátor se zastaví hlášením *No installation candidate*. |

## Řídicí jednotky

UAVcast-Pro v6 funguje s libovolnou řídicí jednotkou s MAVLinkem přes USB nebo port TELEM: ArduPilot (Copter, Plane, Rover, VTOL a další typy vozidel) a PX4, na deskách rodin Pixhawk a Cube, Matek, Holybro, CUAV a dalších. Názvy letových režimů a tlačítka režimů na letové mapě a ve Fleet Manager odpovídají ArduPilotu. U PX4 měňte režimy v pozemní stanici.

## Kamery

| Typ | Příklady | Poznámky |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 a 3, HQ Camera, další senzory libcamera (imx219, imx708 …) | Raspberry Pi OS nebo Debian. Dvě kamery CSI na deskách se dvěma konektory (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 a většina webkamer UVC | Jakýkoli OS. |
| Síťové kamery | IP kamery a gimbaly s RTSP (H.264, H.265, MJPEG) | Přidané jako [síťová kamera](https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/). |
| Další zdroje | Záchyt HDMI | Přes **Vlastní pipeline**. |

Až dvě kamery, přepínané nebo streamované současně. Zvuk z USB mikrofonu nebo z vestavěného mikrofonu kamery.

## LTE / 4G modemy

| Typ | Jak funguje | Příklady |
| --- | --- | --- |
| **HiLink** | Modem je malý router a objeví se jako síťový adaptér (ovladače `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Klasický (PPP)** | Spravuje ho ModemManager. UAVcast-Pro ho připojí, zvolí APN a znovu se připojí | Huawei E3372s, moduly Quectel a Sierra Wireless na USB nosičích |

Modemy Klasický (PPP) musí podporovat ModemManager: viz [seznam podporovaných zařízení ModemManageru](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Vyberte model, jehož pásma odpovídají vašemu operátorovi.

## Přijímače RTK GPS

Korekce NTRIP potřebují na řídicí jednotce přijímač s podporou RTK (fázová měření), například moduly s čipem u-blox ZED-F9P, CubePilot Here3+ nebo Septentrio Mosaic. Běžné navigační moduly, jako M8N, M9N nebo M10, korekce RTK použít nemohou.

Source: https://docs.uavmatrix.com/cs/reference/supported-hardware/
