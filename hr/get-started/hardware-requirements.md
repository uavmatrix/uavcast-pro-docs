# Hardverski zahtjevi

> Koje Raspberry Pi ili Linux računalo, kontroler leta, kamera i 4G/LTE modem rade s UAVcast-Pro, uz ožičenje, napajanje i zahtjeve za pohranu.

UAVcast-Pro radi na 64-bitnom Linux pomoćnom računalu spojenom na bilo koji MAVLink kontroler leta (ArduPilot ili PX4). Dodajte kameru za video i 4G/LTE modem za letove izvan dometa Wi-Fi mreže. Najčešća postava je Raspberry Pi 4 ili 5 s Pi kamerom i USB modemom.

## Pomoćno računalo

UAVcast-Pro se instalira na bilo koju **64-bitnu** Linux ploču ili računalo s **arm64** ili **amd64 (x86-64)** procesorom, s Raspberry Pi OS-om, Debianom ili Ubuntuom. 32-bitni sustavi (`armv7l`, `i686`) nisu podržani.

| Ploča | Status | Napomene |
| --- | --- | --- |
| Raspberry Pi 5 | Podržano | Nema hardverskog H.264 enkodera. Video se kodira softverski, zato pazite na pokazatelj **Opterećenje sustava** na stranici Kamera kod visokih razlučivosti ili dva toka. |
| Raspberry Pi 4 | Podržano, preporučeno | Dobar omjer procesora, potrošnje i cijene. 2 GB RAM-a ili više. |
| Raspberry Pi 3 / 3B+ | Podržano | Dovoljno za telemetriju i jedan 720p tok. Instalacija traje oko 30 minuta. |
| Raspberry Pi Zero 2 W | Podržano | Najmanji i najlakši. Instalacija traje oko 30 minuta; video neka bude umjeren. |
| Raspberry Pi Compute Module 3+/4 | Podržano | Isto kao odgovarajući Pi model. |
| NVIDIA Jetson, Orange Pi, Banana Pi i druge arm64 ploče | Podržano | Koristite 64-bitnu Ubuntu ili Debian sliku proizvođača. UAVcast-Pro prepoznaje ove ploče i predlaže njihove serijske portove za kontroler leta. Upotrijebite USB kameru (CSI kamere zahtijevaju Raspberry Pi). |
| x86-64 PC (Intel NUC, mini PC, laptop) | Podržano | Koristi amd64 verziju. USB serijski adapteri pojavljuju se kao `/dev/ttyUSB*` ili `/dev/ttyACM*`. |

Na ploči pokrenite `uname -m` za provjeru arhitekture. Trebate dobiti `aarch64` ili `x86_64`.

> **Arm64 ploče koje nisu Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi i druge arm64 ploče koje nisu Raspberry Pi trebaju UAVcast-Pro 6.5.3 ili noviji. Stariji instaleri na njima zaustavljaju se s porukom *Device is not a Raspberry Pi*.

### Pohrana

- **Najmanje 500 MB slobodno** na korijenskom disku, inače se instalacija zaustavlja. Kartica od 8 GB ili veća praktičan je minimum; ako na dronu snimate video, koristite 32 GB ili više.
- Koristite dobru microSD karticu s oznakom A1 ili A2 ili pokrenite sustav s SSD-a. Snimke se mogu spremati i na USB pogon ili SSD (vidi [Snimke](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/)).

