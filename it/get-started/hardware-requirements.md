# Requisiti hardware

> Quali Raspberry Pi o computer Linux, controllori di volo, telecamere e modem 4G/LTE funzionano con UAVcast-Pro, oltre ai requisiti di cablaggio, alimentazione e archiviazione.

UAVcast-Pro funziona su un computer di bordo Linux a 64 bit collegato a qualsiasi controllore di volo MAVLink (ArduPilot o PX4). Aggiungi una telecamera per il video e un modem 4G/LTE per i voli oltre la portata del Wi-Fi. La configurazione più comune è un Raspberry Pi 4 o 5 con una telecamera Pi e un modem USB.

## Computer di bordo

UAVcast-Pro si installa su qualsiasi scheda o PC Linux a **64 bit** con CPU **arm64** o **amd64 (x86-64)** che esegue Raspberry Pi OS, Debian o Ubuntu. I sistemi a 32 bit (`armv7l`, `i686`) non sono supportati.

| Scheda | Stato | Note |
| --- | --- | --- |
| Raspberry Pi 5 | Supportata | Nessun encoder H.264 hardware. Il video viene codificato via software, quindi tieni d'occhio l'indicatore **Carico del sistema** nella pagina Telecamera con risoluzioni elevate o due flussi. |
| Raspberry Pi 4 | Supportata, consigliata | Buon equilibrio tra CPU, consumo e prezzo. 2 GB di RAM o più. |
| Raspberry Pi 3 / 3B+ | Supportata | Adatta alla telemetria e a un flusso 720p. L'installazione richiede circa 30 minuti. |
| Raspberry Pi Zero 2 W | Supportata | La più piccola e leggera. L'installazione richiede circa 30 minuti; mantieni il video contenuto. |
| Raspberry Pi Compute Module 3+/4 | Supportato | Come il modello Pi corrispondente. |
| NVIDIA Jetson, Orange Pi, Banana Pi e altre schede arm64 | Supportate | Usa l'immagine a 64 bit Ubuntu o Debian del produttore. UAVcast-Pro riconosce queste schede e suggerisce le loro porte seriali per il controllore di volo. Usa una telecamera USB (le telecamere CSI di Raspberry Pi richiedono un Pi). |
| PC x86-64 (Intel NUC, mini PC, laptop) | Supportato | Usa la build amd64. Gli adattatori seriali USB compaiono come `/dev/ttyUSB*` o `/dev/ttyACM*`. |

Esegui `uname -m` sulla scheda per verificarne l'architettura. Deve restituire `aarch64` o `x86_64`.

> **Schede arm64 diverse da Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi e altre schede arm64 che non sono Raspberry Pi richiedono UAVcast-Pro 6.5.3 o successivo. Gli installer precedenti si interrompono su di esse con *Device is not a Raspberry Pi*.

### Archiviazione

- **Minimo 500 MB liberi** sul disco root, altrimenti l'installer si interrompe. Una scheda da 8 GB o più è il minimo pratico; usane una da 32 GB o più se registri video sul drone.
- Usa una microSD di buona qualità con classe A1/A2, oppure avvia il sistema da SSD. Le registrazioni possono andare anche su un'unità USB o su un SSD (vedi [Registrazioni](https://docs.uavmatrix.com/it/uavcast-pro/camera/recordings/)).

