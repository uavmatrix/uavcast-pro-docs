# Cerințe hardware

> Ce calculator Raspberry Pi sau Linux, ce controler de zbor, ce cameră și ce modem 4G/LTE funcționează cu UAVcast-Pro, plus cerințele de cablaj, alimentare și stocare.

UAVcast-Pro rulează pe un calculator companion Linux pe 64 de biți, conectat la orice controler de zbor MAVLink (ArduPilot sau PX4). Adăugați o cameră pentru video și un modem 4G/LTE pentru zboruri dincolo de raza Wi-Fi. Cea mai frecventă configurație este un Raspberry Pi 4 sau 5 cu o cameră Pi și un modem USB.

## Calculator companion

UAVcast-Pro se instalează pe orice placă sau PC Linux **pe 64 de biți**, cu procesor **arm64** sau **amd64 (x86-64)**, care rulează Raspberry Pi OS, Debian sau Ubuntu. Sistemele pe 32 de biți (`armv7l`, `i686`) nu sunt acceptate.

| Placă | Stare | Observații |
| --- | --- | --- |
| Raspberry Pi 5 | Acceptată | Nu are encoder H.264 hardware. Video-ul se codifică pe program, așa că urmăriți indicatorul **Încărcarea sistemului** de pe pagina Cameră la rezoluții mari sau cu două fluxuri. |
| Raspberry Pi 4 | Acceptată, recomandată | Echilibru bun între procesor, consum și preț. 2 GB RAM sau mai mult. |
| Raspberry Pi 3 / 3B+ | Acceptată | Suficientă pentru telemetrie și un flux 720p. Instalarea durează aproximativ 30 de minute. |
| Raspberry Pi Zero 2 W | Acceptată | Cea mai mică și cea mai ușoară. Instalarea durează aproximativ 30 de minute; păstrați video-ul modest. |
| Raspberry Pi Compute Module 3+/4 | Acceptat | La fel ca modelul Pi corespunzător. |
| NVIDIA Jetson, Orange Pi, Banana Pi și alte plăci arm64 | Acceptate | Folosiți imaginea de 64 de biți Ubuntu sau Debian a producătorului. UAVcast-Pro recunoaște aceste plăci și le sugerează porturile seriale pentru controlerul de zbor. Folosiți o cameră USB (camerele CSI ale Raspberry Pi necesită un Pi). |
| PC x86-64 (Intel NUC, mini PC, laptop) | Acceptat | Folosește versiunea amd64. Adaptoarele seriale USB apar ca `/dev/ttyUSB*` sau `/dev/ttyACM*`. |

Rulați `uname -m` pe placă pentru a verifica arhitectura. Trebuie să vedeți `aarch64` sau `x86_64`.

> **Plăci arm64 care nu sunt Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi și alte plăci arm64 care nu sunt Raspberry Pi necesită UAVcast-Pro 6.5.3 sau mai nou. Programele de instalare mai vechi se opresc pe ele, cu mesajul *Device is not a Raspberry Pi*.

### Stocare

- **Minimum 500 MB liberi** pe discul principal, altfel programul de instalare se oprește. Un card de 8 GB sau mai mare este minimul practic; folosiți 32 GB sau mai mult dacă înregistrați video pe dronă.
- Folosiți un card microSD bun, de clasă A1/A2, sau porniți de pe un SSD. Înregistrările pot merge și pe o unitate USB sau pe un SSD (vezi [Înregistrări](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/)).

