# VLC ir RTSP

> Atkurkite UAVcast-Pro H.264 RTP vaizdą VLC su SDP failu arba traukite kamerą iš drono per RTSP 8554 prievadu įrašymo kompiuteriui, vaizdo sienai ar trečiųjų šalių programai.

VLC gali atkurti UAVcast-Pro srautą su nedideliu SDP failu, kuris jį aprašo. Jei norite vaizdą traukti iš drono, o ne gauti jį siunčiamą jums, drono medijos serveris kiekvieną kamerą taip pat pateikia per RTSP. Abu būdai prideda daugiau delsos nei QGroundControl, Mission Planner ar GStreamer, todėl naudokite juos stebėjimui ir įrašymui, o ne skraidymui.

## UDP srauto atkūrimas VLC

1. Drone pridėkite paskirties vietą puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su šio kompiuterio IP ir įjunkite **Įjungti vaizdą**.

2. Įrašykite tai kaip `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Atidarykite jį VLC su **Media → Open File**.

Kamerai 2 dvigubame sraute padarykite kopiją su `m=video 5601`. Norėdami pridėti garso takelį, pridėkite:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Kai garso **Formatas** nustatytas į [AAC](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac), vietoj to pridėkite tai:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Norėdami sumažinti delsą, VLC sumažinkite **Network caching** (**Tools → Preferences → Show settings: All → Input / Codecs**). Vis tiek delsa bus didesnė nei su GStreamer.

## Vaizdo traukimas iš drono per RTSP

Kol kamera veikia su pažymėtu **Įjungti tiesioginę peržiūrą?** arba įjungtu kameros įrašymu, drono medijos serveris kiekvieną kamerą skelbia per RTSP (tik TCP) prievade 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dvigubas srautas)
```

Įjungus **Garsas**, garsas yra tame pačiame sraute, [jūsų pasirinktu formatu](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac).

Atidarykite jį VLC (**Media → Open Network Stream**), vaizdo valdymo sistemoje arba su GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Naudokite tai vietiniame tinkle arba per VPN. Neperadresuokite prievado 8554 į internetą: srautas neturi slaptažodžio.

## Kurį būdą pasirinkti?

| Ko norite | Ką naudoti |
| --- | --- |
| Skraidyti su vaizdu | [QGroundControl](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/qgroundcontrol/) arba [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/) |
| Greitas patikrinimas, antros kameros langas ar garsas | GStreamer [Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-linux/) ar [macOS](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, nes jis jau įdiegtas | Aukščiau aprašytas SDP failas |
| Kompiuteris ar sistema, kuri pati turi traukti vaizdą | RTSP |

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/vlc-and-rtsp/
