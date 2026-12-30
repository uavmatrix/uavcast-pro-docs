# Podržan hardver

> Ploče, operativni sistemi, kontroleri leta, kamere, 4G/LTE modemi i RTK prijemnici koji rade sa UAVcast-Pro v6: Raspberry Pi, Jetson i druge arm64 ploče, i x86 računari.

UAVcast-Pro v6 radi na svakom 64-bitnom Linux računaru koji koristi Raspberry Pi OS, Debian ili Ubuntu, na **arm64** ili **amd64** arhitekturi (arm64 ploče koje nisu Raspberry Pi od UAVcast-Pro 6.5.3). Tabele ispod navode ono što se prepoznaje i testira. Za napajanje, ožičenje i savete pri kupovini pogledajte [Hardverski zahtevi](https://docs.uavmatrix.com/sr/get-started/hardware-requirements/).

## Prateći računari

| Ploča | Arhitektura | Serijski port za TELEM | Napomene |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Najbolje performanse videa. Za neprekidno enkodiranje potrebno je aktivno hlađenje. |
| Raspberry Pi 4 | arm64 | GPIO UART | Preporučen za sve namene. |
| Raspberry Pi 3 | arm64 | GPIO UART | Dovoljno dobar za telemetriju i jednu kameru pri umerenim podešavanjima. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Radi, ali se sporo instalira i ograničen je za video. Jedna kamera, niska rezolucija. |
| Raspberry Pi Compute Module | arm64 | Zavisi od nosive ploče | Podrška za instalaciju popravljena u v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` na 40-pinskom konektoru | USB kamere. CSI kamere za Jetson ne obrađuje server kamere; za njih je potreban ručno napisan **Prilagođeni pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, zavisi od modela | USB kamere. UART možda treba uključiti u stablu uređaja (device tree). |
| Banana Pi i druge arm64 ploče | arm64 | Zavisi od modela | USB kamere. |
| x86 mini PC, Intel NUC, laptop | amd64 | USB-serijski adapter | USB kamere. |

> **Arm64 ploče koje nisu Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi i druge arm64 ploče koje nisu Raspberry Pi zahtevaju UAVcast-Pro 6.5.3 ili noviji. Stariji instalacioni programi se na njima zaustavljaju uz poruku *Device is not a Raspberry Pi*.

**Samo Raspberry Pi:** CSI kamere (rpicam/libcamera) zahtevaju Raspberry Pi. Na Pi-ju instalacioni program uključuje UART, uklanja serijsku konzolu i, na Pi 3/4/Zero 2 W, isključuje Bluetooth da bi ceo UART bio slobodan.

## Operativni sistemi

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Preporučen na Raspberry Pi-ju. Potreban za CSI kamere. |
| Debian (64-bit) | Podržan. |
| Ubuntu (64-bit), uključujući Ubuntu za Raspberry Pi | Podržan. CSI kamere na Pi-ju ne rade na Ubuntu-u, jer stek za Raspberry Pi kameru nije upakovan; USB kamere rade. |
| Bilo koji 32-bitni OS | **Nije podržan.** Instalacioni program se zaustavlja uz poruku *No installation candidate*. |

## Kontroleri leta

UAVcast-Pro v6 radi sa bilo kojim MAVLink kontrolerom leta preko USB-a ili TELEM porta: ArduPilot (Copter, Plane, Rover, VTOL i druge vrste letelica) i PX4, na pločama porodica Pixhawk i Cube, Matek, Holybro, CUAV i drugima. Nazivi režima leta i dugmad za režime na mapi leta i u aplikaciji Fleet Manager prate ArduPilot; sa PX4 režime menjajte preko zemaljske stanice.

## Kamere

| Vrsta | Primeri | Napomene |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 i 3, HQ Camera, druge libcamera senzore (imx219, imx708 …) | Raspberry Pi OS ili Debian. Dve CSI kamere na pločama sa dva konektora (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 i većina UVC web kamera | Bilo koji OS. |
| Mrežne kamere | IP kamere i gimbali sa RTSP-om (H.264, H.265, MJPEG) | Dodaju se kao [mrežna kamera](https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/). |
| Ostali izvori | HDMI snimanje | Preko **Prilagođenog pipeline-a**. |

Do dve kamere, prebacivane ili strimovane istovremeno. Zvuk sa USB mikrofona ili ugrađenog mikrofona kamere.

## LTE / 4G modemi

| Vrsta | Kako radi | Primeri |
| --- | --- | --- |
| **HiLink** | Modem je mali ruter i prikazuje se kao mrežni adapter (drajveri `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradicionalni (PPP)** | Upravlja njime ModemManager; UAVcast-Pro ga povezuje, bira APN i ponovo se povezuje | Huawei E3372s, Quectel i Sierra Wireless moduli na USB nosačima |

Tradicionalni modem mora da bude podržan u ModemManager-u: pogledajte [spisak uređaja koje ModemManager podržava](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Izaberite model čiji opsezi odgovaraju vašem operateru.

## RTK GPS prijemnici

NTRIP korekcije zahtevaju RTK prijemnik (sa merenjem faze nosioca) na kontroleru leta, na primer module zasnovane na u-blox ZED-F9P, CubePilot Here3+ ili Septentrio Mosaic. Standardni navigacioni moduli, kao što su M8N, M9N ili M10, ne mogu da koriste RTK korekcije.

Source: https://docs.uavmatrix.com/sr/reference/supported-hardware/
