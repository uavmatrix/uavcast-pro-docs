# Maskinvarekrav

> Hvilken Raspberry Pi eller Linux-datamaskin, flykontroller, kamera og 4G/LTE-modem som fungerer med UAVcast-Pro, pluss krav til kabling, strøm og lagring.

UAVcast-Pro kjører på en 64-bit Linux-følgedatamaskin koblet til en MAVLink-flykontroller (ArduPilot eller PX4). Legg til et kamera for video og et 4G/LTE-modem for flyturer utenfor Wi-Fi-rekkevidde. En Raspberry Pi 4 eller 5 med et Pi-kamera og et USB-modem er det vanligste oppsettet.

## Følgedatamaskin

UAVcast-Pro installeres på et hvilket som helst **64-bit** Linux-kort eller én hvilken som helst PC med **arm64**- eller **amd64 (x86-64)**-prosessor, som kjører Raspberry Pi OS, Debian eller Ubuntu. 32-bit-systemer (`armv7l`, `i686`) støttes ikke.

| Kort | Status | Merknader |
| --- | --- | --- |
| Raspberry Pi 5 | Støttes | Ingen maskinvarebasert H.264-koder. Video kodes i programvare, så følg med på indikatoren **Systembelastning** på Kamera-siden ved høy oppløsning eller to strømmer. |
| Raspberry Pi 4 | Støttes, anbefales | God balanse mellom CPU, strømforbruk og pris. 2 GB RAM eller mer. |
| Raspberry Pi 3 / 3B+ | Støttes | Greit for telemetri og én 720p-strøm. Installasjonen tar omtrent 30 minutter. |
| Raspberry Pi Zero 2 W | Støttes | Minst og lettest. Installasjonen tar omtrent 30 minutter; hold videoen moderat. |
| Raspberry Pi Compute Module 3+/4 | Støttes | Samme som den tilsvarende Pi-modellen. |
| NVIDIA Jetson, Orange Pi, Banana Pi og andre arm64-kort | Støttes | Bruk leverandørens 64-bit Ubuntu- eller Debian-avbildning. UAVcast-Pro gjenkjenner disse kortene og foreslår deres seriellporter for flykontrolleren. Bruk et USB-kamera (CSI-kameraer til Raspberry Pi krever en Pi). |
| x86-64-PC (Intel NUC, minidatamaskin, bærbar PC) | Støttes | Bruker amd64-versjonen. USB-seriell-adaptere vises som `/dev/ttyUSB*` eller `/dev/ttyACM*`. |

Kjør `uname -m` på kortet for å sjekke arkitekturen. Du vil ha `aarch64` eller `x86_64`.

> **Arm64-kort som ikke er Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi og andre arm64-kort som ikke er en Raspberry Pi, trenger UAVcast-Pro 6.5.3 eller nyere. Eldre installasjonsprogrammer stopper på dem med *Device is not a Raspberry Pi*.

### Lagring

- **Minst 500 MB ledig** på rotdisken, ellers stopper installasjonsprogrammet. Et kort på 8 GB eller mer er det praktiske minimumet; bruk 32 GB eller mer hvis du tar opp video på dronen.
- Bruk et godt microSD-kort med A1/A2-klassifisering, eller start fra en SSD. Opptak kan også lagres på en USB-disk eller SSD (se [Opptak](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/)).

