# VLC at RTSP

> I-play ang UAVcast-Pro H.264 RTP video sa VLC gamit ang SDP file, o hilahin ang camera mula sa drone sa pamamagitan ng RTSP sa port 8554 para sa recording PC, video wall o third-party software.

Maaaring i-play ng VLC ang stream ng UAVcast-Pro gamit ang maliit na SDP file na naglalarawan dito. Kung mas gusto mong hilahin ang video mula sa drone kaysa itulak ito sa iyo, inaalok din ng media server ng drone ang bawat camera sa pamamagitan ng RTSP. Mas malaki ang delay ng dalawang paraang ito kaysa sa QGroundControl, Mission Planner o GStreamer, kaya gamitin ang mga ito para manood at mag-record, hindi para lumipad.

## I-play ang UDP stream sa VLC

1. Sa drone, magdagdag ng destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) gamit ang IP ng computer na ito at naka-on ang **I-enable ang Video**.

2. I-save ito bilang `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Buksan ito sa VLC gamit ang **Media → Open File**.

Para sa camera 2 sa dual stream, gumawa ng kopya na may `m=video 5601`. Para idagdag ang audio track, idugtong ito:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Kung nakatakda ang audio **Format** sa [AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac), idugtong ito sa halip:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Para bawasan ang delay, ibaba ang **Network caching** sa VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Asahan pa rin ang mas malaking delay kaysa sa GStreamer.

## Hilahin ang video mula sa drone sa RTSP

Habang tumatakbo ang camera na naka-tick ang **I-enable ang Live Preview?** o naka-enable ang recording ng camera, ipinapa-publish ng media server ng drone ang bawat camera sa RTSP (TCP lang) sa port 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dual stream)
```

Kapag naka-on ang **Audio**, nasa parehong stream ang tunog, sa [format na pinili mo](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac).

Buksan ito sa VLC (**Media → Open Network Stream**), sa video management system, o gamit ang GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Gamitin ito sa local network o sa VPN. Huwag i-forward ang port 8554 sa internet, dahil walang password ang stream.

## Alin ang dapat kong gamitin?

| Ang kailangan mo | Gamitin |
| --- | --- |
| Lumipad na may video | [QGroundControl](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/qgroundcontrol/) o [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/) |
| Mabilis na test, pangalawang camera window, o audio | GStreamer sa [Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-linux/) o [macOS](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC dahil naka-install na ito | Ang SDP file sa itaas |
| PC o system na dapat sariling kumuha ng video | RTSP |

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/vlc-and-rtsp/
