# Požadavky na hardware

> Která Raspberry Pi nebo linuxový počítač, řídicí jednotka, kamera a 4G/LTE modem fungují s UAVcast-Pro, včetně zapojení, napájení a úložiště.

UAVcast-Pro běží na 64bitovém palubním počítači s Linuxem připojeném k libovolné řídicí jednotce s MAVLinkem (ArduPilot nebo PX4). Pro video přidejte kameru a pro lety mimo dosah Wi-Fi 4G/LTE modem. Nejčastější sestavou je Raspberry Pi 4 nebo 5 s kamerou Pi a USB modemem.

## Palubní počítač

UAVcast-Pro se nainstaluje na libovolnou desku nebo PC s Linuxem a procesorem **64bitovým** typu **arm64** nebo **amd64 (x86-64)**, na Raspberry Pi OS, Debianu nebo Ubuntu. 32bitové systémy (`armv7l`, `i686`) nejsou podporovány.

| Deska | Stav | Poznámky |
| --- | --- | --- |
| Raspberry Pi 5 | Podporováno | Hardwarový kodér H.264 nemá. Video se kóduje softwarově, takže při vysokém rozlišení nebo dvou streamech sledujte indikátor **Zatížení systému** na stránce Kamera. |
| Raspberry Pi 4 | Podporováno, doporučeno | Dobrý poměr výkonu procesoru, spotřeby a ceny. 2 GB RAM nebo více. |
| Raspberry Pi 3 / 3B+ | Podporováno | Vhodné pro telemetrii a jeden stream 720p. Instalace trvá asi 30 minut. |
| Raspberry Pi Zero 2 W | Podporováno | Nejmenší a nejlehčí. Instalace trvá asi 30 minut; video držte mírné. |
| Raspberry Pi Compute Module 3+/4 | Podporováno | Stejné jako odpovídající model Pi. |
| NVIDIA Jetson, Orange Pi, Banana Pi a další desky arm64 | Podporováno | Použijte 64bitový obraz Ubuntu nebo Debianu od výrobce. UAVcast-Pro tyto desky rozpozná a nabídne jejich sériové porty pro řídicí jednotku. Použijte USB kameru (kamery CSI pro Raspberry Pi vyžadují Pi). |
| x86-64 PC (Intel NUC, mini PC, notebook) | Podporováno | Používá sestavení amd64. USB sériové adaptéry se zobrazují jako `/dev/ttyUSB*` nebo `/dev/ttyACM*`. |

Architekturu desky zjistíte příkazem `uname -m`. Potřebujete `aarch64` nebo `x86_64`.

> **Desky arm64 jiné než Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi a další desky arm64, které nejsou Raspberry Pi, potřebují UAVcast-Pro 6.5.3 nebo novější. Starší instalátory na nich skončí s hlášením *Device is not a Raspberry Pi*.

### Úložiště

- **Na kořenovém disku musí být alespoň 500 MB volného místa**, jinak se instalátor zastaví. V praxi je minimum karta 8 GB nebo větší. Pokud na dronu nahráváte video, použijte 32 GB nebo více.
- Použijte kvalitní microSD kartu s označením A1 nebo A2, případně nastartujte ze SSD. Záznamy lze ukládat také na USB disk nebo SSD (viz [Nahrávky](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/)).