> **Lisensen er knyttet til lagringsenheten**
>
> UAVcast-Pro identifiserer en enhet med serienummeret til CPU-en pluss serienummeret til oppstartsdisken (SD-kort eller SSD). Å bytte til et nytt SD-kort teller som en ny enhet. Avregistrer den gamle enheten først. Se [Flytt lisensen til ny maskinvare](https://docs.uavmatrix.com/nb/get-started/license-activation/#move-to-new-hardware).

### Strøm

Raspberry Pi trenger en stabil **5,1 V**-forsyning som kan levere til Pi-en og alt som er koblet til USB-portene. Et 4G-modem kan trekke godt over 500 mA når det sender, og et USB-kamera legger til mer.

- Forsyn Pi-en fra en egen 5 V BEC eller regulator, dimensjonert for hele lasten. En flykontrollers TELEM- eller USB-port kan ikke forsyne Pi-en.
- Hvis modemet gjør at Pi-en får for lav spenning, forsyn den fra en strømforsynt USB-hub eller en egen 5 V-forsyning.
- Sjekk raden **Strømforsyning** på [dashbordet](https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/). *For lav spenning – bruk en sterkere strømforsyning* betyr at Pi-en har for lav spenning akkurat nå. *Redusert hastighet (varme eller strøm)* betyr at CPU-en strupes.

## Flykontroller

UAVcast-Pro fungerer med **alle MAVLink-flykontrollere**: ArduPilot (Copter, Plane, Rover, Sub) og PX4, på Pixhawk- og Cube-kortene, Matek, Holybro, CUAV, mRo og de fleste andre kort. MAVLink 2 anbefales.

Flymodusnavnene og modeknappene (i flykartet og i Fleet Manager) bruker ArduPilots moduser for Copter, Plane, Rover og Sub. På en PX4-flykontroller fungerer telemetri, video, videresending til bakkestasjoner, kartet og HUD-en på samme måte. Bruk bakkestasjonen din til å endre flymodus på PX4.

Koble den til på en av to måter:

| Forbindelse | Kabling | Når du bruker den |
| --- | --- | --- |
| **USB** | USB-kabel fra flykontrollerens USB-port til følgedatamaskinen. | Enklest. Ingen baudrate å stille inn. Bruk en kort kabel av god kvalitet. |
| **UART / Seriell** | TELEM-port TX → datamaskin RX, RX → datamaskin TX, GND → GND. Eller en USB-seriell (FTDI)-kabel. | Når USB-porten brukes til noe annet, eller for en renere installasjon. Aktiver MAVLink på den porten: `SERIALx_PROTOCOL = 2` (MAVLink2) på ArduPilot, `MAV_x_CONFIG` på PX4. |

**Bare Raspberry Pi:** GPIO-UART-en er `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Installasjonsprogrammet frigjør den for flykontrolleren: det slår av seriell innloggingskonsoll og, på Pi 3, 4 og Zero 2 W, flytter Bluetooth bort fra UART-en. Koble aldri flykontrollerens 5 V-pinne til Pi-en når begge har sin egen strømforsyning.

På andre kort bruker du kortets UART (for eksempel `ttyTHS*` på Jetson, `ttyS*` på Orange Pi) eller en USB-seriell-adapter.

| TELEM-port på flykontrolleren | GPIO-header på Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pinne 10 |
| RX | GPIO 14 (TXD), pinne 8 |
| GND | GND, for eksempel pinne 6 |

TX går alltid til RX. La 5 V-pinnen på TELEM-porten være ukoblet.

UAVcast-Pro finner porten og baudraten automatisk. Se [Koble til flykontrolleren](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/).

## Kameraer

| Kamera | Merknader |
| --- | --- |
| Raspberry Pi-kameramoduler (v1, v2, v3, HQ, Global Shutter) og andre libcamera-CSI-kameraer | Best forsinkelse. Raspberry Pi 5 og Compute Modules kan kjøre to CSI-kameraer. |
| USB (UVC)-webkameraer, for eksempel Logitech C920 eller C615 | Plug and play. Dukker opp som `/dev/video*`. |
| HDMI-kilder (GoPro, kamerastabilisatorer) | Via en HDMI-til-CSI-bro (vises som et CSI-kamera) eller en USB HDMI-opptaksstick (vises som et USB-kamera). |
| IP-kameraer og gimbaler med RTSP | Lagt til som [nettverkskamera](https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/). |
| Alt annet GStreamer kan lese | Via en [egendefinert pipeline](https://docs.uavmatrix.com/nb/uavcast-pro/camera/custom-pipeline/). |

To kameraer kan kjøre samtidig, enten byttet med en RC-kanal eller strømmet sammen. Se [To kameraer og RC-bytte](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/). For lyd fungerer en hvilken som helst USB-mikrofon eller et webkamera med innebygd mikrofon. Se [Lyd](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/).

## 4G/LTE-modemer

UAVcast-Pro støtter to typer USB-modem:

| Type | Slik fungerer den | Eksempler |
| --- | --- | --- |
| **HiLink** | Modemet er en liten ruter. Det vises som et nettverkskort (vanligvis `eth1` eller `usb0`) og kobler seg til av seg selv. Ingenting å konfigurere i UAVcast-Pro. | Huawei E3372**h** (HiLink-fastvare), E8372, de fleste LTE-USB-pinner med web-grensesnitt |
| **Tradisjonell (PPP)** | Styres av ModemManager og NetworkManager. UAVcast-Pro kobler det til, finner APN-en og kobler til igjen etter avbrudd. | Huawei E3372**s** (pinne-fastvare), Quectel EC25 / EG25 / EM06 og Sierra Wireless-moduler i en USB-adapter |

Alle modemer på [ModemManagers liste over støttede enheter](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) bør fungere som tradisjonelt modem. Bruk et SIM-kort med datapakke for ditt område, og sjekk om operatøren din blokkerer innkommende trafikk (en VPN løser dette). Se [Mobilmodem](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/).

## Bakkestasjonsdatamaskin

Enhver datamaskin som kjører Mission Planner, QGroundControl eller en annen MAVLink-bakkestasjon. Den mottar telemetri på UDP 14550 og video på UDP 5600 som standard. For video i Mission Planner må du ha GStreamer installert; QGroundControl har det innebygd.

Source: https://docs.uavmatrix.com/nb/get-started/hardware-requirements/
