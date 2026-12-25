# Čo je UAVcast-Pro?

> UAVcast-Pro mení Raspberry Pi alebo Linux palubný počítač na 4G/LTE spojenie pre telemetriu MAVLink a video H.264. Pozrite si, ako funguje so službou Fleet Manager.

UAVcast-Pro je softvér pre palubný počítač na vašom drone, zvyčajne Raspberry Pi. Číta MAVLink z ľubovoľnej riadiacej jednotky letu MAVLink (ArduPilot alebo PX4), streamuje video H.264 z jednej alebo dvoch kamier a obe posiela na vašu pozemnú riadiacu stanicu cez Wi-Fi, Ethernet alebo 4G/LTE modem. Nastavujete ho a sledujete cez webové rozhranie, ktoré beží priamo na drone.

UAVmatrix Fleet Manager je cloudová nástenka, ktorá k nemu patrí. Keď spárujete dron s UAVcast-Pro so službou Fleet Manager, uvidíte celú flotilu na jednej mape, otvoríte vzdialený terminál, naplánujete misie a smerujete video a telemetriu na pozemné stanice bez presmerovania portov. Služba Fleet Manager je súčasťou každej licencie UAVcast-Pro.

## Ako sa prvky prepájajú

```text
 Riadiaca jednotka letu ──USB/UART──►  Palubný počítač s UAVcast-Pro
 (ArduPilot, PX4)                       │  smerovač MAVLink, server kamery, modem,
 Kamera(y) ──CSI/USB────────────────►   │  VPN, klient NTRIP, rekordér, webové rozhranie
                                        │
                                        ├── UDP 14550 (telemetria) ─┐
                                        ├── UDP 5600  (video)    ───┼─► Mission Planner / QGroundControl
                                        │                           │   cez LAN, VPN alebo 4G
                                        └── MQTT/TLS 8883 ──────────┴─► Fleet Manager (voliteľné)
```

- **Na drone**: UAVcast-Pro ovláda sériový port riadiacej jednotky letu a posiela MAVLink na každú pozemnú stanicu, ktorú pridáte. Server kamery kóduje H.264 a posiela RTP cez UDP na tie isté pozemné stanice. Nič nepočúva prichádzajúce telemetrické spojenia, pokiaľ to nepridáte.
- **Medzi dronom a zemou**: v lokálnej sieti stačí IP adresa pozemnej stanice. Cez 4G nemá dron verejnú adresu, preto obe strany dáte na VPN. [VPN služby Fleet Manager](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/), ktorá je súčasťou každej licencie, to urobí za vás; UAVcast-Pro sa môže pripojiť aj k vašej vlastnej sieti Tailscale alebo ZeroTier.
- **V cloude**: po spárovaní dron udržiava odchádzajúce spojenie MQTT s overením certifikátom so službou Fleet Manager. Pozrite [Spárovanie dronu so službou Fleet Manager](https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/).

## Čo s ním môžete robiť

| Oblasť | Čo robí | Stránka |
| --- | --- | --- |
| Telemetria | Automaticky zistí port riadiacej jednotky letu a prenosovú rýchlosť, smeruje MAVLink na ľubovoľný počet pozemných staníc, voliteľné cieľe len na čítanie | [Riadiaca jednotka letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/), [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) |
| Video | Kamery Raspberry Pi CSI a USB, dve kamery s prepínaním cez RC alebo dvojitý stream, zvuk, vlastné pipeline GStreamer | [Kamera a video](https://docs.uavmatrix.com/sk/uavcast-pro/camera/) |
| Nahrávanie | Nahráva video a telemetriu každého letu priamo na drone, s prehrávačom na rozbor letu | [Nahrávky](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/) |
| Letová mapa | Živá mapa, HUD v kokpite, armovanie a disarmovanie, RTL a krúženie, plánovač misií, inšpektor MAVLink, analýza letových záznamov | [Letová mapa](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/) |
| Pripojenie | 4G/LTE modemy s automatickým APN, VPN služby Fleet Manager alebo vlastná sieť Tailscale či ZeroTier, dynamický DNS, priorita Wi-Fi alebo modemu | [Pripojenie](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/) |
| RTK | Klient NTRIP, ktorý posiela korekcie RTCM3 riadiacej jednotke letu | [NTRIP / RTK](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/) |
| Vlastné dáta | Prepojte senzory a skripty s MAVLink a zobrazte ich v grafoch | [Injektory](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/injectors/), [Dátové toky](https://docs.uavmatrix.com/sk/uavcast-pro/data-streams/) |

## Čo potrebujete

- 64-bitový palubný počítač s Linuxom (arm64 alebo amd64). Najčastejšou voľbou sú Raspberry Pi 3, 4, 5 a Zero 2 W; fungujú aj mini PC x86 a od UAVcast-Pro 6.5.3 aj NVIDIA Jetson, Orange Pi a ďalšie dosky arm64. Pozrite [Hardvérové požiadavky](https://docs.uavmatrix.com/sk/get-started/hardware-requirements/).
- Riadiaca jednotka letu MAVLink: ArduPilot alebo PX4. Tlačidlá letových režimov nasledujú názvy režimov ArduPilot.
- Licencia UAVcast-Pro z [obchodu UAVmatrix](https://uavmatrix.com/products/). Pozrite [Licencovanie a aktivácia](https://docs.uavmatrix.com/sk/get-started/license-activation/).
- Na lety mimo dosahu Wi-Fi: 4G/LTE modem a dátová SIM karta.

## Ďalšie kroky

[Rýchly štartOd čerstvého Raspberry Pi po telemetriu a video v Mission Planner alebo QGroundControl.](https://docs.uavmatrix.com/sk/get-started/quick-start/)[Inštalácia UAVcast-ProJeden príkaz na Raspberry Pi OS, Debian alebo Ubuntu (arm64 a amd64).](https://docs.uavmatrix.com/sk/get-started/installation/)[Aktivácia licencieAktivácia na zariadení, kontrola slotov pre zariadenia a presun licencie na nový hardvér.](https://docs.uavmatrix.com/sk/get-started/license-activation/)

Source: https://docs.uavmatrix.com/sk/get-started/overview/
