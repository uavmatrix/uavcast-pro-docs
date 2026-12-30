# Mission Planner

> Csatlakoztassa a Mission Plannert egy UAVcast-Pro drónhoz: MAVLink UDP 14550-en, élő H.264-videó a HUD-ban a pontos GStreamer-forrással, Windows tűzfal, második kamera és gyakori hibák.

A Mission Planner az UAVcast-Pro telemetriáját az UDP 14550-es porton fogadja, az élő videót pedig a HUD-ban jeleníti meg az 5600-as porton megadott GStreamer-forrással. A telemetriához egy kattintás kell; a videóhoz egyszer be kell illeszteni egy pipeline-t, amelyet a Mission Planner megjegyez.

## Mielőtt elkezdi

- A drónon legyen cél a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon ezzel a PC-vel (4G-n a VPN-címével), a **Telemetria engedélyezése** bekapcsolva, a videóhoz pedig a **Videó engedélyezése** is.
- A kamera adatfolyama be van kapcsolva a **Kamera → Kamerabeállítások** menüpontban.
- Friss Mission Planner Windows alatt. Ezen PC IP-címét az `ipconfig` paranccsal találja meg a Parancssorban.

## Telemetria csatlakoztatása

1. A Mission Planner jobb felső sarkában a kapcsolat legördülő listából válassza a **UDP**-t. A baud-sebesség figyelmen kívül marad.
2. Válassza a **Connect** gombot.
3. Amikor a figyelési portot kéri, hagyja a `14550`-et (vagy a drónon beállított **Telemetriaport**-ot), és válassza az **OK** gombot.
4. A Mission Planner letölti a paramétereket, és a drón megjelenik a térképen.

![Mission Planner Flight Data nézete, UDP-n csatlakozva: a jobb felső dobozban az UDP és a UDP14550-1-QUADRO kapcsolat látszik, a gomb DISCONNECT; a HUD DISARMED, Unhealthy AHRS és GPS: No Fix üzenetet mutat](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Csatlakoztatva. A jobb felső dobozban az UDP és a UDP14550-1-QUADRO kapcsolat látszik, a gomb most DISCONNECT. Ez egy GPS nélküli padi beállítás, ezért a HUD DISARMED, Unhealthy AHRS és GPS: No Fix üzenetet mutat.*

## A videó megjelenítése a HUD-ban

1. Kattintson jobb gombbal a HUD-ra (a mesterséges horizontra), és válassza a **Video → Set GStreamer Source** lehetőséget.

2. Illessze be ezt a pipeline-t, és válassza az **OK** gombot:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. A videó néhány másodpercen belül a HUD hátterét váltja fel. A repülési adatok a videó fölött maradnak.

*Ábra a Mission Plannerről: jobb klikkes menü a HUD-on, a Video kijelölve, almenüjében a Set GStreamer Source elemmel.*

*Ábra Mission Planner, egyszerűsítve. (1) Kattintson jobb gombbal a HUD-ra, (2) Video, (3) Set GStreamer Source, majd illessze be a pipeline-t.*

A Mission Planner a HUD-hoz a saját GStreamer-példányát használja, ezért ehhez nem kell külön telepíteni a [GStreamer Windows-on](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/) részben leírt verziót. Ha a Mission Planner GStreamer letöltését ajánlja, engedje.

A pipeline végét pontosan úgy tartsa meg, ahogy látja: a Mission Plannernek a `video/x-raw,format=BGRA ! appsink name=outsink` részre van szüksége a kép megrajzolásához. Csak a portot változtassa.

### Kisebb késleltetés

Az `rtpjitterbuffer` kb. 200 ms késleltetés árán simítja ki a későn érkező csomagokat. Jó kapcsolaton ezt csökkentheti:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Gyenge 4G-kapcsolaton tartsa meg az alapértelmezett jitter-puffert; a kép kevésbé törik szét.

## A Mission Planner engedélyezése a Windows tűzfalon

Windows az első alkalommal kérdezi meg, amikor a Mission Planner hálózaton figyelni kezd. Engedélyezze a **Private** és a **Public** hálózaton. A ZeroTier- vagy Tailscale-adaptert gyakran **Public**-nak sorolja be a rendszer, ezért ha csak a Private-t jelöli be, a VPN blokkolódik.

Ha elutasította a kérdést, rendszergazdai PowerShellben nyissa meg a portokat:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Második kamera (kettős adatfolyam)

A [kettős adatfolyam](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/) bekapcsolásakor a 2. kamera a **Videóport (2. kamera)** portra megy, alapértelmezetten `5601`-re. A Mission Planner HUD-ja egy forrást mutat. Vagy átkapcsolja a HUD forrását az 5601-es portra, amikor a 2. kamerát szeretné látni, vagy a 2. kamerát egy külön GStreamer-ablakban nézi: lásd [GStreamer Windows-on](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/).

A hangot (Videóport + 2) a Mission Planner figyelmen kívül hagyja. Játssza le a GStreamerrel.

## Gyakori problémák

| Tünet | Ok és megoldás |
| --- | --- |
| Wi-Fi-n csatlakozik, 4G-n semmi | A cél a LAN IP-címet használja. Használja ezen PC VPN IP-címét. |
| *No heartbeat packets received* | A drón nem küld ennek a PC-nek: rossz IP-cím, a **Telemetria engedélyezése** ki van kapcsolva, vagy a tűzfal blokkolja az UDP 14550-et. |
| A telemetria működik, a HUD fekete marad | A **Videó engedélyezése** ki van kapcsolva ennél a célnál, a kamera nem fut, vagy az UDP 5600 blokkolva van. Teszteljen a [GStreamer Windows-on](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/) résszel. |
| A videó megfagy vagy szürkén szétkenődik | Csomagvesztés. Csökkentse a bitrátát a drónon, és állítsa az **Adatfolyam-helyreállítási sebesség** értékét 15–30 képkockára. |
| A videó leáll, amikor egy másik program megnyílik | Egy UDP-portot egyszerre csak egy program figyelhet. Zárja be azt a GStreamer-ablakot vagy QGroundControlt, amely szintén az 5600-at használja. |

További ellenőrzések: [Nincs videó a QGroundControlban vagy a Mission Plannerben](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/) és [Nincs telemetria a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/
