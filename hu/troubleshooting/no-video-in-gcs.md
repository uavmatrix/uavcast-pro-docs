# Nincs videó a QGroundControl vagy a Mission Planner programban

> A telemetria működik, de a videó fekete marad a QGroundControl vagy a Mission Planner programban? Ellenőrizze a kamerát, a Videó engedélyezése beállítást, a célcímet, az UDP 5600-at és a tűzfalat.

A telemetria megérkezik, és a drón megjelenik a térképen, de a videóterület fekete marad, vagy a QGroundControl videoablakában **WAITING FOR VIDEO** látszik. Haladjon végig az ellenőrzéseken sorrendben. A legtöbb esetet a 2. vagy a 3. ellenőrzés oldja meg.

![QGroundControl Fly nézete ArduPilot járműhöz csatlakozva: az eszköztárban Not Ready és Stabilize, egy ötpontos misszió a térképen No GPS Lock for Vehicle üzenettel, a videóablak a bal alsó sarokban WAITING FOR VIDEO feliratot mutat](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*A tünet QGroundControl-ben: a telemetria megérkezik (Not Ready és Stabilize az eszköztárban; No GPS Lock, mert ebben a próbapados beállításban nincs GPS), de a bal alsó sarokban lévő videóablak WAITING FOR VIDEO feliratot mutat.*

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| A videó fekete a GCS-ben és az UAVcast-Pro élő előnézetében | A kamera nem megy a drónon | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-1) |
| Az élő előnézet működik, a földi állomás fekete marad | A Videó engedélyezése ki van kapcsolva ennél a földi állomásnál, vagy rossz az IP-cím | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-2) |
| Otthon Wi-Fi-n működött, 4G-n fekete | A cél helyi IP-címet használ a VPN-cím helyett | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-2) |
| Minden rendben látszik, Windows alatt mégis fekete | A tűzfal blokkolja a bejövő UDP-forgalmat az 5600-as porton | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-3) |
| A QGroundControl mutat videót, a Mission Planner nem | A Mission Plannerben nincs beállítva GStreamer-forrás | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-4) |

## 1. ellenőrzés: Ellenőrizze, hogy a kamera ad-e képet a drónon

Ha a drón nem ad videót, egyik földi állomás-beállítás sem segít.

1. Nyissa meg az UAVcast-Pro webes felületét, és lépjen a **Kamera → Kamerabeállítások** menüpontra.
2. Ellenőrizze, hogy az **Engedélyezi a kamerát?** értéke **Igen**, és hogy a **Kamera kiválasztása** listában van kiválasztott kamera.
3. Ellenőrizze, hogy fut-e a kamera: a műszerfal **Videó** sorának **Fut** állapotot kell mutatnia. Ha leállt, nyomja meg az **Indítás** gombot a Kamera oldalon (amíg a kamera fut, a gomb **Újraindítás** feliratú).
4. Kapcsolja be az **Engedélyezi az élő előnézetet?** beállítást, és nézze meg az **Élő előnézet** részt. Ha kép látszik, a kamera működik, és folytathatja a 2. ellenőrzéssel.
5. Ha a **Kamera kiválasztása** listában **Nincs elérhető kamera** áll, lépjen a [A kamera nem érzékelhető](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/) oldalra.

