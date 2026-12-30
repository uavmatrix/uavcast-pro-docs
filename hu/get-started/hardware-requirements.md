# Hardverkövetelmények

> Az UAVcast-Pro szoftverhez használható Raspberry Pi vagy Linux-számítógép, repülésvezérlő, kamera és 4G/LTE-modem, valamint a bekötés, a tápellátás és a tárhely követelményei.

Az UAVcast-Pro egy 64 bites Linux társszámítógépen fut, amelyhez bármilyen MAVLink-repülésvezérlő csatlakoztatható (ArduPilot vagy PX4). Videóhoz kamera kell, a Wi-Fi hatótávján kívüli repülésekhez pedig egy 4G/LTE-modem. A leggyakoribb felépítés egy Pi-kamerás Raspberry Pi 4 vagy 5 USB-modemmel.

## Társszámítógép

Az UAVcast-Pro bármilyen **64 bites** Linux-kártyára vagy PC-re telepíthető, amelyen **arm64** vagy **amd64 (x86-64)** processzor van, és Raspberry Pi OS, Debian vagy Ubuntu fut. A 32 bites rendszerek (`armv7l`, `i686`) nem támogatottak.

| Kártya | Állapot | Megjegyzések |
| --- | --- | --- |
| Raspberry Pi 5 | Támogatott | Nincs hardveres H.264-kódoló. A videó szoftveresen kódolódik, ezért nagy felbontásnál vagy két adatfolyamnál figyelje a **Rendszerterhelés** jelzőt a Kamera oldalon. |
| Raspberry Pi 4 | Támogatott, ajánlott | Jó egyensúly a processzor, a fogyasztás és az ár között. 2 GB RAM vagy több. |
| Raspberry Pi 3 / 3B+ | Támogatott | Telemetriához és egy 720p-s adatfolyamhoz elég. A telepítés körülbelül 30 percig tart. |
| Raspberry Pi Zero 2 W | Támogatott | A legkisebb és a legkönnyebb. A telepítés körülbelül 30 percig tart; a videó legyen mérsékelt. |
| Raspberry Pi Compute Module 3+/4 | Támogatott | Ugyanaz, mint a megfelelő Pi-modell. |
| NVIDIA Jetson, Orange Pi, Banana Pi és más arm64-es kártyák | Támogatott | Használja a gyártó 64 bites Ubuntu vagy Debian képfájlját. Az UAVcast-Pro felismeri ezeket a kártyákat, és javasolja a soros portjaikat a repülésvezérlőhöz. Használjon USB-kamerát (a Raspberry Pi CSI-kamerái csak Pi-n működnek). |
| x86-64 PC (Intel NUC, mini PC, laptop) | Támogatott | Az amd64-es verziót használja. Az USB-soros adapterek `/dev/ttyUSB*` vagy `/dev/ttyACM*` néven jelennek meg. |

Az architektúra ellenőrzéséhez futtassa az `uname -m` parancsot a kártyán. A kimenetnek `aarch64` vagy `x86_64` kell lennie.

> **Nem Raspberry Pi arm64-es kártyák**
>
> A Jetsonhoz, az Orange Pi-hez, a Banana Pi-hez és más, nem Raspberry Pi arm64-es kártyákhoz az UAVcast-Pro 6.5.3-as vagy újabb verziója kell. A régebbi telepítők ezeken a kártyákon *Device is not a Raspberry Pi* üzenettel leállnak.

### Tárhely

- **Legalább 500 MB szabad hely** a gyökérlemezen, különben a telepítő leáll. A gyakorlatban legalább 8 GB-os kártya kell; ha a drónon rögzít videót, használjon 32 GB-os vagy nagyobb kártyát.
- Használjon jó minőségű, A1 vagy A2 besorolású microSD-kártyát, vagy indítson SSD-ről. A felvételek USB-meghajtóra vagy SSD-re is menthetők (lásd: [Felvételek](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/)).

