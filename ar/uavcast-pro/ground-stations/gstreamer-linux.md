# GStreamer على Linux

> ثبّت GStreamer على Ubuntu أو Debian أو Fedora، وشغّل فيديو الدرون بترميز H.264 وصوت Opus من UAVcast-Pro عبر gst-launch-1.0، مع كاميرا ثانية وزمن استجابة منخفض وإعداد ufw.

يشغّل GStreamer بث الفيديو من UAVcast-Pro في نافذة بأمر واحد. استخدمه لاختبار مسار الفيديو، أو لمشاهدة كاميرا ثانية، أو للاستماع إلى الصوت. يعمل على أي Linux مكتبي، بما في ذلك Raspberry Pi عندما يُستخدم كمحطة تحكم أرضية.

## قبل أن تبدأ

على الدرون، أضف وجهة في [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) بعنوان IP لهذا الحاسوب (`ip -4 addr`؛ استخدم عنوان VPN عبر 4G)، مع تفعيل **تفعيل الفيديو**.

## تثبيت GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` يوفّر مفكك ترميز H.264 (`avdec_h264`). بدونه يفشل الأمر أدناه.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

تُسقط مستودعات Fedora الرسمية معظم دعم H.264 لأسباب تتعلق ببراءات الاختراع، لذلك قد يبقى `avdec_h264` مفقودًا بعد هذا التثبيت. إذا فشل الفحص أدناه، فعّل [RPM Fusion](https://rpmfusion.org/) واتبع دليل الوسائط الخاص به للحصول على مكتبات الترميز كاملة.

تحقق من وجود مفكك ترميز H.264:

```bash
gst-inspect-1.0 avdec_h264
```

يطبع الأمر تفاصيل العنصر. الرسالة *No such element or plugin* تعني أن مفكك الترميز مفقود.

## تشغيل الفيديو

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

تُفتح نافذة عند وصول أول إطار مفتاحي. اضغط **Ctrl+C** للإيقاف.

> **ما الذي ينبغي أن تراه**
>
> 1. تطبع الطرفية `Setting pipeline to PLAYING ...` وتنتظر الفيديو.
> 2. عند وصول أول الحزم، يطبع `-v` أسطرًا تحتوي على `caps = application/x-rtp`.
> 3. تُفتح نافذة فيديو تعرض صورة الكاميرا.
>
> إذا توقف الأمر بعد الخطوة 1، فهذا يعني أن الفيديو لا يصل إلى هذا الحاسوب: راجع جدول استكشاف الأخطاء أدناه.

- **الكاميرا 2** في [البث المزدوج](https://docs.uavmatrix.com/ar/uavcast-pro/camera/multi-camera/): شغّل الأمر مرة أخرى مع `port=5601`.
- **زمن استجابة أقل** على اتصال جيد: استبدل `rtpjitterbuffer` بـ `rtpjitterbuffer latency=0`. احتفظ بالقيمة الافتراضية على 4G.

## سماع الصوت

عند تفعيل **إرسال الصوت إلى محطات التحكم الأرضية**، يصل الصوت إلى منفذ الفيديو + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

عندما تكون **الصيغة** في إعدادات الصوت على [AAC](https://docs.uavmatrix.com/ar/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## جدار الحماية

تسمح معظم توزيعات أنظمة سطح المكتب بوصول UDP الوارد دون حجب. إذا كان `ufw` نشطًا:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## استكشاف الأخطاء وإصلاحها

| الرسالة أو العرض | الحل |
| --- | --- |
| *no element "avdec_h264"* | ثبّت `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | ثبّت `gstreamer1.0-plugins-good`. |
| يعمل، لكن لا توجد نافذة | لا شيء يصل. تحقق من عنوان IP الوجهة في الدرون، و**تفعيل الفيديو**، وجدار الحماية. الأمر `sudo tcpdump -ni any udp port 5600` يُظهر إن كانت الحزم تصل إلى الحاسوب. |
| خطأ الربط (bind) عند البدء | برنامج آخر (QGroundControl أو GStreamer آخر) يستمع على المنفذ. أغلقه. |
| تفتح النافذة لكن الصورة تتلطخ بالرمادي | فقدان حزم. خفّض معدل البت على الدرون، واضبط **معدل استعادة البث** على 15 إلى 30 إطارًا. |

Source: https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-linux/
