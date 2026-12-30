# VLC a RTSP

> Přehrajte video UAVcast-Pro H.264 RTP ve VLC pomocí souboru SDP, nebo si stáhněte kameru z dronu přes RTSP na portu 8554 pro počítač na nahrávání, video stěnu nebo software třetích stran.

VLC umí přehrát stream UAVcast-Pro pomocí malého souboru SDP, který ho popisuje. Pokud chcete video z dronu spíš stáhnout, než aby se vám posílalo, mediální server dronu nabízí každou kameru také přes RTSP. Obě možnosti přidávají větší zpoždění než QGroundControl, Mission Planner nebo GStreamer, takže je používejte ke sledování a nahrávání, ne k letu.

## Přehrání UDP streamu ve VLC

1. Na dronu přidejte na [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) cíl s IP adresou tohoto počítače a zapnutým **Zapnout video**.

2. Uložte tento obsah jako `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Otevřete ho ve VLC pomocí **Media → Open File**.

Pro kameru 2 u dvojitého streamu vytvořte kopii s `m=video 5601`. Pro přidání zvukové stopy připojte:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Pokud je **Formát** zvuku nastaven na [AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac), připojte místo toho tohle:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Chcete-li zpoždění zkrátit, snižte **Network caching** ve VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Zpoždění bude stejně větší než u GStreameru.

## Stažení videa z dronu přes RTSP

Dokud kamera běží se zaškrtnutým **Zapnout živý náhled?** nebo se zapnutým nahráváním z kamery, mediální server dronu zpřístupňuje každou kameru přes RTSP (jen TCP) na portu 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dvojitý stream)
```

Pokud je zapnutý **Zvuk**, zvuk je ve stejném streamu, ve [formátu, který jste zvolili](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac).

Otevřete ho ve VLC (**Media → Open Network Stream**), v systému pro správu videa, nebo pomocí GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Používejte to v místní síti nebo přes VPN. Port 8554 nepřesměrovávejte na internet: stream nemá heslo.

## Který způsob zvolit?

| Potřebujete | Použijte |
| --- | --- |
| Létat s videem | [QGroundControl](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/qgroundcontrol/) nebo [Mission Planner](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/) |
| Rychlý test, druhé okno kamery, nebo zvuk | GStreamer na [Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxu](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-linux/) nebo [macOS](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, protože je už nainstalované | Soubor SDP výše |
| PC nebo systém, který má video stahovat sám | RTSP |

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/vlc-and-rtsp/