> **A licenc az adattárolóhoz kötődik**
>
> Az UAVcast-Pro az eszközt a processzor sorozatszáma és a rendszerlemez (SD-kártya vagy SSD) sorozatszáma alapján azonosítja. Az új SD-kártyára való áttérés új eszköznek számít. Előbb törölje a régi eszköz regisztrációját. Lásd: [Licenc áthelyezése új hardverre](https://docs.uavmatrix.com/hu/get-started/license-activation/#move-to-new-hardware).

### Tápellátás

A Raspberry Pi-hez stabil, **5,1 V**-os tápellátás kell, amely a Pi-t és az USB-portjain lévő összes eszközt el tudja látni. Egy 4G-modem adás közben jóval 500 mA fölött fogyaszthat, a USB-kamera pedig további áramot igényel.

- A Pi-t egy dedikált, a teljes terhelésre méretezett 5 V-os BEC-ből vagy szabályozóból táplálja. A repülésvezérlő TELEM- vagy USB-portja nem tudja táplálni a Pi-t.
- Ha a modem lecsökkenti a Pi feszültségét, táplálja egy saját tápellátású USB-hubról vagy külön 5 V-os tápegységről.
- Ellenőrizze a **Tápellátás** sort a [Műszerfalon](https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/). Az *A feszültség túl alacsony – használjon erősebb tápegységet* azt jelenti, hogy a Pi éppen túl alacsony feszültségen fut. A *Lassítva (hő vagy tápellátás miatt)* azt jelenti, hogy a processzor fojtva van.

## Repülésvezérlő

Az UAVcast-Pro **bármilyen MAVLink-repülésvezérlővel** működik: ArduPilot (Copter, Plane, Rover, Sub) és PX4 rendszerrel, Pixhawk- és Cube-családbeli, Matek, Holybro, CUAV, mRo és a legtöbb más kártyán. A MAVLink 2 ajánlott.

A repülési módok nevei és a módgombok (a Repülési térképen és a Fleet Managerben) az ArduPilot módjait használják a Copterhez, a Plane-hez, a Roverhez és a Subhoz. PX4 repülésvezérlőn a telemetria, a videó, a földi állomásokhoz való továbbítás, a térkép és a HUD ugyanúgy működik; a PX4 repülési módjait a földi állomással változtassa.

Kétféle módon csatlakoztathatja:

| Kapcsolat | Bekötés | Mikor használja |
| --- | --- | --- |
| **USB** | USB-kábel a repülésvezérlő USB-portjától a társszámítógépig. | A legegyszerűbb. Nem kell baud-rátát beállítani. Használjon rövid, jó minőségű adatkábelt. |
| **UART / Serial** | TELEM-port TX → számítógép RX, RX → számítógép TX, GND → GND. Vagy USB-soros (FTDI) kábel. | Ha az USB-portot más célra használja, vagy tisztább telepítést szeretne. Engedélyezze a MAVLinket ezen a porton: `SERIALx_PROTOCOL = 2` (MAVLink2) ArduPilotnál, `MAV_x_CONFIG` PX4-nél. |

**Csak Raspberry Pi:** a GPIO UART a `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). A telepítő felszabadítja a repülésvezérlő számára: letiltja a soros bejelentkező konzolt, a Pi 3, 4 és Zero 2 W esetében pedig a Bluetooth-t kiviszi az UART-ról. Ha mindkettőnek saját tápellátása van, soha ne kösse a repülésvezérlő 5 V-os lábát a Pi-hez.

Más kártyákon a kártya UART-ját használja (például a Jetsonon `ttyTHS*`, az Orange Pi-n `ttyS*`), vagy egy USB-soros adaptert.

| Repülésvezérlő TELEM-portja | Raspberry Pi GPIO-csatlakozó |
| --- | --- |
| TX | GPIO 15 (RXD), 10. láb |
| RX | GPIO 14 (TXD), 8. láb |
| GND | GND, például a 6. láb |

A TX mindig az RX-re megy. A TELEM-port 5 V-os lábát ne kösse be.

Az UAVcast-Pro automatikusan megtalálja a portot és a baud-rátát. Lásd: [A repülésvezérlő csatlakoztatása](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/).

## Kamerák

| Kamera | Megjegyzések |
| --- | --- |
| Raspberry Pi kameramodulok (v1, v2, v3, HQ, Global Shutter) és más libcamera CSI-kamerák | A legjobb a késleltetés. A Raspberry Pi 5 és a Compute Modulok két CSI-kamerát is kezelni tudnak. |
| USB (UVC) webkamerák, például Logitech C920 vagy C615 | Csatlakoztatás után azonnal működik. `/dev/video*` néven jelenik meg. |
| HDMI-források (GoPro, kamera-gimbalek) | HDMI–CSI átalakítón keresztül (ez CSI-kameraként jelenik meg), vagy USB HDMI-rögzítő stiken keresztül (ez USB-kameraként jelenik meg). |
| IP-kamerák és RTSP-s gimbalok | [Hálózati kameraként](https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/) adhatók hozzá. |
| Minden más, amit a GStreamer be tud olvasni | [Egyéni pipeline](https://docs.uavmatrix.com/hu/uavcast-pro/camera/custom-pipeline/) segítségével. |

Két kamera egyszerre is futhat: vagy RC-csatornáról váltja őket, vagy együtt streamelheti. Lásd: [Két kamera és RC-kapcsolás](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/). Hanghoz bármilyen USB-mikrofon vagy beépített mikrofonos webkamera megfelel. Lásd: [Hang](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/).

## 4G/LTE-modemek

Az UAVcast-Pro kétféle USB-modemet támogat:

| Típus | Működés | Példák |
| --- | --- | --- |
| **HiLink** | A modem egy kis router. Hálózati kártyaként jelenik meg (általában `eth1` vagy `usb0`), és magától csatlakozik. Az UAVcast-Pro szoftverben nincs mit beállítani. | Huawei E3372**h** (HiLink firmware), E8372, a legtöbb „webes felülettel rendelkező LTE USB-modem” |
| **Hagyományos (PPP)** | A ModemManager és a NetworkManager kezeli. Az UAVcast-Pro csatlakoztatja, megtalálja az APN-t, és kiesés után újracsatlakozik. | Huawei E3372**s** (stick firmware), Quectel EC25 / EG25 / EM06 és Sierra Wireless modulok USB-adapterben |

A [ModemManager támogatott eszközei](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) között szereplő bármelyik modem működhet hagyományos (PPP) modemként. Használjon a régiójában érvényes adatcsomaggal rendelkező SIM-kártyát, és nézze meg, hogy a mobilszolgáltatója blokkolja-e a bejövő forgalmat (ezt VPN-nel ki lehet kerülni). Lásd: [Mobilmodem](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/).

## Földi állomás számítógépe

Bármilyen számítógép, amelyen fut a Mission Planner, a QGroundControl vagy egy másik MAVLink-alapú földi állomás. Alapértelmezés szerint a telemetriát az UDP 14550-es, a videót az UDP 5600-as porton fogadja. Videóhoz a Mission Plannerben telepíteni kell a GStreamert; a QGroundControlban ez alapból benne van.

Source: https://docs.uavmatrix.com/hu/get-started/hardware-requirements/
