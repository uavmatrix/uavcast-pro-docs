# Hardwarekrav

> Hvilken Raspberry Pi eller Linux-computer, flycontroller, kamera og 4G/LTE-modem der virker med UAVcast-Pro, samt krav til kabling, strøm og lager.

UAVcast-Pro kører på en 64-bit Linux-companion-computer, der er forbundet til en MAVLink-flycontroller (ArduPilot eller PX4). Tilføj et kamera til video og et 4G/LTE-modem til flyvninger uden for Wi-Fi-rækkevidde. En Raspberry Pi 4 eller 5 med et Pi-kamera og et USB-modem er den mest almindelige opsætning.

## Companion-computer

UAVcast-Pro kan installeres på ethvert **64-bit** Linux-kort eller pc med en **arm64**- eller **amd64 (x86-64)**-processor, der kører Raspberry Pi OS, Debian eller Ubuntu. 32-bit-systemer (`armv7l`, `i686`) understøttes ikke.

| Kort | Status | Noter |
| --- | --- | --- |
| Raspberry Pi 5 | Understøttet | Ingen hardwareindbygget H.264-encoder. Video kodes i software, så hold øje med indikatoren **Systembelastning** på siden Kamera ved høje opløsninger eller to streams. |
| Raspberry Pi 4 | Understøttet, anbefalet | God balance mellem processor, strømforbrug og pris. 2 GB RAM eller mere. |
| Raspberry Pi 3 / 3B+ | Understøttet | Fint til telemetri og en 720p-stream. Installationen tager ca. 30 minutter. |
| Raspberry Pi Zero 2 W | Understøttet | Den mindste og letteste. Installationen tager ca. 30 minutter; hold videoen moderat. |
| Raspberry Pi Compute Module 3+/4 | Understøttet | Samme som den tilsvarende Pi-model. |
| NVIDIA Jetson, Orange Pi, Banana Pi og andre arm64-kort | Understøttet | Brug leverandørens 64-bit Ubuntu- eller Debian-image. UAVcast-Pro genkender disse kort og foreslår deres serielle porte til flycontrolleren. Brug et USB-kamera (CSI-kameraer til Raspberry Pi virker kun på en Pi). |
| x86-64-pc (Intel NUC, minipc, laptop) | Understøttet | Bruger amd64-builden. USB-seriel-adaptere vises som `/dev/ttyUSB*` eller `/dev/ttyACM*`. |

Kør `uname -m` på kortet for at tjekke arkitekturen. Du skal få `aarch64` eller `x86_64`.

> **Arm64-kort uden Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi og andre arm64-kort, der ikke er en Raspberry Pi, kræver UAVcast-Pro 6.5.3 eller nyere. Ældre installationsprogrammer stopper på dem med *Device is not a Raspberry Pi*.

### Lager

- **Mindst 500 MB ledig plads** på roddisken, ellers stopper installationsprogrammet. Et 8 GB-kort eller større er det praktiske minimum; brug 32 GB eller mere, hvis du optager video på dronen.
- Brug et godt microSD-kort med A1/A2-klassificering, eller start fra en SSD. Optagelser kan også gemmes på et USB-drev eller en SSD (se [Optagelser](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/)).

> **Licensen er knyttet til lagerenheden**
>
> UAVcast-Pro identificerer en enhed ud fra CPU'ens serienummer plus serienummeret på startdisken (SD-kort eller SSD). Skifter du til et nyt SD-kort, tæller det som en ny enhed. Afregistrer den gamle enhed først. Se [Flyt licensen til ny hardware](https://docs.uavmatrix.com/da/get-started/license-activation/#move-to-new-hardware).

### Strøm

Raspberry Pi'en har brug for en stabil forsyning på **5,1 V**, der kan bære Pi'en og alt det, der sidder på dens USB-porte. Et 4G-modem kan trække langt over 500 mA, når det sender, og et USB-kamera lægger mere til.

