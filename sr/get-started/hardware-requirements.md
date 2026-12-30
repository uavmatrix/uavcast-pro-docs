# Hardverski zahtevi

> Koji Raspberry Pi ili Linux računar, kontroler leta, kamera i 4G/LTE modem rade sa UAVcast-Pro, uz ožičenje, napajanje i zahteve za skladište.

UAVcast-Pro radi na 64-bitnom Linux pratećem računaru povezanom na bilo koji MAVLink kontroler leta (ArduPilot ili PX4). Dodajte kameru za video i 4G/LTE modem za letove van dometa Wi-Fi-ja. Najčešća postavka je Raspberry Pi 4 ili 5 sa Pi kamerom i USB modemom.

## Prateći računar

UAVcast-Pro se instalira na svaku **64-bitnu** Linux ploču ili PC sa **arm64** ili **amd64 (x86-64)** procesorom, na Raspberry Pi OS-u, Debian-u ili Ubuntu-u. 32-bitni sistemi (`armv7l`, `i686`) nisu podržani.

| Ploča | Status | Napomene |
| --- | --- | --- |
| Raspberry Pi 5 | Podržano | Nema hardverskog H.264 enkodera. Video se enkodira softverski, pa pratite indikator **Opterećenje sistema** na stranici Kamera kod visokih rezolucija ili dva strima. |
| Raspberry Pi 4 | Podržano, preporučeno | Dobar balans procesora, potrošnje i cene. 2 GB RAM-a ili više. |
| Raspberry Pi 3 / 3B+ | Podržano | Dovoljno dobar za telemetriju i jedan strim u 720p. Instalacija traje oko 30 minuta. |
| Raspberry Pi Zero 2 W | Podržano | Najmanji i najlakši. Instalacija traje oko 30 minuta; video držite umerenim. |
| Raspberry Pi Compute Module 3+/4 | Podržano | Isto kao odgovarajući Pi model. |
| NVIDIA Jetson, Orange Pi, Banana Pi i druge arm64 ploče | Podržano | Koristite 64-bitnu Ubuntu ili Debian sliku koju daje proizvođač. UAVcast-Pro prepoznaje ove ploče i predlaže njihove serijske portove za kontroler leta. Koristite USB kameru (CSI kamere zahtevaju Raspberry Pi). |
| x86-64 računar (Intel NUC, mini PC, laptop) | Podržano | Koristi amd64 verziju. USB serijski adapteri se pojavljuju kao `/dev/ttyUSB*` ili `/dev/ttyACM*`. |

Pokrenite `uname -m` na ploči da proverite arhitekturu. Treba vam `aarch64` ili `x86_64`.

> **Arm64 ploče koje nisu Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi i druge arm64 ploče koje nisu Raspberry Pi zahtevaju UAVcast-Pro 6.5.3 ili noviji. Stariji instalacioni programi se na njima zaustavljaju uz poruku *Device is not a Raspberry Pi*.

### Skladište

- **Najmanje 500 MB slobodno** na korenskom disku, inače instalacioni program prekida rad. Kartica od 8 GB ili veća je praktičan minimum; koristite 32 GB ili više ako snimate video na dronu.
- Koristite dobru microSD karticu sa oznakom A1/A2 ili pokrenite sistem sa SSD-a. Snimci se mogu čuvati i na USB disku ili SSD-u (pogledajte [Snimci](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/)).

