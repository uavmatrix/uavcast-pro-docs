# VLC ja RTSP

> Toista UAVcast-Pron H.264 RTP -video VLC:ssä SDP-tiedoston avulla tai hae kamera dronelta RTSP:llä portista 8554 tallennustietokoneelle, videoseinälle tai kolmannen osapuolen ohjelmistolle.

VLC voi toistaa UAVcast-Pro-virran pienellä SDP-tiedostolla, joka kuvaa sen. Jos haluat hakea videon dronelta sen sijaan, että se työnnetään sinulle, dronen mediapalvelin tarjoaa jokaisen kameran myös RTSP:llä. Molemmat lisäävät enemmän viivettä kuin QGroundControl, Mission Planner tai GStreamer, joten käytä niitä katseluun ja tallentamiseen, älä lentämiseen.

## Toista UDP-virta VLC:ssä

1. Lisää dronessa kohde sivulla [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) tämän tietokoneen IP:llä ja kytke **Ota video käyttöön** päälle.

2. Tallenna tämä tiedostona `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Avaa se VLC:ssä komennolla **Media → Open File**.

Kamerasta 2 kaksoisvirrassa tee kopio, jossa on `m=video 5601`. Lisätäksesi ääniraidan, liitä perään:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Kun äänen **Muoto** on [AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac), liitä sen sijaan tämä:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Viiveen pienentämiseksi laske VLC:n asetusta **Network caching** (**Tools → Preferences → Show settings: All → Input / Codecs**). Viive on joka tapauksessa suurempi kuin GStreamerilla.

## Hae video dronelta RTSP:llä

Kun kamera on käynnissä ja **Otetaanko live-esikatselu käyttöön?** on rastitettuna tai kameran tallennus on päällä, dronen mediapalvelin julkaisee jokaisen kameran RTSP:llä (vain TCP) portissa 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (kaksoisvirta)
```

Kun **Ääni** on päällä, ääni on samassa virrassa [valitsemassasi muodossa](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac).

Avaa se VLC:ssä (**Media → Open Network Stream**), videonhallintajärjestelmässä tai GStreamerilla:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Käytä tätä lähiverkossa tai VPN:n yli. Älä ohjaa porttia 8554 internetiin: virrassa ei ole salasanaa.

## Mitä menetelmää kannattaa käyttää?

| Tarvitset | Käytä |
| --- | --- |
| Lentämiseen videolla | [QGroundControl](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/qgroundcontrol/) tai [Mission Planner](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/mission-planner/) |
| Nopean testin, toisen kameran ikkunan tai äänen | GStreamer [Windowsissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-linux/) tai [macOS:ssä](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, koska se on jo asennettuna | Yllä oleva SDP-tiedosto |
| Tietokone tai järjestelmä, jonka pitää hakea video itse | RTSP |

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/vlc-and-rtsp/