> **Licence je svázaná s úložištěm**
>
> UAVcast-Pro zařízení rozpoznává podle sériového čísla procesoru a sériového čísla spouštěcího disku (SD karta nebo SSD). Přechod na novou SD kartu se počítá jako nové zařízení. Nejdřív odregistrujte starou licenci. Viz [Přesun licence na nový hardware](https://docs.uavmatrix.com/cs/get-started/license-activation/#move-to-new-hardware).

### Napájení

Raspberry Pi potřebuje stabilní napájení **5,1 V**, které unese samotné Pi i vše, co je připojeno k jeho USB portům. 4G modem může při vysílání odebírat výrazně přes 500 mA a USB kamera přidá další odběr.

- Pi napájejte z samostatného BEC nebo regulátoru 5 V, dimenzovaného na celou zátěž. Port TELEM nebo USB řídicí jednotky Pi napájet nemůže.
- Pokud modem způsobuje pokles napětí Pi, napájejte ho z napájeného USB rozbočovače nebo z odděleného zdroje 5 V.
- Zkontrolujte řádek **Napájení** na [Přehledu](https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/). *Napětí je příliš nízké – použijte silnější napájecí zdroj* znamená, že Pi má právě teď podpětí. *Zpomaleno (teplem nebo napájením)* znamená, že procesor omezuje výkon.

## Řídicí jednotka

UAVcast-Pro funguje s **libovolnou řídicí jednotkou s MAVLinkem**: ArduPilot (Copter, Plane, Rover, Sub) a PX4, na deskách rodin Pixhawk a Cube, Matek, Holybro, CUAV, mRo a většině dalších. Doporučujeme MAVLink 2.

Názvy letových režimů a tlačítka režimů (na letové mapě i ve Fleet Manager) používají režimy ArduPilotu pro Copter, Plane, Rover a Sub. U řídicí jednotky PX4 fungují telemetrie, video, směrování na pozemní stanice, mapa i HUD stejně. Letové režimy PX4 měňte v pozemní stanici.

Připojte ji jedním ze dvou způsobů:

| Spojení | Zapojení | Kdy použít |
| --- | --- | --- |
| **USB** | USB kabel z USB portu řídicí jednotky do palubního počítače. | Nejjednodušší. Nemusíte nastavovat přenosovou rychlost. Použijte krátký kvalitní datový kabel. |
| **UART / Serial** | Port TELEM: TX → RX počítače, RX → TX počítače, GND → GND. Nebo USB-sériový kabel (FTDI). | Když je USB port použit pro něco jiného, nebo pro čistší instalaci. Na tomto portu zapněte MAVLink: `SERIALx_PROTOCOL = 2` (MAVLink2) u ArduPilotu, `MAV_x_CONFIG` u PX4. |

**Jen Raspberry Pi:** GPIO UART je `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Instalátor ho uvolní pro řídicí jednotku: vypne sériovou přihlašovací konzoli a u Pi 3, 4 a Zero 2 W přesune Bluetooth mimo UART. Nikdy nepřipojujte 5V pin řídicí jednotky k Pi, pokud má každé z nich vlastní napájení.

Na ostatních deskách použijte UART dané desky (například `ttyTHS*` u Jetsonu, `ttyS*` u Orange Pi) nebo USB-sériový adaptér.

| Port TELEM řídicí jednotky | GPIO lišta Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, například pin 6 |

TX vždy jde do RX. 5V pin portu TELEM nechte nezapojený.

UAVcast-Pro port a přenosovou rychlost najde automaticky. Viz [Připojení řídicí jednotky](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/).

## Kamery

| Kamera | Poznámky |
| --- | --- |
| Kamerové moduly Raspberry Pi (v1, v2, v3, HQ, Global Shutter) a další kamery CSI s libcamera | Nejnižší latence. Raspberry Pi 5 a Compute Moduly zvládnou dvě kamery CSI. |
| USB (UVC) webkamery, například Logitech C920 nebo C615 | Stačí připojit. Zařízení se objeví jako `/dev/video*`. |
| HDMI zdroje (GoPro, kamerové gimbaly) | Přes převodník HDMI na CSI (zobrazí se jako kamera CSI) nebo USB zachytávací kartu HDMI (zobrazí se jako USB kamera). |
| IP kamery a gimbaly s RTSP | Přidané jako [síťová kamera](https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/). |
| Cokoli dalšího, co umí číst GStreamer | Přes [vlastní pipeline](https://docs.uavmatrix.com/cs/uavcast-pro/camera/custom-pipeline/). |

Dvě kamery mohou běžet zároveň, buď se přepínají kanálem RC, nebo se streamují společně. Viz [Dvě kamery a přepínání RC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/). Pro zvuk se hodí jakýkoli USB mikrofon nebo webkamera s vestavěným mikrofonem. Viz [Zvuk](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/).

## 4G/LTE modemy

UAVcast-Pro podporuje dva druhy USB modemů:

| Typ | Jak funguje | Příklady |
| --- | --- | --- |
| **HiLink** | Modem je malý router. Systém ho vidí jako síťovou kartu (obvykle `eth1` nebo `usb0`) a připojuje se sám. V UAVcast-Pro není co nastavovat. | Huawei E3372**h** (firmware HiLink), E8372, většina USB LTE klíčů s webovým rozhraním |
| **Klasický (PPP)** | Spravuje ho ModemManager a NetworkManager. UAVcast-Pro ho připojí, najde APN a po výpadku se znovu připojí. | Huawei E3372**s** (firmware klíč), Quectel EC25 / EG25 / EM06 a moduly Sierra Wireless v USB adaptéru |

Každý modem uvedený v [seznamu podporovaných zařízení ModemManageru](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) by měl fungovat jako modem Klasický (PPP). Použijte SIM s datovým tarifem pro váš region a zjistěte, zda váš operátor blokuje příchozí provoz (VPN to řeší). Viz [Mobilní modem](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/).

## Počítač pozemní stanice

Jakýkoli počítač, na kterém běží Mission Planner, QGroundControl nebo jiná pozemní stanice s MAVLinkem. Ve výchozím nastavení přijímá telemetrii na UDP 14550 a video na UDP 5600. Pro video v Mission Planneru musíte mít nainstalovaný GStreamer. QGroundControl ho má vestavěný.

Source: https://docs.uavmatrix.com/cs/get-started/hardware-requirements/
