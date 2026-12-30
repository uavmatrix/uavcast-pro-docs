# Tuettu laitteisto

> Piirilevyt, käyttöjärjestelmät, lentokontrollerit, kamerat, LTE-modeemit ja RTK-vastaanottimet, jotka toimivat UAVcast-Pro v6:n kanssa: Raspberry Pi, Jetson ja muut arm64-kortit sekä x86-PC:t.

UAVcast-Pro v6 toimii millä tahansa 64-bittisellä Linux-tietokoneella, jossa on Raspberry Pi OS, Debian tai Ubuntu, **arm64**- tai **amd64**-prosessorilla (muut kuin Raspberry Pi -arm64-kortit UAVcast-Pro 6.5.3:sta alkaen). Alla olevissa taulukoissa on lueteltu tunnistetut ja testatut laitteet. Virtalähteistä, kytkennöistä ja ostovinkeistä katso [Laitevaatimukset](https://docs.uavmatrix.com/fi/get-started/hardware-requirements/).

## Aputietokoneet

| Piirilevy | Arkkitehtuuri | Sarjaportti TELEM-liitäntään | Huomioitavaa |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO-UART (`uart0`) | Paras videosuorituskyky. Jatkuva koodaus vaatii aktiivisen jäähdytyksen. |
| Raspberry Pi 4 | arm64 | GPIO-UART | Suositeltu monipuolinen valinta. |
| Raspberry Pi 3 | arm64 | GPIO-UART | Sopii telemetriaan ja yhteen kameraan kohtuullisilla asetuksilla. |
| Raspberry Pi Zero 2 W | arm64 | GPIO-UART | Toimii, mutta asennus on hidas ja video rajoittuu. Yksi kamera, matala resoluutio. |
| Raspberry Pi Compute Module | arm64 | Riippuu kantakortista | Asennusohjelman tuki korjattiin versiossa 6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` 40-nastaisessa liittimessä | USB-kamerat. Kameran palvelin ei käsittele Jetsonin CSI-kameroita, joten ne vaativat käsin kirjoitetun **Mukautetun putken**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, mallista riippuen | USB-kamerat. UART pitää ehkä ottaa käyttöön laitepuussa. |
| Banana Pi ja muut arm64-kortit | arm64 | Mallista riippuen | USB-kamerat. |
| x86-mini-PC, Intel NUC, kannettava | amd64 | USB-sarja-adapteri | USB-kamerat. |

> **Muut kuin Raspberry Pi -arm64-kortit**
>
> Jetson, Orange Pi, Banana Pi ja muut arm64-kortit, jotka eivät ole Raspberry Pi, vaativat UAVcast-Pro 6.5.3:n tai uudemman version. Vanhemmat asennusohjelmat pysähtyvät niillä viestiin *Device is not a Raspberry Pi*.

**Vain Raspberry Pi:** CSI-kamerat (rpicam/libcamera) vaativat Raspberry Pi:n. Pi:llä asennusohjelma ottaa UART:in käyttöön, poistaa sarjakonsolin ja Pi 3/4/Zero 2 W:ssä poistaa Bluetoothin käytöstä, jotta koko UART on vapaa.

## Käyttöjärjestelmät

| Käyttöjärjestelmä | Tila |
| --- | --- |
| Raspberry Pi OS (64-bit) | Suositeltu Raspberry Pi:llä. Vaaditaan CSI-kameroille. |
| Debian (64-bit) | Tuettu. |
| Ubuntu (64-bit), myös Raspberry Pi:lle tarkoitettu Ubuntu | Tuettu. CSI-kamerat eivät toimi Pi:llä Ubuntussa, koska Raspberry Pi:n kameraohjelmistoa ei ole paketoitu. USB-kamerat toimivat. |
| Mikä tahansa 32-bittinen käyttöjärjestelmä | **Ei tuettu.** Asennusohjelma pysähtyy viestiin *No installation candidate*. |

## Lentokontrollerit

UAVcast-Pro v6 toimii minkä tahansa MAVLink-lentokontrollerin kanssa USB:n tai TELEM-portin kautta: ArduPilot (Copter, Plane, Rover, VTOL ja muut ajoneuvotyypit) ja PX4, Pixhawk- ja Cube-perheen korteilla, Matek-, Holybro-, CUAV- ja muilla. Lentotilojen nimet ja tilapainikkeet Lentokartassa ja Fleet Managerissa noudattavat ArduPilotia. PX4:llä vaihda tilat maa-asemalta.

## Kamerat

| Tyyppi | Esimerkkejä | Huomioitavaa |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 ja 3, HQ Camera, muut libcamera-anturit (imx219, imx708 …) | Raspberry Pi OS tai Debian. Kaksi CSI-kameraa kortteihin, joissa on kaksi liitintä (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 ja useimmat UVC-verkkokamerat | Mikä tahansa käyttöjärjestelmä. |
| Verkkokamerat | IP-kamerat ja gimbalit RTSP:llä (H.264, H.265, MJPEG) | Lisätty [verkkokamerana](https://docs.uavmatrix.com/fi/uavcast-pro/camera/network-camera/). |
| Muut lähteet | HDMI-kaappaus | **Mukautetun putken** kautta. |

Enintään kaksi kameraa, joita vaihdetaan tai striimataan samaan aikaan. Ääni USB-mikrofonilta tai kameran sisäiseltä mikrofonilta.

## LTE / 4G-modeemit

| Tyyppi | Toimintatapa | Esimerkkejä |
| --- | --- | --- |
| **HiLink** | Modeemi on pieni reititin ja näkyy verkkosovittimena (ajurit `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Perinteinen (PPP)** | ModemManager hallitsee sitä. UAVcast-Pro yhdistää sen, valitsee APN:n ja muodostaa yhteyden uudelleen | Huawei E3372s, Quectel- ja Sierra Wireless -moduulit USB-sovittimissa |

Perinteisten modeemien pitää olla ModemManagerin tukemia. Katso [ModemManagerin tukemien laitteiden luettelo](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Valitse malli, jonka taajuusalueet vastaavat operaattoriasi.

## RTK-GPS-vastaanottimet

NTRIP-korjaukset vaativat lentokontrollerille RTK-yhteensopivan (kantoaaltovaiheen) vastaanottimen, esimerkiksi u-blox ZED-F9P -pohjaiset moduulit, CubePilot Here3+ tai Septentrio Mosaic. Tavalliset navigointimoduulit, kuten M8N, M9N tai M10, eivät voi käyttää RTK-korjauksia.

Source: https://docs.uavmatrix.com/fi/reference/supported-hardware/
