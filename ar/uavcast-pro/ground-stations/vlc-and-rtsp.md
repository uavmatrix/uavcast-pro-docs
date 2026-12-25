# VLC وRTSP

> شغّل فيديو H.264 من UAVcast-Pro بترميز RTP في VLC بملف SDP، أو اسحب الكاميرا من الدرون عبر RTSP على المنفذ 8554 لحاسوب التسجيل أو جدار الفيديو أو البرامج الخارجية.

يمكن لـ VLC تشغيل بث UAVcast-Pro بملف SDP صغير يصفه. وإذا كنت تفضّل سحب الفيديو من الدرون بدلًا من أن يُدفع إليك، فخادم الوسائط في الدرون يوفّر كل كاميرا أيضًا عبر RTSP. كلتا الطريقتين تضيفان تأخيرًا أكبر من QGroundControl أو Mission Planner أو GStreamer، لذلك استخدمهما للمشاهدة والتسجيل، لا للطيران.

## تشغيل بث UDP في VLC

1. على الدرون، أضف وجهة في [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) بعنوان IP لهذا الحاسوب، مع **تفعيل الفيديو**.

2. احفظ هذا باسم `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. افتحه في VLC من **Media ← Open File**.

للكاميرا 2 في البث المزدوج، انسخ الملف واجعل السطر `m=video 5601`. ولإضافة مسار الصوت، ألحِق:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

عندما تكون **الصيغة** للصوت على [AAC](https://docs.uavmatrix.com/ar/uavcast-pro/camera/audio/#aac)، ألحِق هذا بدلًا منه:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

لتقليل التأخير، خفّض **Network caching** في VLC (**Tools ← Preferences ← Show settings: All ← Input / Codecs**). توقّع تأخيرًا أكبر من GStreamer على كل حال.

## سحب الفيديو من الدرون عبر RTSP

أثناء تشغيل الكاميرا مع تفعيل **تفعيل المعاينة المباشرة؟** أو مع تفعيل تسجيل الكاميرا، ينشر خادم الوسائط في الدرون كل كاميرا عبر RTSP (TCP فقط) على المنفذ 8554:

```text
rtsp://<drone-ip>:8554/camera     # الكاميرا 1
rtsp://<drone-ip>:8554/camera2    # الكاميرا 2 (البث المزدوج)
```

مع تفعيل **الصوت**، يكون الصوت داخل البث نفسه، بـ[الصيغة التي اخترتها](https://docs.uavmatrix.com/ar/uavcast-pro/camera/audio/#aac).

افتحه في VLC (**Media ← Open Network Stream**)، أو في نظام إدارة فيديو، أو بـ GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

استخدم هذا على الشبكة المحلية أو عبر VPN. لا تفتح المنفذ 8554 على الإنترنت، فالبث ليس محميًا بكلمة مرور.

## أي طريقة أستخدم؟

| ما تريده | استخدم |
| --- | --- |
| الطيران مع الفيديو | [QGroundControl](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/qgroundcontrol/) أو [Mission Planner](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/mission-planner/) |
| اختبار سريع، أو نافذة لكاميرا ثانية، أو الصوت | GStreamer على [Windows](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-windows/) أو [Linux](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-linux/) أو [macOS](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC لأنه مثبّت لديك بالفعل | ملف SDP أعلاه |
| حاسوب أو نظام يجب أن يسحب الفيديو بنفسه | RTSP |

Source: https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/vlc-and-rtsp/
