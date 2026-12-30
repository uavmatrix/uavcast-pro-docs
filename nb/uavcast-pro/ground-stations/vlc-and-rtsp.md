# VLC og RTSP

> Spill av UAVcast-Pro H.264 RTP-video i VLC med en SDP-fil, eller hent kameraet fra dronen over RTSP på port 8554 for en opptaks-PC, videovegg eller tredjepartsprogramvare.

VLC kan spille av UAVcast-Pro-strømmen med en liten SDP-fil som beskriver den. Hvis du heller vil hente videoen fra dronen enn å få den sendt til deg, tilbyr dronens mediaserver også hvert kamera over RTSP. Begge gir mer forsinkelse enn QGroundControl, Mission Planner eller GStreamer, så bruk dem til å se på og ta opp, ikke til flyging.

## Spill av UDP-strømmen i VLC

1. På dronen legger du til et mål under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med denne datamaskinens IP og **Aktiver video** på.

2. Lagre dette som `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Åpne den i VLC med **Media → Open File**.

For kamera 2 i dobbel strøm lager du en kopi med `m=video 5601`. For å legge til lydsporet, legg til:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Med **Format** for lyd satt til [AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac), legger du til dette i stedet:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

For å kutte forsinkelsen senker du **Network caching** i VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Du må uansett regne med mer forsinkelse enn i GStreamer.

## Hent videoen fra dronen over RTSP

Mens kameraet kjører med **Aktiver direkte forhåndsvisning?** avkrysset, eller med kameraopptak aktivert, publiserer dronens mediaserver hvert kamera over RTSP (bare TCP) på port 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dobbel strøm)
```

Med **Lyd** på ligger lyden i samme strøm, i [formatet du valgte](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac).

Åpne den i VLC (**Media → Open Network Stream**), i et system for videostyring, eller med GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Bruk dette på det lokale nettverket eller over VPN. Videresend ikke port 8554 til internett: strømmen har ikke passord.

## Hvilken metode bør jeg bruke?

| Du vil | Bruk |
| --- | --- |
| Å fly med video | [QGroundControl](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/qgroundcontrol/) eller [Mission Planner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/) |
| En rask test, et vindu for andre kamera, eller lyd | GStreamer på [Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC fordi det allerede er installert | SDP-filen over |
| En PC eller et system som skal hente videoen selv | RTSP |

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/vlc-and-rtsp/