> **Licenca je vezana uz uređaj za pohranu**
>
> UAVcast-Pro prepoznaje uređaj po serijskom broju procesora i serijskom broju diska s kojeg se pokreće (SD kartica ili SSD). Prelazak na novu SD karticu broji se kao novi uređaj. Prvo odjavite stari uređaj. Vidi [Prijenos na novi hardver](https://docs.uavmatrix.com/hr/get-started/license-activation/#move-to-new-hardware).

### Napajanje

Raspberry Pi treba stabilno napajanje od **5,1 V** koje može podnijeti Pi i sve što je spojeno na njegove USB portove. 4G modem pri slanju može trošiti znatno više od 500 mA, a USB kamera dodaje još.

- Napajajte Pi iz zasebnog 5 V BEC-a ili regulatora dimenzioniranog za cijelo opterećenje. TELEM ili USB port kontrolera leta ne može napajati Pi.
- Ako modem izaziva pad napona i Pi se gasi, napajajte ga preko USB huba s vlastitim napajanjem ili iz zasebnog 5 V izvora.
- Provjerite redak **Napajanje** na [Nadzornoj ploči](https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/). *Prenizak napon - upotrijebite jače napajanje* znači da na Pi-ju trenutno nema dovoljno napona. *Usporeno (toplina ili napajanje)* znači da se procesor usporava.

## Kontroler leta

UAVcast-Pro radi s **bilo kojim MAVLink kontrolerom leta**: ArduPilot (Copter, Plane, Rover, Sub) i PX4, na pločama obitelji Pixhawk i Cube, Matek, Holybro, CUAV, mRo i većini drugih ploča. Preporučuje se MAVLink 2.

Nazivi načina leta i gumbi za načine (na karti leta i u Fleet Manageru) koriste ArduPilotove načine za Copter, Plane, Rover i Sub. Uz kontroler leta PX4 telemetrija, video, slanje zemaljskim stanicama, karta i HUD rade jednako. Načine leta PX4 mijenjajte u zemaljskoj stanici.

Spojite ga na jedan od dva načina:

| Veza | Ožičenje | Kada koristiti |
| --- | --- | --- |
| **USB** | USB kabel od USB porta kontrolera leta do pomoćnog računala. | Najlakše. Ne treba postavljati brzinu prijenosa. Upotrijebite kratak, kvalitetan kabel za podatke. |
| **UART / serijski** | TELEM port: TX na RX računala, RX na TX računala, GND na GND. Ili USB-serijski (FTDI) kabel. | Kad je USB port zauzet za nešto drugo ili za čišću instalaciju. Omogućite MAVLink na tom portu: `SERIALx_PROTOCOL = 2` (MAVLink2) na ArduPilotu, `MAV_x_CONFIG` na PX4. |

**Samo Raspberry Pi:** GPIO UART je `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Instalater ga oslobađa za kontroler leta: isključuje serijsku konzolu za prijavu i na Pi 3, 4 i Zero 2 W premješta Bluetooth s UART-a. Ako oba imaju vlastito napajanje, nikada ne spajajte 5 V pin kontrolera leta na Pi.

Na drugim pločama upotrijebite UART ploče (na primjer `ttyTHS*` na ploči Jetson, `ttyS*` na ploči Orange Pi) ili USB-serijski adapter.

| TELEM port kontrolera leta | GPIO header Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, na primjer pin 6 |

TX uvijek ide na RX. 5 V pin TELEM porta ostavite nespojen.

UAVcast-Pro sam pronalazi port i brzinu prijenosa. Vidi [Spajanje kontrolera leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/).

## Kamere

| Kamera | Napomene |
| --- | --- |
| Raspberry Pi kamerski moduli (v1, v2, v3, HQ, Global Shutter) i druge libcamera CSI kamere | Najmanja latencija. Raspberry Pi 5 i Compute Module mogu raditi s dvije CSI kamere. |
| USB (UVC) web kamere, na primjer Logitech C920 ili C615 | Radi odmah nakon spajanja. Pojavljuje se kao `/dev/video*`. |
| HDMI izvori (GoPro, kamere na gimbalu) | Preko HDMI-u-CSI mosta (pojavljuje se kao CSI kamera) ili USB HDMI hvatača (pojavljuje se kao USB kamera). |
| IP kamere i gimbali s RTSP-om | Dodaju se kao [mrežna kamera](https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/). |
| Sve ostalo što GStreamer može čitati | Preko [prilagođenog cjevovoda](https://docs.uavmatrix.com/hr/uavcast-pro/camera/custom-pipeline/). |

Dvije kamere mogu raditi istovremeno, ili se prebacuju RC kanalom ili se zajedno šalju. Vidi [Dvije kamere i prebacivanje RC-om](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/). Za zvuk radi bilo koji USB mikrofon ili web kamera s ugrađenim mikrofonom. Vidi [Zvuk](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/).

## 4G/LTE modemi

UAVcast-Pro podržava dvije vrste USB modema:

| Vrsta | Kako radi | Primjeri |
| --- | --- | --- |
| **HiLink** | Modem je mali router. Pojavljuje se kao mrežna kartica (obično `eth1` ili `usb0`) i povezuje se sam. U UAVcast-Pro ništa ne treba podešavati. | Huawei E3372**h** (HiLink firmver), E8372, većina LTE USB stickova s web sučeljem |
| **Tradicionalni (PPP)** | Upravljaju njime ModemManager i NetworkManager. UAVcast-Pro ga spaja, pronalazi APN i ponovno se spaja nakon prekida. | Huawei E3372**s** (firmver za stick), Quectel EC25 / EG25 / EM06 i Sierra Wireless moduli u USB adapteru |

Svaki modem s [popisa podržanih uređaja ModemManagera](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) trebao bi raditi kao tradicionalni modem. Koristite SIM s podatkovnim paketom za vašu regiju i provjerite blokira li mobilni operater dolazni promet (VPN to zaobilazi). Vidi [Mobilni modem](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/).

## Računalo zemaljske stanice

Svako računalo na kojem radi Mission Planner, QGroundControl ili neka druga MAVLink zemaljska stanica. Prema zadanim postavkama prima telemetriju na UDP 14550, a video na UDP 5600. Za video u Mission Planneru treba instaliran GStreamer; QGroundControl ga ima ugrađenog.

Source: https://docs.uavmatrix.com/hr/get-started/hardware-requirements/
