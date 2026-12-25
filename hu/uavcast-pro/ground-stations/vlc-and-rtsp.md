# VLC és RTSP

> UAVcast-Pro H.264 RTP-videó lejátszása VLC-ben egy SDP-fájllal, vagy a kamera lekérése a drónról RTSP-n a 8554-es porton egy felvevő PC, videófal vagy harmadik féltől származó szoftver számára.

Egy kis, az adatfolyamot leíró SDP-fájllal a VLC le tudja játszani az UAVcast-Pro adatfolyamát. Ha inkább a drónról húzná le a videót, a drón médiaszervere RTSP-n is kínálja a kamerákat. Mindkettő több késleltetést ad, mint a QGroundControl, a Mission Planner vagy a GStreamer, ezért nézésre és rögzítésre használja, ne repüléshez.

## Az UDP-adatfolyam lejátszása VLC-ben

1. A drónon adjon hozzá célt a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon ezzel a számítógéppel, és kapcsolja be a **Videó engedélyezése** beállítást.

2. Mentse ezt `uavcast.sdp` néven:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Nyissa meg VLC-ben a **Media → Open File** menüponttal.

A kettős adatfolyam 2. kamerájához készítsen egy másolatot `m=video 5601` beállítással. A hangsáv hozzáadásához fűzze hozzá:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Ha a hang **Formátum** beállítása [AAC](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac), ezt fűzze hozzá helyette:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

A késleltetés csökkentéséhez csökkentse a VLC **Network caching** értékét (**Tools → Preferences → Show settings: All → Input / Codecs**). Így is több késleltetésre kell számítania, mint a GStreamernél.

## A videó lekérése a drónról RTSP-n

Ha a kamera fut, és be van jelölve az **Engedélyezi az élő előnézetet?** lehetőség, vagy a kamerafelvétel engedélyezve van, a drón médiaszervere minden kamerát RTSP-n (csak TCP) tesz közzé a 8554-es porton:

```text
rtsp://<drone-ip>:8554/camera     # 1. kamera
rtsp://<drone-ip>:8554/camera2    # 2. kamera (kettős adatfolyam)
```

Ha a **Hang** be van kapcsolva, a hang ugyanabban az adatfolyamban van, a [kiválasztott formátumban](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac).

Nyissa meg VLC-ben (**Media → Open Network Stream**), egy videómenedzselő rendszerben, vagy GStreamerrel:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ezt a helyi hálózaton vagy a VPN-en keresztül használja. Ne továbbítsa a 8554-es portot az internet felé: az adatfolyamnak nincs jelszava.

## Melyik módszert válassza?

| Amire szüksége van | Használja |
| --- | --- |
| Repüléshez videóval | [QGroundControl](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/qgroundcontrol/) vagy [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/) |
| Gyors teszt, második kamera ablaka vagy hang | GStreamer a [Windows](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-linux/) vagy [macOS](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-macos/) rendszeren |
| VLC, mert már telepítve van | A fenti SDP-fájl |
| Olyan PC vagy rendszer, amely maga húzza le a videót | RTSP |

Source: https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/vlc-and-rtsp/