> **Licenca je vezana za uređaj za skladište**
>
> UAVcast-Pro prepoznaje uređaj po serijskom broju procesora i serijskom broju diska sa kojeg se pokreće sistem (SD kartica ili SSD). Prelazak na novu SD karticu računa se kao novi uređaj. Najpre poništite registraciju starog. Pogledajte [Premeštanje licence na novi hardver](https://docs.uavmatrix.com/sr/get-started/license-activation/#move-to-new-hardware).

### Napajanje

Raspberry Pi-ju je potrebno stabilno napajanje od **5,1 V** koje može da izdrži Pi i sve što je priključeno na njegove USB portove. 4G modem u trenutku slanja može da uzme znatno preko 500 mA, a USB kamera dodaje još.

- Napajajte Pi iz zasebnog 5 V BEC-a ili regulatora dimenzionisanog za celo opterećenje. TELEM ili USB port kontrolera leta ne može da napaja Pi.
- Ako modem izaziva pad napona na Pi-ju, napajajte ga preko USB huba sa sopstvenim napajanjem ili iz zasebnog izvora od 5 V.
- Proverite red **Napajanje** na [Kontrolnoj tabli](https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/). *Napon je prenizak - koristite jače napajanje* znači da Pi u tom trenutku ima prenizak napon. *Usporeno (zbog toplote ili napajanja)* znači da procesor smanjuje brzinu.

## Kontroler leta

UAVcast-Pro radi sa **bilo kojim MAVLink kontrolerom leta**: ArduPilot (Copter, Plane, Rover, Sub) i PX4, na Pixhawk i Cube porodicama, Matek, Holybro, CUAV, mRo i većini drugih ploča. Preporučen je MAVLink 2.

Nazivi režima leta i dugmad za režime (na Mapi leta i u aplikaciji Fleet Manager) koriste režime ArduPilot-a za Copter, Plane, Rover i Sub. Na PX4 kontroleru leta telemetrija, video, prosleđivanje zemaljskim stanicama, mapa i HUD rade na isti način; režime leta na PX4 menjajte preko zemaljske stanice.

Povežite ga na jedan od dva načina:

| Veza | Ožičenje | Kada se koristi |
| --- | --- | --- |
| **USB** | USB kabl od USB porta kontrolera leta do pratećeg računara. | Najlakše. Ne podešava se brzina (baud). Koristite kratak kabl dobrog kvaliteta za podatke. |
| **UART / serijski** | TELEM port: TX → RX računara, RX → TX računara, GND → GND. Ili USB-serijski (FTDI) kabl. | Kada je USB port zauzet za nešto drugo ili za čišću instalaciju. Na tom portu uključite MAVLink: `SERIALx_PROTOCOL = 2` (MAVLink2) na ArduPilot-u, `MAV_x_CONFIG` na PX4. |

**Samo Raspberry Pi:** GPIO UART je `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Instalacioni program ga oslobađa za kontroler leta: isključuje serijsku prijavnu konzolu i, na Pi 3, 4 i Zero 2 W, premešta Bluetooth sa UART-a. Nikada ne povezujte 5 V pin kontrolera leta sa Pi-jem kada oba imaju sopstveno napajanje.

Na drugim pločama koristite UART te ploče (na primer `ttyTHS*` na Jetson-u, `ttyS*` na Orange Pi-ju) ili USB-serijski adapter.

| TELEM port kontrolera leta | GPIO konektor Raspberry Pi-ja |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, na primer pin 6 |

TX uvek ide na RX. 5 V pin TELEM porta ostavite nepovezan.

UAVcast-Pro sam pronalazi port i brzinu (baud). Pogledajte [Povezivanje kontrolera leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/).

## Kamere

| Kamera | Napomene |
| --- | --- |
| Kamere za Raspberry Pi (v1, v2, v3, HQ, Global Shutter) i druge libcamera CSI kamere | Najmanje kašnjenje. Raspberry Pi 5 i Compute Module mogu da rade sa dve CSI kamere. |
| USB (UVC) web kamere, na primer Logitech C920 ili C615 | Radi odmah po priključivanju. Prepoznaje se kao `/dev/video*`. |
| HDMI izvori (GoPro, gimbal sa kamerom) | Preko HDMI-u-CSI mosta (prepoznaje se kao CSI kamera) ili USB HDMI stika za snimanje (prepoznaje se kao USB kamera). |
| IP kamere i gimbali sa RTSP-om | Dodaju se kao [mrežna kamera](https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/). |
| Sve ostalo što GStreamer može da čita | Preko [prilagođenog pipeline-a](https://docs.uavmatrix.com/sr/uavcast-pro/camera/custom-pipeline/). |

Dve kamere mogu da rade istovremeno: mogu da se prebacuju preko RC kanala ili da se strimuju zajedno. Pogledajte [Dve kamere i RC prebacivanje](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/). Za zvuk radi svaki USB mikrofon ili web kamera sa ugrađenim mikrofonom. Pogledajte [Zvuk](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/).

## 4G/LTE modemi

UAVcast-Pro podržava dve vrste USB modema:

| Vrsta | Kako radi | Primeri |
| --- | --- | --- |
| **HiLink** | Modem je mali ruter. Prepoznaje se kao mrežna kartica (obično `eth1` ili `usb0`) i povezuje se sam. U programu UAVcast-Pro nema šta da se podešava. | Huawei E3372**h** (HiLink firmver), E8372, većina LTE USB stikova sa veb-interfejsom |
| **Tradicionalni (PPP)** | Upravlja njime ModemManager i NetworkManager. UAVcast-Pro ga povezuje, pronalazi APN i ponovo se povezuje posle prekida. | Huawei E3372**s** (firmver stika), Quectel EC25 / EG25 / EM06 i Sierra Wireless moduli u USB adapteru |

Svaki modem sa [spiska uređaja koje ModemManager podržava](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) bi trebalo da radi kao tradicionalni modem. Koristite SIM karticu sa paketom za prenos podataka za vaš region i proverite da li operater blokira dolazni saobraćaj (VPN to zaobilazi). Pogledajte [Mobilni modem](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/).

## Računar zemaljske stanice

Svaki računar na kojem radi Mission Planner, QGroundControl ili neka druga MAVLink zemaljska stanica. Podrazumevano prima telemetriju na UDP 14550, a video na UDP 5600. Za video u programu Mission Planner treba da je instaliran GStreamer; QGroundControl ga već ima ugrađenog.

Source: https://docs.uavmatrix.com/sr/get-started/hardware-requirements/
