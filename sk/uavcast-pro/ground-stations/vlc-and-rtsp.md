# VLC a RTSP

> Prehrajte H.264 RTP video UAVcast-Pro vo VLC pomocou súboru SDP alebo stiahnite kameru z dronu cez RTSP na porte 8554 pre záznamový počítač, video stenu alebo softvér tretích strán.

VLC dokáže prehrať stream UAVcast-Pro pomocou malého súboru SDP, ktorý ho opisuje. Ak chcete video skôr stiahnuť z dronu, než aby sa k vám posielalo, mediálny server dronu ponúka každú kameru aj cez RTSP. Obe možnosti pridávajú viac oneskorenia ako QGroundControl, Mission Planner alebo GStreamer, takže ich použite na sledovanie a záznam, nie na lietanie.

## Prehranie UDP streamu vo VLC

1. Na drone pridajte cieľ na stránke [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s IP adresou tohto počítača a zapnite **Zapnúť video**.

2. Uložte tento obsah ako `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Otvorte ho vo VLC cez **Media → Open File**.

Pre kameru 2 pri dvojitom streame vytvorte kópiu s `m=video 5601`. Ak chcete pridať zvukovú stopu, pripojte:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Pri nastavení **Formát** zvuku na [AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac) pripojte namiesto toho:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Ak chcete oneskorenie skrátiť, znížte **Network caching** vo VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Oneskorenie bude aj tak väčšie ako pri GStreamer.

## Stiahnutie videa z dronu cez RTSP

Kým kamera beží so zapnutým **Zapnúť živý náhľad?** alebo so zapnutým nahrávaním kamery, mediálny server dronu publikuje každú kameru cez RTSP (iba TCP) na porte 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dvojitý stream)
```

Pri zapnutom **Zvuk** je zvuk v tom istom streame, v [formáte, ktorý ste vybrali](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac).

Otvorte ho vo VLC cez **Media → Open Network Stream**, v systéme na správu videa alebo cez GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Použite to v lokálnej sieti alebo cez VPN. Port 8554 neprepúšťajte na internet: stream nemá heslo.

## Ktorú metódu použiť?

| Chcete | Použite |
| --- | --- |
| Lietať s videom | [QGroundControl](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/qgroundcontrol/) alebo [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/) |
| Rýchly test, okno druhej kamery alebo zvuk | GStreamer na [Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxe](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-linux/) alebo [macOS](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, lebo je už nainštalované | Súbor SDP uvedený vyššie |
| PC alebo systém, ktorý si má video stiahnuť sám | RTSP |

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/vlc-and-rtsp/
