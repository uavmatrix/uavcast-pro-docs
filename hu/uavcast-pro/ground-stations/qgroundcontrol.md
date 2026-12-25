# QGroundControl

> Juttassa el az UAVcast-Pro telemetriát és az élő H.264-videót a QGroundControlba Windows, macOS vagy Linux alatt: automatikus csatlakozás UDP 14550-en, UDP h.264 videóforrás az 5600-as porton, alacsony késleltetésű mód és megoldások.

A QGroundControl alapértelmezetten az UDP 14550-es porton figyeli a MAVLinket, így az UAVcast-Pro drón megjelenik, amint megérkezik a telemetria. A videóhoz egyszer be kell állítani a videóforrást **UDP h.264 Video Stream** értékre az 5600-as porton. A QGroundControl beépített GStreamerrel rendelkezik, ezért nincs más telepítendő. Ez ugyanígy működik Windows, macOS és Linux alatt; tabletekhez lásd: [Android](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/android/).

## Mielőtt elkezdi

- A drónon legyen cél a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon ezzel a számítógéppel (4G-n a VPN-címével), a **Telemetria engedélyezése** bekapcsolva, a videóhoz pedig a **Videó engedélyezése** is.
- A kamera adatfolyama be van kapcsolva a **Kamera → Kamerabeállítások** menüpontban.
- A QGroundControl a [qgroundcontrol.com](https://qgroundcontrol.com/) oldalról.

## Telemetria

Indítsa el a QGroundControlt. Az első csomag megérkezése után néhány másodpercen belül megjelenik a jármű, az eszköztáron pedig a repülési mód és az akkumulátor.

![QGroundControl Fly nézet ArduPilot járművel: az eszköztáron Not Ready és Stabilize, a térképen öt útpontos misszió, a járműhöz No GPS Lock for Vehicle, a bal alsó videóablakban WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*A telemetria működik: az eszköztár a jármű állapotát és repülési módját mutatja (Not Ready, Stabilize). Ez GPS nélküli padi beállítás, ezért látszik a No GPS Lock for Vehicle. A bal alsó videóablak a WAITING FOR VIDEO feliratot mutatja, amíg a videó be nem áll lentebb.*

Nem jelenik meg semmi? Ellenőrizze, hogy be van-e kapcsolva az automatikus UDP-csatlakozás: **Q** ikon → **Application Settings**, majd **AutoConnect to the following devices** → **UDP** bejelölve (ez az alapértelmezés). A QGroundControl verziójától függően az AutoConnect lista a **Comm Links** oldalon vagy a **General** oldalon van. Ha a drónon a **Telemetriaport** a 14550-től eltérő értékre van állítva, adjon hozzá egy kapcsolatot: **Application Settings** → **Comm Links** → **Add**, típusnak válassza az **UDP**-t, adja meg a beállított portot, majd válassza a **Connect** gombot.

## Videó

1. Kattintson a bal felső sarokban lévő **Q** ikonra → **Application Settings**.
2. Nyissa meg a **Video** oldalt. Régebbi verziókban a videó a **General** oldal egyik szakasza **Video** néven.
3. Állítsa a **Source** mezőt **UDP h.264 Video Stream** értékre.
4. Ellenőrizze az UDP-címet. Az alapértelmezett `0.0.0.0:5600` az 5600-as porton figyel, ez egyezik a drón alapértelmezett **Videóport** értékével. Ha a drónon másik **Videóport** értéket állított be, azt használja itt. Az újabb verziók a mezőt **UDP URL**-nek hívják; a régebbiek egy **UDP Port** számot mutatnak.
5. Lépjen vissza a **Fly** nézetre. A videó a sarokban lévő kis ablakban jelenik meg. Kattintson rá a videó és a térkép felcseréléséhez.

*Ábra a QGroundControl alkalmazásbeállításairól: a Video oldal, a Source értéke UDP h.264 Video Stream, az UDP-cím 0.0.0.0:5600, és Low Latency Mode.*

*Ábra QGroundControl, egyszerűsítve. (1) Q ikon → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL 5600-as porttal.*

### Alacsony késleltetésű mód

A videobeállításokban kapcsolja be a **Low Latency Mode** opciót. A QGroundControl ekkor eldobja a késett képkockákat ahelyett, hogy pufferelné őket, ami jó kapcsolaton érezhetően csökkenti a késleltetést. Gyenge 4G-kapcsolaton akadozhat a kép; ha így van, kapcsolja ki újra.

## Tűzfal

- **Windows**: engedélyezze a QGroundControlt a **Private** és a **Public** hálózaton, amikor a Windows kérdezi. A VPN-adapterek (ZeroTier, Tailscale) gyakran Public-ként szerepelnek. A portok kézi megnyitásához lásd: [Mission Planner: Windows tűzfal](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); ugyanazok a szabályok érvényesek.
- **macOS**: engedélyezze a bejövő kapcsolatokat a QGroundControlnak, amikor a macOS kérdezi.
- **Linux**: ha az `ufw` aktív, futtassa a `sudo ufw allow 14550/udp` és a `sudo ufw allow 5600:5602/udp` parancsokat.

## Második kamera és hang

A QGroundControl egy videóadatfolyamot játszik le. A [kettős adatfolyam](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/) bekapcsolásakor a 2. kamera az 5601-es portra megy: az UDP-portot `5601`-re állítva nézheti, vagy nyisson egy GStreamer-ablakot a 2. kamerának ([Windows](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-macos/)) a QGroundControl mellett.

A QGroundControl figyelmen kívül hagyja a hangot. Játssza le GStreamerrel a Videóport + 2 (`5602`) porton.

## Gyakori problémák

| Tünet | Ok és megoldás |
| --- | --- |
| *Waiting For Vehicle Connection* | Nem jut el telemetria erre a számítógépre. Ellenőrizze a cél IP-címét (4G-n a VPN-címet), a **Telemetria engedélyezése** beállítást és a tűzfalat. |
| A telemetria működik, a videóablak szerint nincs videó | A **Videó engedélyezése** ki van kapcsolva, a kamera nem fut, a forrás nem a **UDP h.264 Video Stream**, vagy az UDP 5600 blokkolva van. |
| A videó megjelenik, majd 4G-n megfagy | Csomagvesztés. Csökkentse a bitrátát a drónon, állítsa az **Adatfolyam-helyreállítási sebesség** értékét 15–30 képkockára, és kapcsolja ki a **Low Latency Mode** opciót. |
| A jármű kétszer jelenik meg | Két cél mutat erre a számítógépre, vagy egy második kapcsolat megduplázza az automatikus csatlakozást. Törölje az egyiket. |
| A videó leáll, amikor GStreamer-tesztet indít | Egy UDP-portot egyszerre csak egy program figyelhet. Zárja be az egyiket. |

További ellenőrzések: [Nincs videó a QGroundControlban vagy a Mission Plannerben](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/qgroundcontrol/
