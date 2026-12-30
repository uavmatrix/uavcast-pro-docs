# VLC i RTSP

> Reproducirajte UAVcast-Pro H.264 RTP video u VLC-u pomoću SDP datoteke ili povucite kameru s drona preko RTSP-a na portu 8554 za računalo za snimanje, video zid ili softver treće strane.

VLC može reproducirati stream UAVcast-Pro uz pomoć male SDP datoteke koja ga opisuje. Ako radije povlačite video s drona nego da vam se on gura, medijski poslužitelj drona također nudi svaku kameru preko RTSP-a. Oba načina dodaju više kašnjenja od QGroundControla, Mission Plannera ili GStreamera, pa ih koristite za gledanje i snimanje, a ne za letenje.

## Reprodukcija UDP streama u VLC-u

1. Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s IP adresom ovog računala i uključite **Omogući video**.

2. Spremite ovo kao `uavcast.sdp`:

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

Za kameru 2 u dvostrukom streamu napravite kopiju s `m=video 5601`. Za dodavanje zvučne staze dopišite:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Ako je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac), dopišite ovo umjesto toga:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Da smanjite kašnjenje, smanjite **Network caching** u VLC-u (**Tools → Preferences → Show settings: All → Input / Codecs**). Svejedno očekujte više kašnjenja nego kod GStreamera.

## Povlačenje videa s drona preko RTSP-a

Dok kamera radi s označenim **Omogućiti pregled uživo?** ili s uključenim snimanjem kamere, medijski poslužitelj drona objavljuje svaku kameru preko RTSP-a (samo TCP) na portu 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dvostruki stream)
```

Uz uključen **Zvuk**, zvuk je u istom streamu, u [formatu koji ste odabrali](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac).

Otvorite ga u VLC-u (**Media → Open Network Stream**), u sustavu za upravljanje videom ili s GStreamerom:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Koristite ovo na lokalnoj mreži ili preko VPN-a. Nemojte prosljeđivati port 8554 na internet: stream nema lozinku.

## Koju metodu koristiti?

| Želite | Koristite |
| --- | --- |
| Letjeti s videom | [QGroundControl](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/qgroundcontrol/) ili [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/) |
| Brzi test, prozor druge kamere ili zvuk | GStreamer na [Windowsu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-linux/) ili [macOS-u](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC jer je već instaliran | SDP datoteku iznad |
| PC ili sustav koji sam dohvaća video | RTSP |

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/vlc-and-rtsp/
