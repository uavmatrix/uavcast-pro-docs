# VLC dan RTSP

> Mainkan video RTP H.264 UAVcast-Pro dalam VLC dengan fail SDP, atau tarik kamera dari dron melalui RTSP pada port 8554 untuk PC rakaman, dinding video atau perisian pihak ketiga.

VLC boleh memainkan strim UAVcast-Pro dengan fail SDP kecil yang menerangkannya. Jika anda lebih suka menarik video dari dron daripada ia ditolak kepada anda, pelayan media dron juga menawarkan setiap kamera melalui RTSP. Kedua-duanya menambah lebih banyak kelewatan berbanding QGroundControl, Mission Planner atau GStreamer, jadi gunakannya untuk menonton dan merakam, bukan untuk menerbang.

## Mainkan strim UDP dalam VLC

1. Pada dron, tambah destinasi pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan IP komputer ini dan **Dayakan Video** dihidupkan.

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

3. Buka dalam VLC dengan **Media → Open File**.

Untuk kamera 2 dalam strim berganda, buat salinan dengan `m=video 5601`. Untuk menambah trek audio, tambahkan:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Dengan **Format** audio ditetapkan kepada [AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac), tambahkan ini sebaliknya:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Untuk mengurangkan kelewatan, kurangkan **Network caching** dalam VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Jangkakan lebih banyak kelewatan berbanding GStreamer juga.

## Tarik video dari dron melalui RTSP

Semasa kamera berjalan dengan **Dayakan Pratonton Langsung?** ditandakan atau dengan rakaman kamera didayakan, pelayan media dron menerbitkan setiap kamera melalui RTSP (TCP sahaja) pada port 8554:

```text
rtsp://<drone-ip>:8554/camera     # kamera 1
rtsp://<drone-ip>:8554/camera2    # kamera 2 (strim berganda)
```

Dengan **Audio** dihidupkan, bunyi berada dalam strim yang sama, dalam [format yang anda pilih](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac).

Buka dalam VLC (**Media → Open Network Stream**), dalam sistem pengurusan video, atau dengan GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Gunakan ini pada rangkaian tempatan atau melalui VPN. Jangan majukan port 8554 ke internet: strim itu tidak mempunyai kata laluan.

## Kaedah mana patut saya guna?

| Anda mahu | Gunakan |
| --- | --- |
| Menerbang dengan video | [QGroundControl](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/qgroundcontrol/) atau [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/) |
| Ujian pantas, tetingkap kamera kedua, atau audio | GStreamer pada [Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-linux/) atau [macOS](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC kerana sudah dipasang | Fail SDP di atas |
| PC atau sistem yang sepatutnya mengambil video sendiri | RTSP |

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/vlc-and-rtsp/
