# VLC și RTSP

> Redați fluxul RTP H.264 UAVcast-Pro în VLC cu un fișier SDP sau preluați camera de pe dronă prin RTSP pe portul 8554, pentru un PC de înregistrare, un perete video sau un software terț.

VLC poate reda fluxul UAVcast-Pro cu un fișier SDP mic, care îl descrie. Dacă preferați să trageți video-ul de pe dronă în loc să vi-l trimită ea, serverul media al dronei oferă și fiecare cameră prin RTSP. Ambele adaugă mai multă întârziere decât QGroundControl, Mission Planner sau GStreamer, deci folosiți-le pentru urmărire și înregistrare, nu pentru pilotaj.

## Redarea fluxului UDP în VLC

1. Pe dronă, adăugați o destinație pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) cu IP-ul acestui calculator și cu **Activează video-ul** pornit.

2. Salvați aceasta ca `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Deschideți-l în VLC cu **Media → Open File**.

Pentru camera 2 din flux dublu, faceți o copie cu `m=video 5601`. Ca să adăugați pista audio, adăugați la final:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Cu **Format** audio setat pe [AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac), adăugați în schimb aceasta:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Ca să reduceți întârzierea, micșorați **Network caching** în VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Oricum, veți avea mai multă întârziere decât cu GStreamer.

## Preluarea video-ului de pe dronă prin RTSP

Cât timp camera rulează cu **Activezi previzualizarea în direct?** activată sau cu înregistrarea camerei pornită, serverul media al dronei publică fiecare cameră prin RTSP (doar TCP) pe portul 8554:

```text
rtsp://<drone-ip>:8554/camera     # camera 1
rtsp://<drone-ip>:8554/camera2    # camera 2 (flux dublu)
```

Cu **Audio** activat, sunetul este în același flux, în [formatul ales](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac).

Deschideți-l în VLC (**Media → Open Network Stream**), într-un sistem de gestionare video sau cu GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Folosiți-l pe rețeaua locală sau prin VPN. Nu redirecționați portul 8554 spre internet: fluxul nu are parolă.

## Ce metodă să folosiți

| Doriți | Folosiți |
| --- | --- |
| Să zburați cu video | [QGroundControl](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/qgroundcontrol/) sau [Mission Planner](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/mission-planner/) |
| Un test rapid, o fereastră cu a doua cameră sau sunet | GStreamer pe [Windows](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-linux/) sau [macOS](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, pentru că este deja instalat | Fișierul SDP de mai sus |
| Un PC sau un sistem care trebuie să preia singur video-ul | RTSP |

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/vlc-and-rtsp/
