# Egyéni GStreamer-pipeline

> Egyéni GStreamer-pipeline használata az UAVcast-Pro szoftverben RTSP IP-kamerához, hőkamerához, H.265-höz vagy tesztmintához, példákkal, valamint azzal, hogyan működik az előnézet és a célok.

Ha a beépített kameratámogatás nem fedi le a kamerát, adjon az UAVcast-Pro számára saját GStreamer-pipeline-t. Tipikus esetek: RTSP-s IP- vagy gimbalkamera, hőkamera, H.265, vagy küldés fix címre. Az UAVcast-Pro a pipeline-t kameraszolgáltatásként futtatja, újraindítja, ha hibázik, és továbbra is táplálhatja az élő előnézetet és a rögzítőt.

> **RTSP-s IP-kamerának vagy gimbalnak nincs szüksége pipeline-ra**
>
> Helyette adja hozzá [hálózati kameraként](https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/). Így a földi állomások listáját, a közvetlen kapcsolatot, a kettős adatfolyamot és az RC-csatornás kameraváltást használja, mint bármelyik más kamera, és magától újracsatlakozik.

## Egyéni pipeline beállítása

1. Nyissa meg a **Kamera → Kamerabeállítások** oldalt.
2. Kattintson a **CAM 1** helyre, és válassza az **Egyéni pipeline megadása** lehetőséget.
3. Írja be a pipeline-t az **Egyéni pipeline** mezőbe, a `gst-launch-1.0` előtag nélkül. (Ha az előtaggal illeszti be, az UAVcast-Pro eltávolítja.)
4. Kattintson az **Indítás** (vagy az **Újraindítás**) gombra, és ellenőrizze a **Műveleti naplók** részben, nincs-e hiba.

> **Az egyéni pipeline figyelmen kívül hagyja a földi állomások listáját**
>
> A pipeline határozza meg, hová megy a videó. A [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon található **Videóport** és **Videó engedélyezése** nincs hatással rá: a földi állomás címét és portját a pipeline `udpsink` elemébe kell írni.

Mielőtt beilleszti a pipeline-t, teszteltesse SSH-n keresztül a `gst-launch-1.0 -v <pipeline>` paranccsal. Ott a hibaüzenetek érthetőbbek.

## Példák

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Cserélje ki az IP-címeket a földi állomásai címeire (VPN-címek 4G fölött).

## Élő előnézet és rögzítés

Ha be van jelölve az **Engedélyezi az élő előnézetet?** opció, az UAVcast-Pro egy elágazást ad a pipeline-hoz, amely a kódolt videót a beépített médiaszerverre küldi. Így az előnézet, a Repülési térkép videóablaka és a rögzítés továbbra is működik. A megfelelő helyet automatikusan megtalálja:

- Ha a pipeline tartalmaz `tee name=t` elemet, a tee-ből ágat ad hozzá.
- Ellenkező esetben közvetlenül a `rtph264pay` vagy a `rtph265pay` elem előtt bontja szét az adatfolyamot.
- Olyan RTSP-forrásnál, amely nem ismert parserrel rendelkezik, a pipeline változatlan marad, és nincs előnézet.

A legkiszámíthatóbb eredmény érdekében zárja le a kódolt adatfolyamot egy `h264parse` és egy `tee name=t` elemmel, a saját `udpsink` elemét pedig a tee egyik ágára tegye.

## Korlátok

- A kettős adatfolyam, az RC-csatornás kameraváltás és a kameránkénti beállítások egyéni pipeline esetén nem érvényesek. A pipeline jelenti a teljes videobeállítást.
- A felbontás, az FPS, a bitráta és a tükrözés beállításai el vannak rejtve, mert a pipeline állítja be őket.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/camera/custom-pipeline/