> **Licența este legată de dispozitivul de stocare**
>
> UAVcast-Pro identifică un dispozitiv după numărul de serie al procesorului, plus numărul de serie al discului de boot (card SD sau SSD). Trecerea pe un card SD nou înseamnă un dispozitiv nou. Anulați întâi înregistrarea celui vechi. Vezi [Mutarea licenței pe alt hardware](https://docs.uavmatrix.com/ro/get-started/license-activation/#move-to-new-hardware).

### Alimentare

Raspberry Pi are nevoie de o sursă stabilă de **5.1 V**, care să poată alimenta Pi-ul și tot ce este conectat la porturile lui USB. Un modem 4G poate consuma mult peste 500 mA când transmite, iar o cameră USB adaugă și mai mult.

- Alimentați Pi-ul de la un BEC sau regulator de 5 V dedicat, dimensionat pentru întreaga sarcină. Portul TELEM sau USB al controlerului de zbor nu poate alimenta Pi-ul.
- Dacă modemul scade tensiunea Pi-ului, alimentați-l de la un hub USB cu sursă proprie sau de la o sursă separată de 5 V.
- Verificați rândul **Sursa de alimentare** de pe [Panoul de control](https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/). *Tensiune prea mică – folosește o sursă mai puternică* înseamnă că Pi-ul are tensiune prea mică chiar în acel moment. *Încetinită (căldură sau alimentare)* înseamnă că procesorul încetinește.

## Controler de zbor

UAVcast-Pro funcționează cu **orice controler de zbor MAVLink**: ArduPilot (Copter, Plane, Rover, Sub) și PX4, de pe familiile Pixhawk și Cube, Matek, Holybro, CUAV, mRo și majoritatea celorlalte plăci. Se recomandă MAVLink 2.

Numele modurilor de zbor și butoanele de mod (din Harta zborului și din Fleet Manager) folosesc modurile ArduPilot pentru Copter, Plane, Rover și Sub. Pe un controler de zbor PX4, telemetria, video-ul, trimiterea către stațiile la sol, harta și HUD-ul funcționează la fel; folosiți stația la sol ca să schimbați modurile de zbor PX4.

Conectați controlerul în unul din două moduri:

| Legătură | Cablaj | Când se folosește |
| --- | --- | --- |
| **USB** | Cablu USB de la portul USB al controlerului de zbor la calculatorul companion. | Cel mai simplu. Nu trebuie setată rata baud. Folosiți un cablu de date scurt și de calitate. |
| **UART / Serial** | TX din portul TELEM → RX al calculatorului, RX → TX al calculatorului, GND → GND. Sau un cablu USB-serial (FTDI). | Când portul USB este folosit pentru altceva sau pentru o instalare mai curată. Activați MAVLink pe acel port: `SERIALx_PROTOCOL = 2` (MAVLink2) pe ArduPilot, `MAV_x_CONFIG` pe PX4. |

**Doar Raspberry Pi:** UART-ul GPIO este `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Programul de instalare îl eliberează pentru controlerul de zbor: dezactivează consola de conectare pe serial și, pe Pi 3, 4 și Zero 2 W, mută Bluetooth de pe UART. Nu conectați niciodată pinul de 5 V al controlerului de zbor la Pi când ambele au propria alimentare.

Pe alte plăci, folosiți UART-ul plăcii (de exemplu `ttyTHS*` pe Jetson, `ttyS*` pe Orange Pi) sau un adaptor USB-serial.

| Port TELEM al controlerului de zbor | Conector GPIO al Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pinul 10 |
| RX | GPIO 14 (TXD), pinul 8 |
| GND | GND, de exemplu pinul 6 |

TX se leagă întotdeauna la RX. Lăsați nelegat pinul de 5 V al portului TELEM.

UAVcast-Pro găsește singur portul și rata baud. Vezi [Conectarea controlerului de zbor](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/).

## Camere

| Cameră | Observații |
| --- | --- |
| Module cameră Raspberry Pi (v1, v2, v3, HQ, Global Shutter) și alte camere CSI libcamera | Cea mai mică latență. Raspberry Pi 5 și Compute Modules pot rula două camere CSI. |
| Webcamere USB (UVC), cum sunt Logitech C920 sau C615 | Plug and play. Apar ca `/dev/video*`. |
| Surse HDMI (GoPro, gimbaluri cu cameră) | Printr-un convertor HDMI-CSI (apare ca o cameră CSI) sau printr-un stick de captură HDMI USB (apare ca o cameră USB). |
| Camere IP și gimbaluri cu RTSP | Adăugate ca [cameră de rețea](https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/). |
| Orice altceva pe care îl poate citi GStreamer | Printr-un [pipeline personalizat](https://docs.uavmatrix.com/ro/uavcast-pro/camera/custom-pipeline/). |

Două camere pot funcționa în același timp, fie comutate de pe un canal RC, fie transmise împreună. Vezi [Două camere și comutarea RC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/). Pentru sunet, orice microfon USB sau o webcameră cu microfon încorporat funcționează. Vezi [Audio](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/).

## Modemuri 4G/LTE

UAVcast-Pro acceptă două tipuri de modem USB:

| Tip | Cum funcționează | Exemple |
| --- | --- | --- |
| **HiLink** | Modemul este un router mic. Apare ca o placă de rețea (de obicei `eth1` sau `usb0`) și se conectează singur. Nu este nimic de configurat în UAVcast-Pro. | Huawei E3372**h** (firmware HiLink), E8372, majoritatea stickurilor LTE USB cu interfață web |
| **Tradițional (PPP)** | Gestionat de ModemManager și NetworkManager. UAVcast-Pro îl conectează, găsește APN-ul și se reconectează după întreruperi. | Huawei E3372**s** (firmware de stick), module Quectel EC25 / EG25 / EM06 și Sierra Wireless într-un adaptor USB |

Orice modem din [lista de dispozitive suportate de ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) ar trebui să funcționeze ca modem tradițional. Folosiți un SIM cu abonament de date pentru regiunea dvs. și verificați dacă operatorul blochează traficul de intrare (un VPN ocolește această problemă). Vezi [Modem mobil](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/).

## Calculatorul stației la sol

Orice calculator care rulează Mission Planner, QGroundControl sau o altă stație la sol MAVLink. Primește telemetria pe UDP 14550 și video-ul pe UDP 5600, în mod implicit. Pentru video în Mission Planner aveți nevoie de GStreamer instalat; QGroundControl îl are integrat.

Source: https://docs.uavmatrix.com/ro/get-started/hardware-requirements/
