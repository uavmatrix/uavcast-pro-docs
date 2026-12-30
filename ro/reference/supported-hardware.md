# Hardware acceptat

> Plăci, sisteme de operare, controlere de zbor, camere, modemuri LTE și receptoare RTK care funcționează cu UAVcast-Pro v6: Raspberry Pi, Jetson și alte plăci arm64, PC-uri x86.

UAVcast-Pro v6 rulează pe orice calculator Linux pe 64 de biți cu Raspberry Pi OS, Debian sau Ubuntu, pe **arm64** sau **amd64** (plăcile arm64 care nu sunt Raspberry Pi, de la UAVcast-Pro 6.5.3). Tabelele de mai jos arată ce este detectat și testat. Pentru surse de alimentare, cablaj și sfaturi de cumpărare, vezi [Cerințe hardware](https://docs.uavmatrix.com/ro/get-started/hardware-requirements/).

## Calculatoare companion

| Placă | Arhitectură | Port serial pentru TELEM | Observații |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | UART GPIO (`uart0`) | Cele mai bune performanțe video. Are nevoie de răcire activă pentru codificare continuă. |
| Raspberry Pi 4 | arm64 | UART GPIO | Alegerea recomandată pentru orice situație. |
| Raspberry Pi 3 | arm64 | UART GPIO | Suficientă pentru telemetrie și o cameră, la setări moderate. |
| Raspberry Pi Zero 2 W | arm64 | UART GPIO | Funcționează, dar instalarea este lentă, iar video-ul este limitat. O cameră, rezoluție mică. |
| Raspberry Pi Compute Module | arm64 | Depinde de placa purtătoare | Suport pentru programul de instalare din v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` pe conectorul cu 40 de pini | Camere USB. Camerele CSI Jetson nu sunt tratate de serverul de cameră; au nevoie de un **Pipeline personalizat** scris manual. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, în funcție de model | Camere USB. UART-ul poate trebui activat în device tree. |
| Banana Pi și alte plăci arm64 | arm64 | În funcție de model | Camere USB. |
| Mini PC x86, Intel NUC, laptop | amd64 | Adaptor USB-serial | Camere USB. |

> **Plăci arm64 care nu sunt Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi și alte plăci arm64 care nu sunt Raspberry Pi necesită UAVcast-Pro 6.5.3 sau mai nou. Programele de instalare mai vechi se opresc pe ele, cu mesajul *Device is not a Raspberry Pi*.

**Doar Raspberry Pi:** camerele CSI (rpicam/libcamera) necesită un Raspberry Pi, iar pe Pi programul de instalare activează UART-ul, scoate consola serială și, pe Pi 3, 4 și Zero 2 W, dezactivează Bluetooth, ca UART-ul complet să fie liber.

## Sisteme de operare

| Sistem de operare | Stare |
| --- | --- |
| Raspberry Pi OS (64-bit) | Recomandat pe Raspberry Pi. Necesar pentru camerele CSI. |
| Debian (64-bit) | Acceptat. |
| Ubuntu (64-bit), inclusiv Ubuntu pentru Raspberry Pi | Acceptat. Camerele CSI de pe un Pi nu funcționează pe Ubuntu, pentru că stiva de camere Raspberry Pi nu este împachetată; camerele USB funcționează. |
| Orice sistem pe 32 de biți | **Neacceptat.** Programul de instalare se oprește cu *No installation candidate*. |

## Controlere de zbor

UAVcast-Pro v6 funcționează cu orice controler de zbor MAVLink prin USB sau printr-un port TELEM: ArduPilot (Copter, Plane, Rover, VTOL și alte tipuri de vehicule) și PX4, pe plăcile din familiile Pixhawk și Cube, Matek, Holybro, CUAV și altele. Numele modurilor de zbor și butoanele de mod din Harta zborului și din Fleet Manager urmează ArduPilot; cu PX4, schimbați modurile din stația la sol.

## Camere

| Tip | Exemple | Observații |
| --- | --- | --- |
| CSI Raspberry Pi | Camera Module 2 și 3, HQ Camera, alți senzori libcamera (imx219, imx708 …) | Raspberry Pi OS sau Debian. Două camere CSI pe plăcile cu două conectoare (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 și majoritatea webcamerelor UVC | Orice sistem de operare. |
| Camere de rețea | Camere IP și gimbaluri cu RTSP (H.264, H.265, MJPEG) | Adăugate ca [cameră de rețea](https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/). |
| Alte surse | Captură HDMI | Printr-un **Pipeline personalizat**. |

Până la două camere, comutate sau transmise în același timp. Audio de la un microfon USB sau de la microfonul încorporat al unei camere.

## Modemuri LTE / 4G

| Tip | Cum funcționează | Exemple |
| --- | --- | --- |
| **HiLink** | Modemul este un router mic și apare ca adaptor de rețea (driverele `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Tradițional (PPP)** | Gestionat de ModemManager; UAVcast-Pro îl conectează, alege APN-ul și se reconectează | Huawei E3372s, module Quectel și Sierra Wireless pe adaptoare USB |

Modemurile tradiționale trebuie să fie suportate de ModemManager: vezi [lista de dispozitive suportate de ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Alegeți un model ale cărui benzi corespund operatorului dvs.

## Receptoare GPS RTK

Corecțiile NTRIP au nevoie de un receptor compatibil RTK (pe fază purtătoare) pe controlerul de zbor, de exemplu module bazate pe u-blox ZED-F9P, CubePilot Here3+ sau Septentrio Mosaic. Modulele standard de navigație, precum M8N, M9N sau M10, nu pot folosi corecțiile RTK.

Source: https://docs.uavmatrix.com/ro/reference/supported-hardware/
