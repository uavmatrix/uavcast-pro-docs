# Mi az UAVcast-Pro?

> Az UAVcast-Pro a Raspberry Pi vagy Linux-társszámítógépet 4G/LTE-kapcsolattá alakítja MAVLink-telemetriához és H.264-videóhoz. Ismerje meg, hogyan működik a Fleet Managerrel együtt.

Az UAVcast-Pro egy szoftver a drón fedélzetén lévő társszámítógéphez, általában Raspberry Pi-hez. Olvassa a MAVLinket bármely MAVLink-repülésvezérlőből (ArduPilot vagy PX4), egy vagy két kamera H.264-videóját streameli, és mindkettőt elküldi a földi irányítóállomásnak Wi-Fi-n, Etherneten vagy 4G/LTE-modemen keresztül. A beállítást és a figyelést a drónon futó webes felületről végzi.

Az UAVmatrix Fleet Manager a hozzá tartozó felhőalapú irányítópult. Ha az UAVcast-Pro szoftvert futtató drónt párosítja a Fleet Managerrel, az egész flottát egy térképen láthatja, távoli terminált nyithat, missziókat tervezhet, és a videót és a telemetriát port-továbbítás nélkül juttathatja el a földi állomásokhoz. A Fleet Manager minden UAVcast-Pro licenccel jár.

## Hogyan kapcsolódnak össze a részek

```text
 Repülésvezérlő ──USB/UART──►  Társszámítógép (UAVcast-Pro)
 (ArduPilot, PX4)               │  MAVLink-router, kameraszerver, modem,
 Kamera(k) ──CSI/USB────────►  │  VPN, NTRIP-kliens, felvevő, webes felület
                                │
                                ├── UDP 14550 (telemetria) ─┐
                                ├── UDP 5600  (videó)    ──┼─► Mission Planner / QGroundControl
                                │                          │   LAN-on, VPN-en vagy 4G-n át
                                └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (opcionális)
```

- **A drónon**: az UAVcast-Pro kezeli a repülésvezérlő soros portját, és minden hozzáadott földi állomásnak továbbítja a MAVLinket. A kameraszerver H.264-et kódol, és RTP-t küld UDP-n ugyanazoknak a földi állomásoknak. Bejövő telemetriakapcsolatokra nem figyel, hacsak nem ad hozzá ilyet.
- **A drón és a föld között**: helyi hálózaton a földi állomás saját IP-címe elég. 4G-n a drónnak nincs nyilvános címe, ezért mindkét végét VPN-re kell kötni. A [Fleet Manager VPN](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/), amely minden licenccel jár, ezt automatikusan elvégzi; az UAVcast-Pro csatlakozhat a saját Tailscale- vagy ZeroTier-hálózatához is.
- **A felhőben**: párosítás után a drón egy kimenő, tanúsítvánnyal hitelesített MQTT-kapcsolatot tart fenn a Fleet Managerrel. Lásd: [Drón párosítása a Fleet Managerrel](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/).

## Mit tud vele csinálni

| Terület | Mit csinál | Oldal |
| --- | --- | --- |
| Telemetria | Automatikusan felismeri a repülésvezérlő portját és baud-rátáját, a MAVLinket bármennyi földi állomásnak továbbítja, és opcionálisan csak olvasható célállomásokat is megadhat | [Repülésvezérlő](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/), [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) |
| Videó | Raspberry Pi CSI- és USB-kamerák, két kamera RC-kapcsolással vagy kettős adatfolyammal, hang, egyéni GStreamer-pipeline-ok | [Kamera és videó](https://docs.uavmatrix.com/hu/uavcast-pro/camera/) |
| Felvétel | Minden repülés videóját és telemetriáját rögzíti a drónon, repüléselemző lejátszóval | [Felvételek](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/) |
| Repülési térkép | Élő térkép, pilótafülke-HUD, élesítés és lefegyverzés, RTL és loiter, missziótervező, MAVLink-vizsgáló, naplóelemzés | [Repülési térkép](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/) |
| Kapcsolódás | 4G/LTE-modemek automatikus APN-kereséssel, a Fleet Manager VPN vagy a saját Tailscale- vagy ZeroTier-hálózat, dinamikus DNS, a Wi-Fi és a modem közötti prioritás | [Kapcsolódás](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/) |
| RTK | NTRIP-kliens, amely RTCM3-korrekciókat küld a repülésvezérlőnek | [NTRIP / RTK](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/) |
| Egyéni adatok | Szenzorok és szkriptek bekötése MAVLinkbe, és ábrázolásuk diagramokon | [Injektorok](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/injectors/), [Adatfolyamok](https://docs.uavmatrix.com/hu/uavcast-pro/data-streams/) |

## Amire szüksége lesz

- 64 bites Linux-társszámítógép (arm64 vagy amd64). A leggyakoribb választás a Raspberry Pi 3, 4, 5 és Zero 2 W; x86-os mini PC-k is működnek, az NVIDIA Jetson, az Orange Pi és más arm64-es kártyák pedig az UAVcast-Pro 6.5.3-tól. Lásd: [Hardverkövetelmények](https://docs.uavmatrix.com/hu/get-started/hardware-requirements/).
- MAVLink-repülésvezérlő: ArduPilot vagy PX4. A repülésimód-gombok az ArduPilot módneveit követik.
- Egy UAVcast-Pro licenc az [UAVmatrix áruházból](https://uavmatrix.com/products/). Lásd: [Licenc és aktiválás](https://docs.uavmatrix.com/hu/get-started/license-activation/).
- A Wi-Fi hatótávján kívüli repülésekhez: egy 4G/LTE-modem és egy adat-SIM-kártya.

## Következő lépések

[Gyors kezdésFriss Raspberry Pi-től telemetriáig és videóig a Mission Plannerben vagy a QGroundControlban.](https://docs.uavmatrix.com/hu/get-started/quick-start/)[UAVcast-Pro telepítéseEgy parancs Raspberry Pi OS, Debian vagy Ubuntu rendszeren (arm64 és amd64).](https://docs.uavmatrix.com/hu/get-started/installation/)[Licenc aktiválásaAktiválás eszközön, az eszközhelyek ellenőrzése és a licenc áthelyezése új hardverre.](https://docs.uavmatrix.com/hu/get-started/license-activation/)

Source: https://docs.uavmatrix.com/hu/get-started/overview/
