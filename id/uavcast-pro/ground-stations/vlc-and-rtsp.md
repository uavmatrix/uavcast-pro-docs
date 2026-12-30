# VLC dan RTSP

> Putar video H.264 RTP UAVcast-Pro di VLC dengan file SDP, atau ambil kamera dari drone lewat RTSP di port 8554 untuk PC perekam, video wall, atau perangkat lunak pihak ketiga.

VLC bisa memutar stream UAVcast-Pro dengan file SDP kecil yang mendeskripsikannya. Jika Anda lebih suka mengambil video dari drone daripada didorong ke Anda, server media drone juga menyediakan setiap kamera lewat RTSP. Keduanya menambah penundaan dibandingkan QGroundControl, Mission Planner, atau GStreamer, jadi gunakan untuk menonton dan merekam, bukan untuk menerbangkan.

## Putar stream UDP di VLC

1. Di drone, tambahkan tujuan di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan IP komputer ini dan **Aktifkan Video** menyala.

2. Simpan ini sebagai `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Buka di VLC dengan **Media → Open File**.

Untuk kamera 2 pada dual stream, buat salinan dengan `m=video 5601`. Untuk menambahkan track audio, tambahkan:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Jika **Format** audio diatur ke [AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac), tambahkan ini sebagai gantinya:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Untuk memangkas penundaan, turunkan **Network caching** di VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Tetap saja, penundaannya lebih besar daripada GStreamer.

## Ambil video dari drone lewat RTSP

Saat kamera berjalan dengan **Aktifkan pratinjau langsung?** dicentang atau perekaman kamera aktif, server media drone mempublikasikan setiap kamera lewat RTSP (hanya TCP) di port 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (dual stream)
```

Jika **Audio** menyala, suaranya berada di stream yang sama, dalam [format yang Anda pilih](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac).

Buka di VLC (**Media → Open Network Stream**), di sistem manajemen video, atau dengan GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Gunakan ini di jaringan lokal atau lewat VPN. Jangan meneruskan port 8554 ke internet: stream tidak memiliki kata sandi.

## Sebaiknya pakai metode yang mana?

| Yang Anda inginkan | Gunakan |
| --- | --- |
| Terbang dengan video | [QGroundControl](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/qgroundcontrol/) atau [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/) |
| Tes cepat, jendela kamera kedua, atau audio | GStreamer di [Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-linux/), atau [macOS](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC karena sudah terpasang | File SDP di atas |
| PC atau sistem yang sebaiknya mengambil video sendiri | RTSP |

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/vlc-and-rtsp/
