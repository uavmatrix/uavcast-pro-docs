# Što je UAVcast-Pro?

> UAVcast-Pro pretvara Raspberry Pi ili Linux pomoćno računalo u 4G/LTE vezu za MAVLink telemetriju i H.264 video. Pogledajte kako radi s Fleet Managerom.

UAVcast-Pro je program za pomoćno računalo na dronu, obično Raspberry Pi. Čita MAVLink s bilo kojeg MAVLink kontrolera leta (ArduPilot ili PX4), šalje H.264 video s jedne ili dvije kamere i oboje prosljeđuje vašoj zemaljskoj kontrolnoj stanici preko Wi-Fi-ja, Etherneta ili 4G/LTE modema. Postavljate ga i pratite preko web sučelja koje radi na samom dronu.

UAVmatrix Fleet Manager je oblačna nadzorna ploča koja ide uz njega. Uparite dron s UAVcast-Pro s Fleet Managerom i vidite cijelu flotu na jednoj karti, otvorite udaljeni terminal, planirate misije i usmjeravate video i telemetriju do zemaljskih stanica bez prosljeđivanja portova. Fleet Manager je uključen u svaku licencu za UAVcast-Pro.

## Kako se dijelovi povezuju

```text
 Kontroler leta ──USB/UART──►  Pomoćno računalo s UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, poslužitelj kamere, modem,
 Kamera(e) ──CSI/USB────────────►  │  VPN, NTRIP klijent, snimač, web sučelje
                                   │
                                   ├── UDP 14550 (telemetrija) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   preko lokalne mreže, VPN-a ili 4G-a
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (opcionalno)
```

- **Na dronu**: UAVcast-Pro upravlja serijskim portom kontrolera leta i prosljeđuje MAVLink svakoj zemaljskoj stanici koju dodate. Poslužitelj kamere kodira H.264 i šalje RTP preko UDP-a istim zemaljskim stanicama. Ništa ne čeka dolazne telemetrijske veze dok ih ne dodate.
- **Između drona i zemaljske stanice**: na lokalnoj mreži dovoljna je vlastita IP adresa zemaljske stanice. Preko 4G-a dron nema javnu adresu, pa oba kraja postavite na VPN. [VPN Fleet Managera](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/), uključen u svaku licencu, to radi umjesto vas; UAVcast-Pro se može pridružiti i vašoj vlastitoj mreži Tailscale ili ZeroTier.
- **U oblaku**: nakon uparivanja dron održava odlaznu MQTT vezu s Fleet Managerom, provjerenu certifikatom. Vidi [Uparivanje drona s Fleet Managerom](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/).

## Što možete s njim raditi

| Područje | Što radi | Stranica |
| --- | --- | --- |
| Telemetrija | Automatski pronalazi port i brzinu kontrolera leta, prosljeđuje MAVLink bilo kojem broju zemaljskih stanica, opcionalna odredišta samo za čitanje | [Kontroler leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/), [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) |
| Video | Kamere Raspberry Pi CSI i USB, dvije kamere s prebacivanjem RC-om ili dvostrukim tokom, zvuk, prilagođeni GStreamer cjevovodi | [Kamera i video](https://docs.uavmatrix.com/hr/uavcast-pro/camera/) |
| Snimanje | Snima video i telemetriju svakog leta na dronu, s preglednikom za pregled leta | [Snimke](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/) |
| Karta leta | Karta uživo, HUD u kokpitu, armiranje i disarmiranje, RTL i lebdenje, planer misija, MAVLink inspektor, analiza zapisa | [Karta leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/) |
| Povezivanje | 4G/LTE modemi s automatskim APN-om, VPN Fleet Managera ili vaš Tailscale ili ZeroTier, dinamički DNS, prioritet Wi-Fi-ja i modema | [Povezivanje](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/) |
| RTK | NTRIP klijent koji šalje RTCM3 korekcije kontroleru leta | [NTRIP / RTK](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/) |
| Vlastiti podaci | Povežite senzore i skripte s MAVLinkom i prikažite ih grafom | [Injektori](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/injectors/), [Tokovi podataka](https://docs.uavmatrix.com/hr/uavcast-pro/data-streams/) |

## Što vam treba

- 64-bitno Linux pomoćno računalo (arm64 ili amd64). Najčešći izbor su Raspberry Pi 3, 4, 5 i Zero 2 W; rade i x86 mini računala, a NVIDIA Jetson, Orange Pi i druge arm64 ploče od UAVcast-Pro 6.5.3. Vidi [Hardverski zahtjevi](https://docs.uavmatrix.com/hr/get-started/hardware-requirements/).
- MAVLink kontroler leta: ArduPilot ili PX4. Gumbi za načine leta prate nazive ArduPilotovih načina.
- Licenca za UAVcast-Pro iz [UAVmatrix trgovine](https://uavmatrix.com/products/). Vidi [Licenciranje i aktivacija](https://docs.uavmatrix.com/hr/get-started/license-activation/).
- Za letove izvan dometa Wi-Fi-ja: 4G/LTE modem i SIM s podatkovnim paketom.

## Sljedeći koraci

[Brzi početakOd novog Raspberry Pi-ja do telemetrije i videa u Mission Planneru ili QGroundControlu.](https://docs.uavmatrix.com/hr/get-started/quick-start/)[Instalacija UAVcast-ProJedna naredba na Raspberry Pi OS-u, Debianu ili Ubuntuu (arm64 i amd64).](https://docs.uavmatrix.com/hr/get-started/installation/)[Aktivirajte licencuAktivirajte je na uređaju, provjerite mjesta za uređaje i premjestite licencu na novi hardver.](https://docs.uavmatrix.com/hr/get-started/license-activation/)

Source: https://docs.uavmatrix.com/hr/get-started/overview/