![UAVcast-Pro kamerabeállítások oldal, a CAM 1 engedélyezve, az élő előnézet panelen a No Video Available felirattal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kamerabeállítások, a CAM 1 engedélyezve. Az élő előnézet No Video Available feliratot mutat, amíg be nem kapcsolja az Engedélyezi az élő előnézetet? beállítást.*

> **Az előnézet nem a földi állomásnak küldött adatfolyam**
>
> A böngészőben látható előnézet a beépített médiaszerveren megy keresztül (WebRTC, 8889-es porton). A földi állomás külön H.264-adatfolyamot kap UDP-n. A működő előnézet azt bizonyítja, hogy a kamera működik, de azt nem, hogy az UDP-adatfolyam eléri a laptopot.

Ha a Kamera oldal **Műveleti naplók** része azt írja, hogy a kamera *does not support* egy felbontást, válasszon másik értéket a **Felbontás** beállításnál. Az UAVcast-Pro a legnagyobb támogatott méretre vált, és naplózza, melyiket használta.

## 2. ellenőrzés: Ellenőrizze a földi állomás célját

Az UAVcast-Pro csak azokra a célokra küld videót, ahol a videó be van kapcsolva. A telemetriának és a videónak külön kapcsolója van, és **mindkettő ki van kapcsolva egy új célnál**.

1. Nyissa meg a **Földi állomások** részt, és keresse meg azt a kártyát, amely a földi állomás-programot futtató számítógépet jelöli.
2. Ellenőrizze, hogy a **Végpont engedélyezése** és a **Videó engedélyezése** be van-e kapcsolva.
3. Ellenőrizze a **Cél IP-címe vagy gépneve** mezőt. A drón szemszögéből nézve a földi állomás számítógépének IPv4-címét kell tartalmaznia. Gépnevet nem fogad el.
4. Ellenőrizze, hogy a **Videóport** értéke `5600`, vagy a porté, amelyen a földi állomás figyel.
5. A mezők akkor mentődnek, amikor elhagyja őket, vagy megnyomja az Entert. Zöld pipa jelzi a sikeres mentést.

![Videóport 5600, és a Videó engedélyezése kapcsoló bekapcsolva](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Földi állomások: egy cél, amelynél a Videó engedélyezése be van kapcsolva, a Videóport pedig 5600.*

> **Repülés 4G-n? Használja a VPN-címet**
>
> Mobilhálózati kapcsolaton a drón nem éri el a laptop helyi címét (például `192.168.1.20`). Használja azt a címet, amelyet a laptop a VPN-en kap (Fleet Manager VPN, Tailscale vagy ZeroTier). Windowson futtassa az `ipconfig` parancsot, és keresse a Tailscale vagy a ZeroTier adaptert.

A Fleet Managert használja? A célok automatikusan létrejönnek, amikor adatfolyam-kötést ad hozzá, és az ugyanazon a földi állomáson lévő minden további drón saját portokat kap. Az 5600 helyett a kötésen látható videóportot ellenőrizze. Lásd: [Adatfolyam-kötések](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/).

## 3. ellenőrzés: Engedélyezze az UDP 5600-as portot a tűzfalon

A videó bejövő UDP-forgalomként érkezik. Windowson ezt alapértelmezés szerint blokkolja a tűzfal, még akkor is, ha a telemetria átjut, mert a földi állomás kért kivételt.

**Windows**

Nyissa meg a **PowerShell rendszergazdaként** programot, és futtassa:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

A ZeroTier- és a Tailscale-adaptereket a Windows gyakran *Nyilvános* hálózatnak tekinti. Így létrehozott szabály minden profilra érvényes.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

A macOS tűzfala a jóváhagyott alkalmazásoknak engedi a bejövő UDP-forgalmat. Ha a QGroundControl első indításakor a *Deny* gombra kattintott, engedélyezze újra a **System Settings → Network → Firewall → Options** menüpontban.

## 4. ellenőrzés: Állítsa be a videót a földi állomásban

**QGroundControl**

1. Kattintson a **Q** ikonra, majd az **Application Settings** menüpontra.
2. Nyissa meg a videobeállításokat (**Video**, vagy a régebbi verziókban **General → Video**).
3. Állítsa a **Source** értékét **UDP h.264 Video Stream**-re, és ellenőrizze, hogy az UDP-cím az `5600`-as portot használja (újabb verziókban az **UDP URL** `0.0.0.0:5600`, a régebbiekben az **UDP Port** `5600`).
4. Térjen vissza a Fly nézetbe. A videóablaknak néhány másodpercen belül képet kell mutatnia.

**Mission Planner**

A Mission Planner a HUD-ban mutatja a videót. Ha fekete marad, állítsa be a forrást kézzel:

1. Kattintson a jobb gombbal a HUD-ra, és válassza a **Video → Set GStreamer Source** menüpontot.
2. Illessze be ezt a pipeline-t, és erősítse meg:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## 5. ellenőrzés: Tesztelje az adatfolyamot földi állomás nélkül

Ez kiveszi a földi állomás szoftvert a képből. Ha megnyílik egy videóablak, a drón, a hálózat és a tűzfal rendben van, és a probléma a földi állomás beállításaiban van.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: válassza a Complete telepítést**
>
> Amikor a GStreamer-t telepíti (MSVC 64-bit runtime), válassza a **Complete** lehetőséget. A Typical telepítés nem tartalmazza a H.264-dekódert, és a parancs ezzel hibázik: `no element "avdec_h264"`.

A tesztet zárja be, mielőtt újra megnyitja a földi állomást: egy portot egyszerre csak egy program figyelhet az 5600-as porton. A vevő lépésenkénti beállítása: [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/qgroundcontrol/), valamint a GStreamer [Windowson](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxon](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-linux/) vagy [macOS-en](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-macos/).

> **Már van videó, de 4G-n akad?**
>
> Lásd: [Akadozó vagy késleltetett videó](https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/).

## Még mindig nincs videó?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy a naplólistában a **Kameraszerver** legyen kiválasztva, és küldje el a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre az UAVcast-Pro verziójával, a kamera típusával és a használt földi állomással együtt.

Kapcsolódó: [Kamerabeállítások](https://docs.uavmatrix.com/hu/uavcast-pro/camera/) · [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/
