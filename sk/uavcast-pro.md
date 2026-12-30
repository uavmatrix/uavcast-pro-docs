# UAVcast-Pro

> Referenčná príručka webového rozhrania UAVcast-Pro: Dashboard, riadiaca jednotka letu, letová mapa, pozemné stanice, kamera, modem, VPN, párovanie s Fleet Manager, používatelia a nastavenia.

Táto časť vysvetľuje každú stránku webového rozhrania UAVcast-Pro v poradí bočného panela aplikácie. Každá stránka vám povie, na čo obrazovka slúži, ako ju nastaviť, a uvádza každé nastavenie s predvolenou hodnotou. Ste v UAVcast-Pro noví? Začnite [Rýchlym štartom](https://docs.uavmatrix.com/sk/get-started/quick-start/).

## Prevádzka

[DashboardStav riadiacej jednotky letu, GPS, spojení, videa a napájania na prvý pohľad.](https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/)[Dátové tokyVlastné živé nástenky pre ľubovoľnú hodnotu MAVLink alebo senzora.](https://docs.uavmatrix.com/sk/uavcast-pro/data-streams/)[Riadiaca jednotka letuSpojenie cez USB alebo UART s automatickým zisťovaním portu a prenosovej rýchlosti, NTRIP/RTK a injektory.](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/)[Letová mapaŽivá mapa, HUD kokpitu, armovanie a disarmovanie, režimy, misie, rádio, inšpektor a analýza záznamov.](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/)[Pozemné stanice a videoCiele a postupy nastavenia krok za krokom pre Mission Planner, QGroundControl, GStreamer, Android a VLC.](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/)

## Konektivita

[ModemModemy HiLink aj bežné 4G/LTE s automatickým APN.](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/)[Virtuálna privátna sieť (VPN)Vaša vlastná sieť Tailscale alebo ZeroTier, aby telemetria a video fungovali cez 4G.](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/)[Dynamický DNSNázov hostiteľa, ktorý ukazuje na verejnú IP adresu dronu.](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/dynamic-dns/)[SieteRozhrania a priorita Wi-Fi oproti modemu.](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/networks/)

## Médiá

[Nastavenia kameryKamery CSI a USB, rozlíšenie, bitová rýchlosť, nízkolatenčný H.264 cez UDP.](https://docs.uavmatrix.com/sk/uavcast-pro/camera/)[Dve kameryPrepínanie cez kanál RC alebo dvojitý stream.](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/)[ZvukZvuk z mikrofónu v náhľade a pre pozemné stanice.](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/)[NahrávkyNahrávanie videa a telemetrie na dronu s rozborom letu.](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/)

## Správa

[Správa flotilySpárujte dron s UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/)[PoužívateliaPrihlásenie správcu a používatelia iba na čítanie.](https://docs.uavmatrix.com/sk/uavcast-pro/users/)[AplikáciaPort, jazyk, záznamy pre podporu, záloha a obnova databázy.](https://docs.uavmatrix.com/sk/uavcast-pro/application-settings/)

## Porty na prvý pohľad

| Port | Smer | Použitie |
| --- | --- | --- |
| TCP 80 | Prehliadač → dron | Webové rozhranie (nastaviteľné) a injektory HTTP |
| UDP 14550 | Dron → pozemná stanica | Telemetria MAVLink (pre každý cieľ, nastaviteľné) |
| UDP 5600 | Dron → pozemná stanica | Video, kamera 1 (pre každý cieľ, nastaviteľné) |
| UDP 5601 | Dron → pozemná stanica | Video, kamera 2 pri dvojitom streame (predvolene port videa + 1) |
| UDP 5602 | Dron → pozemná stanica | Zvuk (port videa + 2) |
| TCP 8889, UDP 8189 | Prehliadač → dron | Živý náhľad (signalizácia a médiá WebRTC) |
| TCP 8883 | Dron → Fleet Manager | Spojenie s Fleet Manager (MQTT cez TLS) |
| TCP 2101 | Dron → NTRIP caster | Korekcie RTK (port casteru) |
| UDP 14600 | Senzor → dron | Injektor UDP (predvolene, nastaviteľné) |

Source: https://docs.uavmatrix.com/sk/uavcast-pro/
