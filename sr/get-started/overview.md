# Šta je UAVcast-Pro?

> UAVcast-Pro pretvara Raspberry Pi ili Linux prateći računar u 4G/LTE vezu za MAVLink telemetriju i H.264 video. Pogledajte kako radi sa Fleet Manager-om.

UAVcast-Pro je softver za prateći računar na dronu, obično Raspberry Pi. Čita MAVLink sa bilo kog MAVLink kontrolera leta (ArduPilot ili PX4), šalje H.264 video sa jedne ili dve kamere i oboje prosleđuje zemaljskoj kontrolnoj stanici preko Wi-Fi-ja, Ethernet-a ili 4G/LTE modema. Podešavate ga i pratite preko veb-interfejsa koji radi na samom dronu.

UAVmatrix Fleet Manager je oblačna kontrolna tabla koja ide uz njega. Kada uparite dron na kojem radi UAVcast-Pro sa aplikacijom Fleet Manager, celu flotu vidite na jednoj mapi, otvarate udaljeni terminal, planirate misije i usmeravate video i telemetriju do zemaljskih stanica bez prosleđivanja portova. Fleet Manager je uključen u svaku licencu za UAVcast-Pro.

## Kako se delovi povezuju

```text
 Flight controller ──USB/UART──►  Companion computer running UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, camera server, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, NTRIP client, recorder, web UI
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   over LAN, VPN or 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optional)
```

- **Na dronu**: UAVcast-Pro upravlja serijskim portom kontrolera leta i prosleđuje MAVLink svakoj zemaljskoj stanici koju dodate. Server kamere enkodira H.264 i šalje RTP preko UDP-a istim zemaljskim stanicama. Ništa ne osluškuje dolazne telemetrijske veze osim ako ih sami ne dodate.
- **Između drona i zemaljske stanice**: u lokalnoj mreži dovoljna je IP adresa same zemaljske stanice. Preko 4G-a dron nema javnu adresu, pa oba kraja stavljate na VPN. [Fleet Manager VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/), uključen u svaku licencu, to radi umesto vas; UAVcast-Pro može da se poveže i sa vašom Tailscale ili ZeroTier mrežom.
- **U oblaku**: kada je uparen, dron održava odlazni MQTT spoj ka Fleet Manager-u, overen sertifikatom. Pogledajte [Uparivanje drona sa aplikacijom Fleet Manager](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/).

## Šta sa njim možete da radite

| Oblast | Šta radi | Stranica |
| --- | --- | --- |
| Telemetrija | Sam pronalazi port i brzinu (baud) kontrolera leta, prosleđuje MAVLink bilo kom broju zemaljskih stanica, opcionalna odredišta samo za čitanje | [Kontroler leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/), [Zemaljske stanice](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) |
| Video | Raspberry Pi CSI i USB kamere, dve kamere sa prebacivanjem preko RC-a ili dvostrukim prenosom, zvuk, prilagođeni GStreamer pipeline-i | [Kamera i video](https://docs.uavmatrix.com/sr/uavcast-pro/camera/) |
| Snimanje | Snima video i telemetriju svakog leta na dronu, uz plejer za pregled leta | [Snimci](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/) |
| Mapa leta | Mapa uživo, kokpit HUD, armovanje i disarmovanje, RTL i loiter (zadržavanje na mestu), planer misija, MAVLink inspektor, analiza zapisa | [Mapa leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/) |
| Povezivanje | 4G/LTE modemi sa automatskim APN-om, Fleet Manager VPN ili vaša Tailscale ili ZeroTier mreža, dinamički DNS, prioritet Wi-Fi-ja i modema | [Povezivanje](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/) |
| RTK | NTRIP klijent koji šalje RTCM3 korekcije kontroleru leta | [NTRIP / RTK](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/) |
| Sopstveni podaci | Povezuje senzore i skripte sa MAVLink-om i crta ih na grafikonima | [Injektori](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/injectors/), [Tokovi podataka](https://docs.uavmatrix.com/sr/uavcast-pro/data-streams/) |

## Šta vam treba

- 64-bitni Linux prateći računar (arm64 ili amd64). Raspberry Pi 3, 4, 5 i Zero 2 W su uobičajen izbor; x86 mini računari takođe rade, a NVIDIA Jetson, Orange Pi i druge arm64 ploče rade od UAVcast-Pro 6.5.3. Pogledajte [Hardverski zahtevi](https://docs.uavmatrix.com/sr/get-started/hardware-requirements/).
- MAVLink kontroler leta: ArduPilot ili PX4. Dugmad za režime leta prate ArduPilot nazive režima.
- Licenca za UAVcast-Pro iz prodavnice [UAVmatrix](https://uavmatrix.com/products/). Pogledajte [Licenciranje i aktivacija](https://docs.uavmatrix.com/sr/get-started/license-activation/).
- Za letove van dometa Wi-Fi-ja: 4G/LTE modem i SIM kartica za prenos podataka.

## Sledeći koraci

[Brzi startOd novog Raspberry Pi-ja do telemetrije i videa u programu Mission Planner ili QGroundControl.](https://docs.uavmatrix.com/sr/get-started/quick-start/)[Instalacija UAVcast-ProJedna komanda na Raspberry Pi OS-u, Debian-u ili Ubuntu-u (arm64 i amd64).](https://docs.uavmatrix.com/sr/get-started/installation/)[Aktivirajte licencuAktivirajte na uređaju, proverite mesta za uređaje i premestite licencu na novi hardver.](https://docs.uavmatrix.com/sr/get-started/license-activation/)

Source: https://docs.uavmatrix.com/sr/get-started/overview/
