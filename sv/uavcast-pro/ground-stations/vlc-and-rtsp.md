# VLC och RTSP

> Spela upp UAVcast-Pro H.264 RTP-video i VLC med en SDP-fil, eller hämta kameran från drönaren över RTSP på port 8554 för en inspelningsdator, videovägg eller tredjepartsprogram.

VLC kan spela upp UAVcast-Pro-strömmen med en liten SDP-fil som beskriver den. Om du hellre hämtar videon från drönaren än får den skickad till dig, erbjuder drönarens mediaserver också varje kamera över RTSP. Båda ger mer fördröjning än QGroundControl, Mission Planner eller GStreamer, så använd dem för att titta och spela in, inte för att flyga.

## Spela upp UDP-strömmen i VLC

1. På drönaren lägger du till ett mål på [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med den här datorns IP och **Aktivera video** på.

2. Spara detta som `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Öppna den i VLC med **Media → Open File**.

För kamera 2 i dubbel ström gör du en kopia med `m=video 5601`. För att lägga till ljudspåret, lägg till:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Med ljudets **Format** satt till [AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac) lägger du i stället till detta:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

För att minska fördröjningen sänker du **Network caching** i VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Räkna ändå med mer fördröjning än med GStreamer.

## Hämta videon från drönaren över RTSP

Medan kameran körs med **Aktivera live-förhandsvisning?** ikryssad, eller med kamerainspelning aktiverad, publicerar drönarens mediaserver varje kamera över RTSP (endast TCP) på port 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dubbel ström)
```

Med **Ljud** på finns ljudet i samma ström, i [formatet du valde](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac).

Öppna den i VLC (**Media → Open Network Stream**), i ett system för videohantering, eller med GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Använd det här på det lokala nätverket eller över VPN. Vidarebefordra inte port 8554 till internet, eftersom strömmen saknar lösenord.

## Vilken metod ska jag använda?

| Du vill | Använd |
| --- | --- |
| Flyga med video | [QGroundControl](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/qgroundcontrol/) eller [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/) |
| Ett snabbt test, ett fönster för en andra kamera eller ljud | GStreamer på [Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, för att det redan är installerat | SDP-filen ovan |
| En dator eller ett system som ska hämta videon själv | RTSP |

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/vlc-and-rtsp/
