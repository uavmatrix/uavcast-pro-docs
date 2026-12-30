# VLC og RTSP

> Afspil UAVcast-Pro H.264 RTP-video i VLC med en SDP-fil, eller hent kameraet fra dronen over RTSP på port 8554 til en optagelses-pc, videovæg eller tredjepartssoftware.

VLC kan afspille UAVcast-Pro-streamen med en lille SDP-fil, der beskriver den. Hvis du hellere vil hente videoen fra dronen, i stedet for at den bliver sendt til dig, tilbyder dronens medieserver også hvert kamera over RTSP. Begge giver mere forsinkelse end QGroundControl, Mission Planner eller GStreamer, så brug dem til at se og optage, ikke til at flyve.

## Afspil UDP-streamen i VLC

1. På dronen tilføjer du en destination på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med denne computers IP og **Aktivér video** slået til.

2. Gem denne som `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Åbn den i VLC med **Media → Open File**.

For kamera 2 i dobbelt stream laver du en kopi med `m=video 5601`. For at tilføje lydsporet tilføjer du:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Med lydens **Format** sat til [AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac), tilføjer du i stedet dette:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

For at reducere forsinkelsen sænker du **Network caching** i VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Forvent under alle omstændigheder mere forsinkelse end med GStreamer.

## Hent videoen fra dronen over RTSP

Mens kameraet kører med **Aktivér live-forhåndsvisning?** markeret, eller med kameraoptagelse slået til, udgiver dronens medieserver hvert kamera over RTSP (kun TCP) på port 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dobbelt stream)
```

Med **Lyd** slået til ligger lyden i den samme stream, i det [format, du valgte](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac).

Åbn den i VLC (**Media → Open Network Stream**), i et system til videoovervågning eller med GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Brug dette på det lokale netværk eller over VPN. Videresend ikke port 8554 til internettet: streamen har ingen adgangskode.

## Hvilken metode skal du bruge?

| Du vil | Brug |
| --- | --- |
| At flyve med video | [QGroundControl](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/qgroundcontrol/) eller [Mission Planner](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/) |
| En hurtig test, et vindue med et andet kamera eller lyd | GStreamer på [Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, fordi det allerede er installeret | SDP-filen ovenfor |
| En pc eller et system, der selv skal hente videoen | RTSP |

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/vlc-and-rtsp/
