# UAVcast-Pro

> Přehled webového rozhraní UAVcast-Pro: přehled, datové toky, řídicí jednotka, letová mapa, pozemní stanice, kamera, modem, VPN, párování s Fleet Manager, uživatelé a nastavení.

Tato sekce popisuje každou stránku webového rozhraní UAVcast-Pro v pořadí bočního panelu aplikace. Každá stránka vysvětluje, k čemu obrazovka slouží, jak ji nastavit, a uvádí každé nastavení s výchozí hodnotou. Jste s UAVcast-Pro noví? Začněte [Rychlým startem](https://docs.uavmatrix.com/cs/get-started/quick-start/).

## Provoz

[PřehledStav řídicí jednotky, GPS, spojení, videa a napájení na první pohled.](https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/)[Datové tokyVlastní živé přehledy pro libovolnou hodnotu MAVLink nebo senzoru.](https://docs.uavmatrix.com/cs/uavcast-pro/data-streams/)[Řídicí jednotkaSpojení přes USB nebo UART s automatickým zjištěním portu a rychlosti, NTRIP/RTK a injektory.](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/)[Letová mapaŽivá mapa, kokpitní HUD, armování a odarmování, režimy, mise, rádio, inspektor a analýza logů.](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/)[Pozemní stanice a videoCíle a postupy krok za krokem pro Mission Planner, QGroundControl, GStreamer, Android a VLC.](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/)

## Konektivita

[ModemHiLink a klasické modemy 4G/LTE s automatickým APN.](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/)[Virtuální privátní síťVaše vlastní síť Tailscale či ZeroTier, takže telemetrie a video fungují přes 4G.](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/)[Dynamický DNSUdržujte název hostitele nasměrovaný na veřejnou IP adresu dronu.](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/dynamic-dns/)[SítěRozhraní a priorita Wi-Fi proti modemu.](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/networks/)

## Média

[Nastavení kameryKamery CSI a USB, rozlišení, datový tok, nízkolatenční H.264 přes UDP.](https://docs.uavmatrix.com/cs/uavcast-pro/camera/)[Dvě kameryPřepínání kanálem RC, nebo dvojitý stream.](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/)[ZvukZvuk z mikrofonu v náhledu a pro pozemní stanice.](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/)[NahrávkyNahrávání videa a telemetrie na dronu se zpětnou kontrolou letu.](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/)

## Správa

[Správa flotilySpárujte dron s UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/)[UživateléPřihlášení správce a uživatelé jen pro čtení.](https://docs.uavmatrix.com/cs/uavcast-pro/users/)[AplikacePort, jazyk, logy pro podporu, záloha a obnovení databáze.](https://docs.uavmatrix.com/cs/uavcast-pro/application-settings/)

## Porty na první pohled

| Port | Směr | K čemu slouží |
| --- | --- | --- |
| TCP 80 | Prohlížeč → dron | Webové rozhraní (nastavitelné) a HTTP injektory |
| UDP 14550 | Dron → pozemní stanice | Telemetrie MAVLink (pro každý cíl, nastavitelné) |
| UDP 5600 | Dron → pozemní stanice | Video, kamera 1 (pro každý cíl, nastavitelné) |
| UDP 5601 | Dron → pozemní stanice | Video, kamera 2 při dvojitém streamu (výchozí Port videa + 1) |
| UDP 5602 | Dron → pozemní stanice | Zvuk (Port videa + 2) |
| TCP 8889, UDP 8189 | Prohlížeč → dron | Živý náhled (signalizace a média WebRTC) |
| TCP 8883 | Dron → Fleet Manager | Spojení s Fleet Manager (MQTT přes TLS) |
| TCP 2101 | Dron → caster NTRIP | Korekce RTK (port casteru) |
| UDP 14600 | Senzor → dron | UDP injektor (výchozí, nastavitelné) |

Source: https://docs.uavmatrix.com/cs/uavcast-pro/