> **La licenza è legata al dispositivo di archiviazione**
>
> UAVcast-Pro identifica un dispositivo tramite il numero di serie della CPU più il numero di serie del disco di avvio (scheda SD o SSD). Passare a una nuova scheda SD conta come nuovo dispositivo. Disattiva prima quello vecchio. Vedi [Spostare la licenza su nuovo hardware](https://docs.uavmatrix.com/it/get-started/license-activation/#move-to-new-hardware).

### Alimentazione

Il Raspberry Pi richiede un'alimentazione stabile a **5,1 V** in grado di sostenere il Pi e tutto ciò che è collegato alle sue porte USB. Un modem 4G può assorbire ben oltre 500 mA durante la trasmissione, e una telecamera USB ne aggiunge altri.

- Alimenta il Pi con un BEC o un regolatore dedicato a 5 V, dimensionato per l'intero carico. La porta TELEM o USB del controllore di volo non può alimentare il Pi.
- Se il modem causa cali di tensione nel Pi, alimentalo tramite un hub USB alimentato o un'alimentazione separata a 5 V.
- Controlla la riga **Alimentazione** nella [Dashboard](https://docs.uavmatrix.com/it/uavcast-pro/dashboard/). *Voltage too low - use a stronger power supply* indica che il Pi è sotto tensione in questo momento. *Slowed down (heat or power)* indica che la CPU è in throttling.

## Controllore di volo

UAVcast-Pro funziona con **qualsiasi controllore di volo MAVLink**: ArduPilot (Copter, Plane, Rover, Sub) e PX4, sulle famiglie Pixhawk e Cube, Matek, Holybro, CUAV, mRo e la maggior parte delle altre schede. Si consiglia MAVLink 2.

I nomi delle modalità di volo e i pulsanti delle modalità (nella Mappa di volo e in Fleet Manager) usano le modalità di ArduPilot per Copter, Plane, Rover e Sub. Con un controllore di volo PX4, telemetria, video, instradamento verso le stazioni di terra, mappa e HUD funzionano allo stesso modo; per cambiare le modalità di volo PX4 usa la stazione di terra.

Collegalo in uno dei due modi:

| Collegamento | Cablaggio | Quando usarlo |
| --- | --- | --- |
| **USB** | Cavo USB dalla porta USB del controllore di volo al computer di bordo. | Il più semplice. Nessun baud rate da impostare. Usa un cavo dati corto e di buona qualità. |
| **UART / Seriale** | TX della porta TELEM → RX del computer, RX → TX del computer, GND → GND. Oppure un cavo USB-seriale (FTDI). | Quando la porta USB è usata per altro, o per un'installazione più pulita. Abilita MAVLink su quella porta: `SERIALx_PROTOCOL = 2` (MAVLink2) su ArduPilot, `MAV_x_CONFIG` su PX4. |

**Solo Raspberry Pi:** l'UART GPIO è `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). L'installer la libera per il controllore di volo: disattiva la console di login seriale e, su Pi 3, 4 e Zero 2 W, sposta il Bluetooth lontano dalla UART. Non collegare mai il pin a 5 V del controllore di volo al Pi quando entrambi hanno la propria alimentazione.

Su altre schede, usa la UART della scheda (ad esempio `ttyTHS*` su Jetson, `ttyS*` su Orange Pi) oppure un adattatore USB-seriale.

| Porta TELEM del controllore di volo | Header GPIO del Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, ad esempio pin 6 |

TX va sempre collegato a RX. Lascia non collegato il pin a 5 V della porta TELEM.

UAVcast-Pro rileva automaticamente porta e baud rate. Vedi [Collega il controllore di volo](https://docs.uavmatrix.com/it/uavcast-pro/flight-controller/).

## Telecamere

| Telecamera | Note |
| --- | --- |
| Moduli camera Raspberry Pi (v1, v2, v3, HQ, Global Shutter) e altre telecamere CSI libcamera | Latenza migliore. Raspberry Pi 5 e i Compute Module possono far funzionare due telecamere CSI. |
| Webcam USB (UVC) come Logitech C920 o C615 | Plug and play. Riconosciute come `/dev/video*`. |
| Sorgenti HDMI (GoPro, gimbal per telecamere) | Tramite un bridge da HDMI a CSI (appare come telecamera CSI) o una chiavetta di acquisizione HDMI USB (appare come telecamera USB). |
| Telecamere IP e gimbal con RTSP | Aggiunte come [telecamera di rete](https://docs.uavmatrix.com/it/uavcast-pro/camera/network-camera/). |
| Qualsiasi altra sorgente che GStreamer può leggere | Tramite una [pipeline personalizzata](https://docs.uavmatrix.com/it/uavcast-pro/camera/custom-pipeline/). |

Due telecamere possono funzionare contemporaneamente, commutate da un canale RC oppure trasmesse insieme. Vedi [Due telecamere e commutazione RC](https://docs.uavmatrix.com/it/uavcast-pro/camera/multi-camera/). Per l'audio va bene qualsiasi microfono USB o una webcam con microfono integrato. Vedi [Audio](https://docs.uavmatrix.com/it/uavcast-pro/camera/audio/).

## Modem 4G/LTE

UAVcast-Pro supporta due tipi di modem USB:

| Tipo | Funzionamento | Esempi |
| --- | --- | --- |
| **HiLink** | Il modem è un piccolo router. Compare come scheda di rete (di solito `eth1` o `usb0`) e si connette da solo. Non c'è nulla da configurare in UAVcast-Pro. | Huawei E3372**h** (firmware HiLink), E8372, la maggior parte delle chiavette LTE USB con interfaccia web |
| **Tradizionale (PPP)** | Gestito da ModemManager e NetworkManager. UAVcast-Pro lo connette, trova l'APN e si riconnette dopo le interruzioni. | Huawei E3372**s** (firmware stick), Quectel EC25 / EG25 / EM06 e moduli Sierra Wireless in un adattatore USB |

Qualsiasi modem presente nell'[elenco dei dispositivi supportati da ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) dovrebbe funzionare come modem Tradizionale. Usa una SIM con un piano dati valido nella tua regione e verifica se il tuo operatore blocca il traffico in ingresso (una VPN aggira il problema). Vedi [Modem cellulare](https://docs.uavmatrix.com/it/uavcast-pro/connectivity/cellular-modem/).

## Computer della stazione di terra

Qualsiasi computer su cui girano Mission Planner, QGroundControl o un'altra stazione di terra MAVLink. Riceve la telemetria sulla porta UDP 14550 e il video sulla porta UDP 5600 per impostazione predefinita. Per il video in Mission Planner devi installare GStreamer; QGroundControl lo include già.

Source: https://docs.uavmatrix.com/it/get-started/hardware-requirements/
