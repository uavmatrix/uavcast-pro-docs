# GStreamer على macOS

> ثبّت GStreamer على Mac عبر Homebrew أو الحزمة الرسمية، وشغّل فيديو الدرون بترميز H.264 وصوت Opus من UAVcast-Pro عبر gst-launch-1.0، مع نافذة جدار الحماية في macOS.

يشغّل GStreamer بث فيديو UAVcast-Pro في نافذة من الطرفية. استخدمه لاختبار مسار الفيديو، أو لمشاهدة كاميرا ثانية بجانب QGroundControl، أو للاستماع إلى الصوت. يعمل على أجهزة Mac بمعالج Apple silicon وعلى أجهزة Intel.

## قبل أن تبدأ

على الدرون، أضف وجهة في [محطات التحكم الأرضية](https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/) بعنوان IP لهذا الـ Mac (**إعدادات النظام ← الشبكة**؛ استخدم عنوان VPN عبر 4G)، مع تفعيل **تفعيل الفيديو**.

## تثبيت GStreamer

**Homebrew**

```bash
brew install gstreamer
```

تتضمن صيغة Homebrew مجموعات المكونات الأساسية والجيدة والسيئة وlibav، لذلك يتوفر `avdec_h264`.

**الحزمة الرسمية**

1. حمّل حزمة **runtime** لنظام macOS من [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) وثبّتها.

2. أضفها إلى PATH في الطرفية:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

تحقق من التثبيت بالأمر `gst-launch-1.0 --version`، وتحقق من مفكك ترميز H.264 بالأمر `gst-inspect-1.0 avdec_h264` (يطبع تفاصيل العنصر؛ والرسالة *No such element or plugin* تعني أنه مفقود).

## تشغيل الفيديو

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

في المرة الأولى، سيسألك macOS إن كان يُسمح لـ `gst-launch-1.0` بقبول اتصالات الشبكة الواردة. اختر **السماح**. تُفتح نافذة عند وصول أول إطار مفتاحي. اضغط **Ctrl+C** في الطرفية للإيقاف.

> **ما الذي ينبغي أن تراه**
>
> 1. تطبع الطرفية `Setting pipeline to PLAYING ...` وتنتظر الفيديو.
> 2. عند وصول أول الحزم، يطبع `-v` أسطرًا تحتوي على `caps = application/x-rtp`.
> 3. تُفتح نافذة فيديو تعرض صورة الكاميرا.
>
> إذا توقف الأمر بعد الخطوة 1، فهذا يعني أن الفيديو لا يصل إلى هذا الحاسوب: راجع جدول استكشاف الأخطاء أدناه.

- **الكاميرا 2** في [البث المزدوج](https://docs.uavmatrix.com/ar/uavcast-pro/camera/multi-camera/): شغّل الأمر مرة أخرى مع `port=5601`.
- **زمن استجابة أقل** على اتصال جيد: استبدل `rtpjitterbuffer` بـ `rtpjitterbuffer latency=0`.
- إذا لم تظهر نافذة رغم وصول الحزم، فاستبدل `autovideosink` بـ `osxvideosink`.

## سماع الصوت

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

عندما تكون **الصيغة** في إعدادات الصوت على [AAC](https://docs.uavmatrix.com/ar/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

يحتاج الصوت إلى تفعيل **الصوت** و**إرسال الصوت إلى محطات التحكم الأرضية** في صفحة **الكاميرا** على الدرون.

## استكشاف الأخطاء وإصلاحها

| الرسالة أو العرض | الحل |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: شغّل `brew doctor`. الحزمة الرسمية: أضف مجلد `bin` الخاص بالإطار إلى PATH كما هو موضح أعلاه. |
| *no element "avdec_h264"* | مكوّن libav مفقود. أعد التثبيت عبر Homebrew، أو ثبّت الحزمة الرسمية الكاملة. |
| يعمل، لكن لا توجد نافذة | لا شيء يصل. تحقق من عنوان IP الوجهة، و**تفعيل الفيديو**، وأنك سمحت بالاتصالات الواردة (**إعدادات النظام ← الشبكة ← جدار الحماية ← خيارات**). |
| خطأ الربط (bind) عند البدء | يستخدم QGroundControl أو GStreamer آخر المنفذ. أغلقه. |

Source: https://docs.uavmatrix.com/ar/uavcast-pro/ground-stations/gstreamer-macos/
