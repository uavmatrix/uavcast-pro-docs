# Podržani hardver i OS

> Ploče, operativni sustavi, kontroleri leta, kamere, LTE modemi i RTK prijemnici koji rade s UAVcast-Pro v6: Raspberry Pi, Jetson i druge arm64 ploče te x86 računala.

UAVcast-Pro v6 radi na bilo kojem 64-bitnom Linux računalu s Raspberry Pi OS-om, Debianom ili Ubuntuom, na arhitekturi **arm64** ili **amd64** (arm64 ploče koje nisu Raspberry Pi, od UAVcast-Pro 6.5.3). Tablice ispod navode što je prepoznato i testirano. Za napajanje, ožičenje i savjete pri kupnji pogledajte [Zahtjevi za hardver](https://docs.uavmatrix.com/hr/get-started/hardware-requirements/).

## Pomoćna računala

| Ploča | Arhitektura | Serijski port za TELEM | Napomene |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Najbolje performanse za video. Za neprekidno enkodiranje potrebno je aktivno hlađenje. |
| Raspberry Pi 4 | arm64 | GPIO UART | Preporučen izbor za sve namjene. |
| Raspberry Pi 3 | arm64 | GPIO UART | Dobar za telemetriju i jednu kameru pri umjerenim postavkama. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Radi, ali instalacija traje dugo, a video je ograničen. Jedna kamera, niska razlučivost. |
| Raspberry Pi Compute Module | arm64 | Ovisi o nosivoj ploči | Podrška za instalacijski program ispravljena je u v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` na 40-pinskom zaglavlju | USB kamere. CSI kamere na Jetsonu ne obrađuje poslužitelj kamere, nego im treba ručno napisan **Prilagođeni cjevovod**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, ovisno o modelu | USB kamere. UART je možda potrebno omogućiti u device tree datoteci. |
| Banana Pi i ostale arm64 ploče | arm64 | Ovisno o modelu | USB kamere. |
| x86 mini računalo, Intel NUC, laptop | amd64 | USB-serijski adapter | USB kamere. |

> **Ploče arm64 koje nisu Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi i druge arm64 ploče koje nisu Raspberry Pi trebaju UAVcast-Pro 6.5.3 ili noviji. Stariji instalacijski programi na njima se zaustavljaju uz poruku *Device is not a Raspberry Pi*.

**Samo Raspberry Pi:** CSI kamere (rpicam/libcamera) zahtijevaju Raspberry Pi, a na Pi-ju instalacijski program uključuje UART, uklanja serijsku konzolu i na Pi 3/4/Zero 2 W isključuje Bluetooth, kako bi UART bio potpuno slobodan.

## Operativni sustavi

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Preporučen na Raspberry Pi-ju. Potreban za CSI kamere. |
| Debian (64-bit) | Podržan. |
| Ubuntu (64-bit), uključujući Ubuntu za Raspberry Pi | Podržan. CSI kamere na Pi-ju ne rade na Ubuntuu, jer za Ubuntu nije dostupan sustav za kameru Raspberry Pi; USB kamere rade. |
| Bilo koji 32-bitni OS | **Nije podržano.** Instalacijski program zaustavlja se uz poruku *No installation candidate*. |

## Kontroleri leta

UAVcast-Pro v6 radi s bilo kojim MAVLink kontrolerom leta preko USB-a ili TELEM porta: ArduPilot (Copter, Plane, Rover, VTOL i ostali tipovi vozila) i PX4, na pločama obitelji Pixhawk i Cube, Matek, Holybro, CUAV i drugima. Nazivi načina leta i gumbi za načine u karti leta i Fleet Manageru prate ArduPilot. S PX4 načine mijenjajte iz zemaljske stanice.

## Kamere

| Vrsta | Primjeri | Napomene |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 i 3, HQ Camera, drugi libcamera senzori (imx219, imx708 …) | Raspberry Pi OS ili Debian. Dvije CSI kamere na pločama s dva konektora (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 i većina UVC web kamera | Bilo koji OS. |
| Mrežne kamere | IP kamere i gimbali s RTSP-om (H.264, H.265, MJPEG) | Dodaju se kao [mrežna kamera](https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/). |
| Ostali izvori | HDMI capture kartice | Kroz postavku **Prilagođeni cjevovod**. |

Do dvije kamere, koje se mogu prebacivati ili slati istovremeno. Zvuk dolazi s USB mikrofona ili s ugrađenog mikrofona kamere.

## LTE / 4G modemi

| Vrsta | Kako radi | Primjeri |
| --- | --- | --- |
| **HiLink** | Modem je mali usmjernik i pojavljuje se kao mrežni adapter (upravljački programi `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradicionalni (PPP)** | Upravlja njime ModemManager; UAVcast-Pro ga povezuje, odabire APN i ponovno uspostavlja vezu | Huawei E3372s, Quectel i Sierra Wireless moduli na USB nosačima |

Tradicionalni modemi moraju biti podržani u ModemManageru: pogledajte [popis podržanih uređaja za ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Odaberite model čiji se pojasevi podudaraju s vašim mobilnim operaterom.

## RTK GPS prijemnici

Za NTRIP korekcije potreban je RTK prijemnik s mogućnošću mjerenja faze nosioca (carrier-phase) na kontroleru leta, na primjer moduli temeljeni na u-bloxu ZED-F9P, CubePilot Here3+ ili Septentrio Mosaic. Standardni navigacijski moduli poput M8N, M9N ili M10 ne mogu koristiti RTK korekcije.

Source: https://docs.uavmatrix.com/hr/reference/supported-hardware/
