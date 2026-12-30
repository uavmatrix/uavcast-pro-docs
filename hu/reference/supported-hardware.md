# Támogatott hardverek

> Kártyák, operációs rendszerek, repülésvezérlők, kamerák, LTE-modemek és RTK-vevők, amelyek működnek az UAVcast-Pro 6-tal: Raspberry Pi, Jetson és más arm64-es kártyák, valamint x86-os PC-k.

Az UAVcast-Pro 6 bármely 64 bites Linux-számítógépen fut, amelyen Raspberry Pi OS, Debian vagy Ubuntu fut, **arm64** vagy **amd64** architektúrán (a Raspberry Pi-tól eltérő arm64-es kártyák az UAVcast-Pro 6.5.3-tól). Az alábbi táblázatok azt sorolják fel, ami észlelhető és tesztelt. Tápellátásról, bekötésről és vásárlási tanácsokról lásd: [Hardverkövetelmények](https://docs.uavmatrix.com/hu/get-started/hardware-requirements/).

## Társszámítógépek

| Kártya | Architektúra | Soros port a TELEM-hez | Megjegyzések |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | A legjobb videóteljesítmény. Folyamatos kódoláshoz aktív hűtés kell. |
| Raspberry Pi 4 | arm64 | GPIO UART | Ajánlott, mindenre jó választás. |
| Raspberry Pi 3 | arm64 | GPIO UART | Telemetriához és egy kamerához mérsékelt beállításokkal megfelel. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Működik, de lassú a telepítése, és videóra korlátozott. Egy kamera, alacsony felbontás. |
| Raspberry Pi Compute Module | arm64 | A hordozókártyától függ | A telepítő támogatását a 6.3.1-es verzió javította. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` a 40 tűs csatlakozón | USB-kamerák. A Jetson CSI-kameráit a kameraszerver nem kezeli; ezekhez kézzel írt **Egyéni pipeline** kell. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, a modelltől függően | USB-kamerák. Az UART-ot szükség esetén az eszközfában kell engedélyezni. |
| Banana Pi és más arm64-es kártyák | arm64 | A modelltől függ | USB-kamerák. |
| x86-os mini PC, Intel NUC, laptop | amd64 | USB-soros adapter | USB-kamerák. |

> **Nem Raspberry Pi arm64-es kártyák**
>
> Jetson, Orange Pi, Banana Pi és más, nem Raspberry Pi arm64-es kártyákhoz az UAVcast-Pro 6.5.3-as vagy újabb verziója kell. A régebbi telepítők ezeken a kártyákon *Device is not a Raspberry Pi* üzenettel leállnak.

**Csak Raspberry Pi:** a CSI-kamerák (rpicam/libcamera) Raspberry Pi-t igényelnek. Pi-n a telepítő engedélyezi az UART-ot, eltávolítja a soros konzolt, a Pi 3/4/Zero 2 W esetében pedig letiltja a Bluetooth-t, hogy a teljes UART szabad legyen.

## Operációs rendszerek

| OS | Állapot |
| --- | --- |
| Raspberry Pi OS (64 bites) | Ajánlott Raspberry Pi-n. CSI-kamerákhoz szükséges. |
| Debian (64 bites) | Támogatott. |
| Ubuntu (64 bites), beleértve a Raspberry Pi-hez készült Ubuntut is | Támogatott. A Pi CSI-kamerái Ubuntun nem működnek, mert a Raspberry Pi kamerakészlete nincs csomagolva; az USB-kamerák működnek. |
| Bármely 32 bites OS | **Nem támogatott.** A telepítő *No installation candidate* üzenettel leáll. |

## Repülésvezérlők

Az UAVcast-Pro 6 bármely MAVLink-repülésvezérlővel működik USB-n vagy TELEM-porton keresztül: ArduPilot (Copter, Plane, Rover, VTOL és más járműtípusok) és PX4, Pixhawk- és Cube-családbeli kártyákon, Matek, Holybro, CUAV és mások. A repülésimód-nevek és a módgombok a Repülési térképen és a Fleet Managerben az ArduPilotot követik; PX4-nél a módokat a földi állomásról váltsa.

## Kamerák

| Típus | Példák | Megjegyzések |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 és 3, HQ Camera, más libcamera-érzékelők (imx219, imx708 …) | Raspberry Pi OS vagy Debian. Két CSI-kamera a két csatlakozós kártyákon (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 és a legtöbb UVC-webkamera | Bármely OS. |
| Hálózati kamerák | IP-kamerák és RTSP-s gimbalok (H.264, H.265, MJPEG) | [Hálózati kameraként](https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/) adhatók hozzá. |
| Más források | HDMI-rögzítés | Egyéni pipeline-on keresztül. |

Legfeljebb két kamera, kapcsolva vagy egyszerre streamelve. Hang USB-mikrofonról vagy a kamera beépített mikrofonjáról.

## LTE / 4G-modemek

| Típus | Működés | Példák |
| --- | --- | --- |
| **HiLink** | A modem egy kis router, és hálózati adapterként jelenik meg (`cdc_ether`, `huawei_cdc_ncm`, `rndis_host` illesztőprogramokkal). | Huawei E3372h, E8372h |
| **Hagyományos (PPP)** | A ModemManager kezeli; az UAVcast-Pro csatlakoztatja, kiválasztja az APN-t, és újracsatlakozik. | Huawei E3372s, Quectel és Sierra Wireless modulok USB-adaptereken |

A hagyományos modemeket a ModemManagernek támogatnia kell: lásd a [ModemManager támogatott eszközeinek listáját](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Olyan típust válasszon, amelynek sávjai illenek a szolgáltatójához.

## RTK GPS-vevők

Az NTRIP-korrekciókhoz RTK-képes (vivőfázisos) vevő kell a repülésvezérlőn, például u-blox ZED-F9P alapú modulok, CubePilot Here3+ vagy Septentrio Mosaic. A szokásos navigációs modulok, például az M8N, az M9N vagy az M10 nem használhatnak RTK-korrekciót.

Source: https://docs.uavmatrix.com/hu/reference/supported-hardware/
