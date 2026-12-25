# Ce este UAVcast-Pro?

> UAVcast-Pro transformă un Raspberry Pi sau un calculator Linux companion într-o legătură 4G/LTE pentru telemetrie MAVLink și video H.264. Vedeți cum lucrează cu Fleet Manager.

UAVcast-Pro este software pentru un calculator companion montat pe dronă, de obicei un Raspberry Pi. Citește MAVLink de la orice controler de zbor MAVLink (ArduPilot sau PX4), transmite video H.264 de la una sau două camere și trimite ambele către stația de control la sol, prin Wi-Fi, Ethernet sau un modem 4G/LTE. Îl configurați și îl monitorizați dintr-o interfață web care rulează pe dronă.

UAVmatrix Fleet Manager este panoul de control din cloud care merge împreună cu el. Asociați o dronă cu UAVcast-Pro la Fleet Manager și puteți vedea întreaga flotă pe o singură hartă, deschide un terminal la distanță, planifica misiuni și trimite video și telemetrie către stațiile la sol fără redirecționare de porturi. Fleet Manager este inclus în fiecare licență UAVcast-Pro.

## Cum se leagă componentele

```text
 Controler de zbor ──USB/UART──►  Calculator companion cu UAVcast-Pro
 (ArduPilot, PX4)                  │  router MAVLink, server de cameră, modem,
 Camere ──CSI/USB───────────────►  │  VPN, client NTRIP, înregistrator, interfața web
                                   │
                                   ├── UDP 14550 (telemetrie) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   prin LAN, VPN sau 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (opțional)
```

- **Pe dronă**: UAVcast-Pro controlează portul serial al controlerului de zbor și trimite MAVLink către fiecare stație la sol pe care o adăugați. Serverul de cameră codifică H.264 și trimite RTP prin UDP către aceleași stații la sol. Nimic nu ascultă conexiuni de telemetrie care vin din exterior, decât dacă adăugați dvs. una.
- **Între dronă și sol**: pe o rețea locală, adresa IP a stației la sol este suficientă. Prin 4G, drona nu are adresă publică, deci puneți ambele capete pe un VPN. [VPN-ul Fleet Manager](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/), inclus în fiecare licență, face asta în locul dvs.; UAVcast-Pro se poate alătura și propriei rețele Tailscale sau ZeroTier.
- **În cloud**: după asociere, drona păstrează o conexiune MQTT de ieșire, autentificată prin certificat, către Fleet Manager. Vezi [Asocierea unei drone cu Fleet Manager](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/).

## Ce puteți face cu el

| Zonă | Ce face | Pagină |
| --- | --- | --- |
| Telemetrie | Detectează automat portul și rata baud a controlerului de zbor, trimite MAVLink către oricâte stații la sol și are destinații opționale doar cu citire | [Controler de zbor](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/), [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) |
| Video | Camere CSI și USB pentru Raspberry Pi, două camere cu comutare RC sau dual stream, audio, pipeline-uri GStreamer personalizate | [Cameră și video](https://docs.uavmatrix.com/ro/uavcast-pro/camera/) |
| Înregistrare | Înregistrează video-ul și telemetria fiecărui zbor pe dronă, cu un player pentru analiza zborului | [Înregistrări](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/) |
| Harta zborului | Hartă live, HUD de cockpit, armare și dezarmare, RTL și loiter, planificator de misiuni, inspector MAVLink, analiza jurnalelor | [Harta zborului](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/) |
| Conectivitate | Modemuri 4G/LTE cu APN automat, VPN-ul Fleet Manager sau propria rețea Tailscale ori ZeroTier, DNS dinamic, prioritate Wi-Fi sau modem | [Conectivitate](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/) |
| RTK | Client NTRIP care trimite corecțiile RTCM3 către controlerul de zbor | [NTRIP / RTK](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/) |
| Date personalizate | Aduce senzori și scripturi în MAVLink și le reprezintă grafic | [Injectori](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/injectors/), [Fluxuri de date](https://docs.uavmatrix.com/ro/uavcast-pro/data-streams/) |

## Ce aveți nevoie

- Un calculator companion Linux pe 64 de biți (arm64 sau amd64). Raspberry Pi 3, 4, 5 și Zero 2 W sunt alegerea frecventă; mini PC-urile x86 funcționează și ele, iar NVIDIA Jetson, Orange Pi și alte plăci arm64 sunt acceptate din UAVcast-Pro 6.5.3. Vezi [Cerințe hardware](https://docs.uavmatrix.com/ro/get-started/hardware-requirements/).
- Un controler de zbor MAVLink: ArduPilot sau PX4. Butoanele pentru modurile de zbor urmează numele modurilor ArduPilot.
- O licență UAVcast-Pro din [magazinul UAVmatrix](https://uavmatrix.com/products/). Vezi [Licență și activare](https://docs.uavmatrix.com/ro/get-started/license-activation/).
- Pentru zboruri dincolo de raza Wi-Fi: un modem 4G/LTE și un SIM cu date.

## Pașii următori

[Pornire rapidăDe la un Raspberry Pi nou la telemetrie și video în Mission Planner sau QGroundControl.](https://docs.uavmatrix.com/ro/get-started/quick-start/)[Instalați UAVcast-ProO singură comandă pe Raspberry Pi OS, Debian sau Ubuntu (arm64 și amd64).](https://docs.uavmatrix.com/ro/get-started/installation/)[Activați licențaActivați pe un dispozitiv, verificați locurile pentru dispozitive și mutați licența pe alt hardware.](https://docs.uavmatrix.com/ro/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ro/get-started/overview/
