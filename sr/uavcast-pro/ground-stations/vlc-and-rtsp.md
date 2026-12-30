# VLC i RTSP

> Pustite UAVcast-Pro H.264 RTP video u VLC-u preko SDP datoteke ili povucite kameru sa drona preko RTSP-a na portu 8554 za računar za snimanje, video zid ili softver trećih strana.

VLC može da pusti UAVcast-Pro tok uz malu SDP datoteku koja ga opisuje. Ako radije povlačite video sa drona nego da vam se on šalje, medijski server drona takođe nudi svaku kameru preko RTSP-a. Oba načina dodaju više kašnjenja nego QGroundControl, Mission Planner ili GStreamer, pa ih koristite za gledanje i snimanje, a ne za letenje.

## Puštanje UDP toka u VLC-u

1. Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa IP adresom ovog računara i uključenim **Uključi video**.

2. Sačuvajte ovo kao `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Otvorite je u VLC-u preko **Media → Open File**.

Za kameru 2 u dvostrukom prenosu napravite kopiju sa `m=video 5601`. Da dodate zvučnu traku, dopišite:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Kada je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac), dopišite ovo umesto toga:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Da smanjite kašnjenje, snizite **Network caching** u VLC-u (**Tools → Preferences → Show settings: All → Input / Codecs**). Ipak očekujte više kašnjenja nego kod GStreamer-a.

## Povlačenje videa sa drona preko RTSP-a

Dok kamera radi sa uključenim **Uključiti pregled uživo?** ili uz uključeno snimanje kamere, medijski server drona objavljuje svaku kameru preko RTSP-a (samo TCP) na portu 8554:

```text
rtsp://<drone-ip>:8554/camera     # camera 1
rtsp://<drone-ip>:8554/camera2    # camera 2 (dual stream)
```

Kada je **Zvuk** uključen, zvuk je u istom toku, u [formatu koji ste izabrali](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac).

Otvorite ga u VLC-u (**Media → Open Network Stream**), u sistemu za upravljanje videom ili preko GStreamer-a:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Koristite ovo na lokalnoj mreži ili preko VPN-a. Ne prosleđujte port 8554 ka internetu: tok nema lozinku.

## Koji način da koristim?

| Želite | Koristite |
| --- | --- |
| Da letite sa videom | [QGroundControl](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/qgroundcontrol/) ili [Mission Planner](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/) |
| Brz test, drugi prozor kamere ili zvuk | GStreamer na [Windows-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-linux/) ili [macOS-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, jer je već instaliran | SDP datoteku iznad |
| PC ili sistem koji treba sam da preuzme video | RTSP |

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/vlc-and-rtsp/
