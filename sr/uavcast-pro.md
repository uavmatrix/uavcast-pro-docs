# UAVcast-Pro

> Referenca za veb-interfejs UAVcast-Pro: kontrolna tabla, kontroler leta, mapa leta, zemaljske stanice, kamera, modem, VPN, uparivanje sa Fleet Managerom, korisnici i podešavanja.

Ovaj odeljak objašnjava svaku stranicu veb-interfejsa UAVcast-Pro, redom kojim idu stavke u bočnoj traci. Svaka stranica kaže čemu služi ekran, kako se podešava i navodi svako podešavanje sa podrazumevanom vrednošću. Prvi put u UAVcast-Pro? Počnite sa [Brzim početkom](https://docs.uavmatrix.com/sr/get-started/quick-start/).

## Operacije

[Kontrolna tablaStanje kontrolera leta, GPS-a, veza, videa i napajanja na prvi pogled.](https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/)[Tokovi podatakaSopstvene kontrolne table uživo za bilo koju MAVLink ili senzorsku vrednost.](https://docs.uavmatrix.com/sr/uavcast-pro/data-streams/)[Kontroler letaUSB ili UART veza sa automatskim otkrivanjem porta i brzine, NTRIP/RTK i injektori.](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/)[Mapa letaMapa uživo, HUD kokpita, armovanje/disarmovanje, režimi, misije, radio, inspektor i analiza zapisa.](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/)[Zemaljske stanice i videoOdredišta, plus korak po korak podešavanje za Mission Planner, QGroundControl, GStreamer, Android i VLC.](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/)

## Povezivanje

[Mobilni modemHiLink i tradicionalni 4G/LTE modemi sa automatskim APN-om.](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/)[Virtuelna privatna mrežaVaša sopstvena Tailscale ili ZeroTier mreža, da telemetrija i video rade preko 4G-a.](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/)[Dinamički DNSNeka ime hosta uvek pokazuje na javnu IP adresu drona.](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/dynamic-dns/)[MrežeInterfejsi i prioritet: Wi-Fi ili modem.](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/networks/)

## Mediji

[Podešavanja kamereCSI i USB kamere, rezolucija, protok, H.264 preko UDP-a sa malim kašnjenjem.](https://docs.uavmatrix.com/sr/uavcast-pro/camera/)[Dve kamerePrebacivanje preko RC kanala ili dvostruki prenos.](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/)[ZvukZvuk mikrofona u pregledu i ka zemaljskim stanicama.](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/)[SnimciSnimanje videa i telemetrije na dronu sa pregledom leta.](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/)

## Upravljanje

[Upravljanje flotomUparite dron sa aplikacijom UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/)[KorisniciPrijava administratora i korisnici samo za čitanje.](https://docs.uavmatrix.com/sr/uavcast-pro/users/)[AplikacijaPort, jezik, zapisi za podršku, rezervna kopija i vraćanje baze.](https://docs.uavmatrix.com/sr/uavcast-pro/application-settings/)

## Portovi na prvi pogled

| Port | Smer | Namena |
| --- | --- | --- |
| TCP 80 | Pregledač → dron | Veb-interfejs (podesiv) i HTTP injektori |
| UDP 14550 | Dron → zemaljska stanica | MAVLink telemetrija (po odredištu, podesiva) |
| UDP 5600 | Dron → zemaljska stanica | Video, kamera 1 (po odredištu, podesiv) |
| UDP 5601 | Dron → zemaljska stanica | Video, kamera 2 uz dvostruki prenos (podrazumevano Video port + 1) |
| UDP 5602 | Dron → zemaljska stanica | Zvuk (Video port + 2) |
| TCP 8889, UDP 8189 | Pregledač → dron | Pregled uživo (WebRTC signalizacija i medij) |
| TCP 8883 | Dron → Fleet Manager | Veza sa Fleet Managerom (MQTT preko TLS-a) |
| TCP 2101 | Dron → NTRIP server | RTK korekcije (port servera) |
| UDP 14600 | Senzor → dron | UDP injektor (podrazumevano, podesiv) |

Source: https://docs.uavmatrix.com/sr/uavcast-pro/