- Forsyn Pi'en fra en dedikeret 5 V BEC eller regulator, der er dimensioneret til hele belastningen. En flycontrollers TELEM- eller USB-port kan ikke forsyne Pi'en.
- Hvis modemmet får Pi'en til at miste spænding, så forsyn den fra et strømforsynet USB-hub eller en separat 5 V-forsyning.
- Tjek rækken **Strømforsyning** på [Dashboard](https://docs.uavmatrix.com/da/uavcast-pro/dashboard/). *Spændingen er for lav – brug en kraftigere strømforsyning* betyder, at Pi'en lige nu har for lav spænding. *Nedsat hastighed (varme eller strøm)* betyder, at processoren sætter farten ned.

## Flycontroller

UAVcast-Pro virker med **enhver MAVLink-flycontroller**: ArduPilot (Copter, Plane, Rover, Sub) og PX4, på Pixhawk- og Cube-familierne, Matek, Holybro, CUAV, mRo og de fleste andre kort. MAVLink 2 anbefales.

Flyvetilstandsnavnene og tilstandsknapperne (i Flykortet og i Fleet Manager) bruger ArduPilots tilstande for Copter, Plane, Rover og Sub. På en PX4-flycontroller fungerer telemetri, video, routing til jordstationer, kortet og HUD'et på samme måde; brug din jordstation til at skifte PX4-flyvetilstande.

Tilslut den på en af to måder:

| Forbindelse | Kabling | Hvornår du skal bruge den |
| --- | --- | --- |
| **USB** | USB-kabel fra flycontrollerens USB-port til companion-computeren. | Nemmest. Ingen baudrate at indstille. Brug et kort, godt datakabel. |
| **UART / Serial** | TELEM-port TX → computer RX, RX → computer TX, GND → GND. Eller et USB-seriel-kabel (FTDI). | Når USB-porten bruges til noget andet, eller for en renere installation. Aktivér MAVLink på den port: `SERIALx_PROTOCOL = 2` (MAVLink2) på ArduPilot, `MAV_x_CONFIG` på PX4. |

**Kun Raspberry Pi:** GPIO-UART'en er `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Installationsprogrammet frigør den til flycontrolleren: det slår den serielle login-konsol fra og flytter, på Pi 3, 4 og Zero 2 W, Bluetooth væk fra UART'en. Tilslut aldrig flycontrollerens 5 V-ben til Pi'en, når begge har deres egen forsyning.

På andre kort bruger du kortets UART (for eksempel `ttyTHS*` på Jetson, `ttyS*` på Orange Pi) eller en USB-seriel-adapter.

| TELEM-port på flycontrolleren | GPIO-header på Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), ben 10 |
| RX | GPIO 14 (TXD), ben 8 |
| GND | GND, for eksempel ben 6 |

TX går altid til RX. Lad TELEM-portens 5 V-ben stå uforbundet.

UAVcast-Pro finder porten og baudraten automatisk. Se [Tilslut flycontrolleren](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/).

## Kameraer

| Kamera | Noter |
| --- | --- |
| Raspberry Pi-kameramoduler (v1, v2, v3, HQ, Global Shutter) og andre libcamera-CSI-kameraer | Bedste latens. Raspberry Pi 5 og Compute Modules kan køre to CSI-kameraer. |
| USB (UVC)-webkameraer, for eksempel Logitech C920 eller C615 | Sæt det i og brug det. Registreres som `/dev/video*`. |
| HDMI-kilder (GoPro, kamera-gimbals) | Via en HDMI-til-CSI-bro (vises som et CSI-kamera) eller en USB-HDMI-capture-stick (vises som et USB-kamera). |
| IP-kameraer og gimbals med RTSP | Tilføjet som [netværkskamera](https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/). |
| Alt andet, som GStreamer kan læse | Via en [brugerdefineret pipeline](https://docs.uavmatrix.com/da/uavcast-pro/camera/custom-pipeline/). |

To kameraer kan køre samtidig, enten skiftet fra en RC-kanal eller streamet sammen. Se [To kameraer og RC-skift](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/). Til lyd virker enhver USB-mikrofon eller et webkamera med indbygget mikrofon. Se [Lyd](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/).

## 4G/LTE-modemer

UAVcast-Pro understøtter to typer USB-modem:

| Type | Sådan virker det | Eksempler |
| --- | --- | --- |
| **HiLink** | Modemmet er en lille router. Det vises som et netværkskort (typisk `eth1` eller `usb0`) og forbinder sig selv. Der er intet at konfigurere i UAVcast-Pro. | Huawei E3372**h** (HiLink-firmware), E8372, de fleste USB-dongler med webgrænseflade |
| Traditionel (PPP) | Styres af ModemManager og NetworkManager. UAVcast-Pro forbinder modemmet, finder APN'en og genopretter forbindelsen efter afbrydelser. | Huawei E3372**s** (stick-firmware), Quectel EC25 / EG25 / EM06 og Sierra Wireless-moduler i en USB-adapter |

Ethvert modem på [ModemManagers liste over understøttede enheder](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) bør virke som et modem af typen Traditionel (PPP). Brug et SIM-kort med et datasabonnement til dit område, og tjek, om dit teleselskab blokerer indgående trafik (en VPN løser det). Se [Mobilmodem](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/).

## Jordstationscomputer

Enhver computer, der kører Mission Planner, QGroundControl eller en anden MAVLink-jordstation. Den modtager telemetri på UDP 14550 og video på UDP 5600 som standard. Til video i Mission Planner skal GStreamer være installeret; QGroundControl har det indbygget.

Source: https://docs.uavmatrix.com/da/get-started/hardware-requirements/
