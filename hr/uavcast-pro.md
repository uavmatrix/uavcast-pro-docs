# UAVcast-Pro

> Referenca za web sučelje UAVcast-Pro: nadzorna ploča, kontroler leta, karta leta, zemaljske stanice, kamera, modem, VPN, uparivanje s Fleet Managerom, korisnici i postavke.

Ovaj odjeljak objašnjava svaku stranicu web sučelja UAVcast-Pro, prema redoslijedu u bočnoj traci aplikacije. Svaka stranica kaže čemu ekran služi, kako se postavlja i navodi svaku postavku sa zadanom vrijednošću. Prvi put s UAVcast-Pro? Počnite s [Brzim početkom](https://docs.uavmatrix.com/hr/get-started/quick-start/).

## Operacije

[Nadzorna pločaStanje kontrolera leta, GPS-a, veza, videa i napajanja na prvi pogled.](https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/)[Tokovi podatakaVlastite nadzorne ploče uživo za bilo koju MAVLink ili senzorsku vrijednost.](https://docs.uavmatrix.com/hr/uavcast-pro/data-streams/)[Kontroler letaUSB ili UART veza s automatskim otkrivanjem porta i brzine, NTRIP/RTK i injektori.](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/)[Karta letaKarta uživo, HUD u kokpitu, armiranje/disarmiranje, načini, misije, radio, inspektor i analiza zapisa.](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/)[Zemaljske stanice i videoOdredišta i korak po korak postavljanje za Mission Planner, QGroundControl, GStreamer, Android i VLC.](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/)

## Povezivanje

[ModemModemi 4G/LTE tipa HiLink i klasični s automatskim APN-om.](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/)[Virtualna privatna mrežaVaša vlastita Tailscale ili ZeroTier mreža, da telemetrija i video rade preko 4G-a.](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/)[Dinamički DNSOdržavajte hostname usmjeren na javnu IP adresu drona.](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/dynamic-dns/)[MrežeSučelja i prioritet Wi-Fi-ja naspram modema.](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/networks/)

## Mediji

[Postavke kamereCSI i USB kamere, razlučivost, bitni protok, H.264 male latencije preko UDP-a.](https://docs.uavmatrix.com/hr/uavcast-pro/camera/)[Dvije kamerePrebacivanje RC kanalom ili dvostruki tok.](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/)[ZvukZvuk mikrofona u pregledu i na zemaljskim stanicama.](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/)[SnimkeSnimanje videa i telemetrije na dronu s pregledom leta.](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/)

## Upravljanje

[Upravljanje flotomUparite dron s UAVmatrix Fleet Managerom.](https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/)[KorisniciPrijava administratora i korisnici samo za čitanje.](https://docs.uavmatrix.com/hr/uavcast-pro/users/)[AplikacijaPort, jezik, zapisi za podršku, sigurnosna kopija i vraćanje baze.](https://docs.uavmatrix.com/hr/uavcast-pro/application-settings/)

## Portovi na prvi pogled

| Port | Smjer | Namjena |
| --- | --- | --- |
| TCP 80 | Preglednik → dron | Web sučelje (može se mijenjati) i HTTP injektori |
| UDP 14550 | Dron → zemaljska stanica | MAVLink telemetrija (po odredištu, može se mijenjati) |
| UDP 5600 | Dron → zemaljska stanica | Video, kamera 1 (po odredištu, može se mijenjati) |
| UDP 5601 | Dron → zemaljska stanica | Video, kamera 2 uz dvostruki tok (zadano Video port + 1) |
| UDP 5602 | Dron → zemaljska stanica | Zvuk (Video port + 2) |
| TCP 8889, UDP 8189 | Preglednik → dron | Pregled uživo (WebRTC signalizacija i medij) |
| TCP 8883 | Dron → Fleet Manager | Veza s Fleet Managerom (MQTT preko TLS-a) |
| TCP 2101 | Dron → NTRIP poslužitelj | RTK korekcije (port poslužitelja) |
| UDP 14600 | Senzor → dron | UDP injektor (zadano, može se mijenjati) |

Source: https://docs.uavmatrix.com/hr/uavcast-pro/
